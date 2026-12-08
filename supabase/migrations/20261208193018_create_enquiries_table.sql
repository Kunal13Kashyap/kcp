/*
# Create enquiries table (single-tenant, no auth)

1. New Tables
- `enquiries`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — contact person name
  - `company_name` (text) — company / organisation name (optional)
  - `email` (text, not null) — reply-to email
  - `phone` (text, not null) — contact phone number
  - `project_type` (text) — type of HVAC project requested
  - `project_location` (text) — site location
  - `message` (text, not null) — enquiry details
  - `status` (text, default 'new') — enquiry pipeline status
  - `created_at` (timestamptz, default now()) — submission time

2. Security
- Enable RLS on `enquiries`.
- Grant INSERT to `anon, authenticated` (public enquiry form, no sign-in).
- Allow anon + authenticated INSERT because the enquiry form is intentionally public.
- No SELECT grant: enquiries are read only by the business owner via service-role tooling.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company_name text,
  email text NOT NULL,
  phone text NOT NULL,
  project_type text,
  project_location text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_enquiries" ON enquiries;
CREATE POLICY "anon_insert_enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
