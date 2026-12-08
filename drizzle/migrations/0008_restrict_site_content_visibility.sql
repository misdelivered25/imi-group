ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS is_public BOOLEAN NOT NULL DEFAULT false;
UPDATE public.site_content SET is_public = true WHERE key IN ('homepage', 'contact', 'division-technologies', 'division-media', 'division-design');
DROP POLICY IF EXISTS site_content_public_read ON public.site_content;
CREATE POLICY site_content_public_read ON public.site_content
  FOR SELECT TO anon, authenticated USING (is_public = true);
