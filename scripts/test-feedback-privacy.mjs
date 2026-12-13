// SPDX-FileCopyrightText: 2026 Muhammed Shareef M <106791424+shareefmx@users.noreply.github.com>
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [createMigration, privacyMigration, feedbackPage, privacyPage, mainJs] = await Promise.all([
  read('../supabase/migrations/20261206_create_feedback.sql'),
  read('../supabase/migrations/20261213_restrict_feedback_email_access.sql'),
  read('../site/feedback/index.html'),
  read('../site/privacy/index.html'),
  read('../site/main.js'),
]);

const migrations = [createMigration, privacyMigration].map((sql) => sql.toLowerCase().replace(/\s+/g, ' '));
for (const sql of migrations) {
  assert.match(sql, /public_consent boolean not null default false/, 'feedback rows default to private');
  assert.match(sql, /with check \(public_consent is true\)/, 'public feedback inserts require consent');
  assert.match(sql, /using \(public_consent is true\)/, 'only consented feedback rows are public');
  assert.match(sql, /revoke all privileges on table public\.feedback from public, anon, authenticated/, 'public table privileges are revoked');
  assert.match(sql, /revoke select \(email\) on table public\.feedback from public, anon, authenticated/, 'existing direct email column grants are revoked');
  assert.match(sql, /grant select \(id, name, company, designation, feedback, created_at, public_consent\)/, 'public readers get only display columns');
  assert.match(sql, /grant insert \(name, email, company, designation, feedback, public_consent\)/, 'public submissions can insert only form columns');
}
assert.match(privacyMigration, /from pg_policies[\s\S]*'public' = any \(roles\)[\s\S]*drop policy/i, 'upgrade migration removes previous public-facing policies');
assert.match(privacyMigration, /update public\.feedback\s+set public_consent = false/i, 'legacy rows are hidden until consent is collected again');

assert.match(feedbackPage, /name="public_consent"[^>]*type="checkbox"[^>]*required/i, 'feedback form requires an explicit public-display consent checkbox');
assert.match(feedbackPage, /name, optional company and role, and feedback may appear publicly/i, 'form explains public display before submission');
assert.match(feedbackPage, /my email address will not be displayed/i, 'form says email is private');
assert.match(mainJs, /public_consent: fd\.get\('public_consent'\) === 'true'/, 'form submits the explicit consent value');
assert.match(mainJs, /select=name,company,designation,feedback,created_at,public_consent&public_consent=eq\.true/i, 'homepage queries only safe columns and only consented rows');
assert.doesNotMatch(mainJs, /feedback\?select=[^'"`]*email/i, 'public feedback API query never selects email');
assert.match(privacyPage, /name, email address, optional company and designation, and feedback text/, 'privacy page lists feedback form fields');
assert.match(privacyPage, /email address is kept private and is not included in the public feedback API or display/i, 'privacy page describes the email access boundary');
assert.match(privacyPage, /email.*?to request deletion/i, 'privacy page provides a feedback deletion path');

console.log('Feedback privacy checks passed: schema, RLS, column grants, form consent, API query, and disclosure.');
