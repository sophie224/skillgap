---
name: db-change
description: Change the SkillGap Supabase database (new table, column, view, function or policy). Use whenever SQL or the database schema needs to change.
---

# Change the database

1. Read `docs/DATABASE.md` and the existing files in `supabase/migrations/` to see current tables and naming.
2. Write a **new** migration file `supabase/migrations/YYYYMMDDHHMMSS_short_name.sql`. Never edit an old migration.
3. Rules for the SQL:
   - `alter table ... enable row level security` on every new table, with select/insert/update/delete policies using `auth.uid()`.
   - Shared read-only data (like `skills`) gets a select policy for `authenticated` only.
   - Use `security invoker` for views and `security definer` functions only when needed, with `set search_path = public`.
   - Add indexes for foreign keys used in filters.
4. Update `src/lib/database.types.ts` by hand to match (Row, Insert, Update, Views, Functions).
5. Add or change functions in `src/lib/api.ts`. Pages must not call `supabase` directly.
6. Update the tables in `docs/DATABASE.md`.
7. The Supabase CLI is not installed. Tell the user clearly: "Paste `supabase/migrations/<file>.sql` into the Supabase SQL editor and run it." Then wait for them to confirm before testing against the database.
