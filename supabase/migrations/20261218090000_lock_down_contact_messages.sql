-- Lock down the contact form table.
--
-- Migration 20251028122232 added "Anyone can view contact messages" (SELECT USING (true)),
-- which let anyone holding the public anon key read every message ever sent through the form.
-- After this migration:
--   * visitors (anon) can only INSERT a new message, nothing else;
--   * nobody can SELECT, UPDATE or DELETE through the public API;
--   * you read messages in the Supabase dashboard (Table editor), which uses the service role
--     and is not affected by these policies.

DROP POLICY IF EXISTS "Anyone can view contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Authenticated users can view messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Authenticated users can update messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Anyone can submit contact messages" ON public.contact_messages;

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Insert only, with sane sizes, and a new message always starts unread.
CREATE POLICY "Visitors can submit contact messages"
ON public.contact_messages
FOR INSERT
TO anon, authenticated
WITH CHECK (
  read = false
  AND char_length(name) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 254
  AND char_length(subject) BETWEEN 1 AND 150
  AND char_length(message) BETWEEN 1 AND 5000
);

-- Belt and braces: remove table privileges the public roles never need.
REVOKE SELECT, UPDATE, DELETE ON public.contact_messages FROM anon, authenticated;
