-- SPDX-FileCopyrightText: 2026 Muhammed Shareef M <106791424+shareefmx@users.noreply.github.com>
-- SPDX-License-Identifier: MIT
-- Keep feedback emails private and require explicit consent before public display.

ALTER TABLE public.feedback
  ADD COLUMN IF NOT EXISTS public_consent BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE public.feedback
  ALTER COLUMN public_consent SET DEFAULT FALSE;

-- No legacy row has consent provenance, so require fresh consent for all of them.
UPDATE public.feedback
SET public_consent = FALSE;

ALTER TABLE public.feedback
  ALTER COLUMN public_consent SET NOT NULL;

-- Remove every policy that grants anon/authenticated/PUBLIC access, then add
-- narrowly scoped policies. This also removes the earlier unrestricted SELECT.
DO $$
DECLARE
  existing_policy RECORD;
BEGIN
  FOR existing_policy IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'feedback'
      AND (
        'public' = ANY (roles)
        OR 'anon' = ANY (roles)
        OR 'authenticated' = ANY (roles)
      )
  LOOP
    EXECUTE format('DROP POLICY %I ON public.feedback', existing_policy.policyname);
  END LOOP;
END
$$;

CREATE POLICY "Public feedback insert requires consent"
  ON public.feedback
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (public_consent IS TRUE);

CREATE POLICY "Public feedback read requires consent"
  ON public.feedback
  FOR SELECT
  TO anon, authenticated
  USING (public_consent IS TRUE);

-- Table-level SELECT would include email. Grant only the columns needed by
-- the public feedback form and the homepage display.
REVOKE ALL PRIVILEGES ON TABLE public.feedback FROM PUBLIC, anon, authenticated;
REVOKE SELECT (email) ON TABLE public.feedback FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, name, company, designation, feedback, created_at, public_consent)
  ON TABLE public.feedback TO anon, authenticated;
GRANT INSERT (name, email, company, designation, feedback, public_consent)
  ON TABLE public.feedback TO anon, authenticated;

DO $$
DECLARE
  identity_sequence REGCLASS;
BEGIN
  identity_sequence := pg_get_serial_sequence('public.feedback', 'id')::REGCLASS;
  IF identity_sequence IS NOT NULL THEN
    EXECUTE format('REVOKE ALL PRIVILEGES ON SEQUENCE %s FROM PUBLIC, anon, authenticated', identity_sequence);
    EXECUTE format('GRANT USAGE ON SEQUENCE %s TO anon, authenticated', identity_sequence);
  END IF;
END
$$;
