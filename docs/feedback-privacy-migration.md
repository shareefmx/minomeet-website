<!-- SPDX-FileCopyrightText: 2026 Muhammed Shareef M <106791424+shareefmx@users.noreply.github.com> -->
<!-- SPDX-License-Identifier: MIT -->

# Feedback database privacy migration

The website's anonymous Supabase API must not be deployed with the feedback form changes until the database migration is applied. The migration revokes public table-wide access, removes existing public-facing feedback policies, requires explicit public-display consent, and grants readers only the columns used by the homepage. The `email` column remains insertable for feedback submissions but is not selectable by `anon`, `authenticated`, or `PUBLIC`.

## Apply

Apply [`20261213_restrict_feedback_email_access.sql`](../supabase/migrations/20261213_restrict_feedback_email_access.sql) to the production Supabase project using the linked Supabase CLI (`supabase db push`) or the SQL Editor. Do not copy the website's publishable key into an administrative tool; applying migrations requires an authorized database role.

## Verify in the Supabase SQL Editor

The anonymous role must not be able to select the email column or all table columns, and it must retain select access to the public display fields:

```sql
SELECT
  has_table_privilege('anon', 'public.feedback', 'SELECT') AS can_select_all_columns,
  has_column_privilege('anon', 'public.feedback', 'email', 'SELECT') AS can_select_email,
  has_column_privilege('anon', 'public.feedback', 'feedback', 'SELECT') AS can_select_public_feedback;
```

Expected result: `false`, `false`, `true`.

Check that both public policies require consent:

```sql
SELECT policyname, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename = 'feedback'
  AND ('anon' = ANY (roles) OR 'authenticated' = ANY (roles));
```

Every returned policy should be the migration's consent-gated SELECT or INSERT policy. Existing rows are reset to `public_consent = false` and are therefore not displayed unless the person submits again with explicit consent.

## Verify through the public API

Using the public publishable key without retrieving any rows, request `select=email&limit=0`; the request must fail with a permission error. Then request only `select=name,company,designation,feedback,created_at,public_consent&public_consent=eq.true&limit=0`; that request should succeed. Do not query or print feedback rows while verifying permissions.

After the permission checks pass, deploy the website and submit a consented test entry, confirm the homepage displays only the public fields, then remove the test entry using an authorized database role. Confirm the test entry's email remains inaccessible through the public API.
