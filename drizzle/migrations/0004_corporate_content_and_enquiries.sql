ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS division TEXT,
  ADD COLUMN IF NOT EXISTS summary TEXT,
  ADD COLUMN IF NOT EXISTS content TEXT,
  ADD COLUMN IF NOT EXISTS image_alt TEXT,
  ADD COLUMN IF NOT EXISTS external_url TEXT,
  ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS published BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS project_kind TEXT NOT NULL DEFAULT 'selected_work',
  ADD COLUMN IF NOT EXISTS sort_order INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();

DROP POLICY IF EXISTS proj_read ON public.projects;
CREATE POLICY proj_public_read ON public.projects
  FOR SELECT TO anon, authenticated USING (published = true);

CREATE TABLE public.partnerships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  logo_url TEXT,
  category TEXT,
  description TEXT,
  activity TEXT,
  partnership_year INTEGER,
  image_url TEXT,
  external_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.partnerships TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.partnerships TO authenticated;
GRANT ALL ON public.partnerships TO service_role;
ALTER TABLE public.partnerships ENABLE ROW LEVEL SECURITY;
CREATE POLICY partnerships_public_read ON public.partnerships
  FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY partnerships_staff_write ON public.partnerships
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
  WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));

CREATE TABLE public.insights_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  author_name TEXT NOT NULL DEFAULT 'IMI Group',
  featured_image_url TEXT,
  featured_image_alt TEXT,
  published_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  featured BOOLEAN NOT NULL DEFAULT false,
  seo_title TEXT,
  seo_description TEXT,
  related_slugs TEXT[] NOT NULL DEFAULT '{}',
  created_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.insights_articles TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.insights_articles TO authenticated;
GRANT ALL ON public.insights_articles TO service_role;
ALTER TABLE public.insights_articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY insights_public_read ON public.insights_articles
  FOR SELECT TO anon, authenticated
  USING (status = 'published' AND published_at IS NOT NULL AND published_at <= now());
CREATE POLICY insights_staff_write ON public.insights_articles
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
  WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));

CREATE TABLE public.contact_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  organisation TEXT,
  phone TEXT,
  service TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  consent BOOLEAN NOT NULL DEFAULT false CHECK (consent = true),
  idempotency_key TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'responded', 'archived')),
  delivery_status TEXT NOT NULL DEFAULT 'not_configured',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE, DELETE ON public.contact_enquiries TO authenticated;
GRANT ALL ON public.contact_enquiries TO service_role;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY contact_admin_read ON public.contact_enquiries
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY contact_admin_update ON public.contact_enquiries
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY contact_admin_delete ON public.contact_enquiries
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.contact_submission_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_submission_attempts TO service_role;
ALTER TABLE public.contact_submission_attempts ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.site_content (
  key TEXT PRIMARY KEY,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_content TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY site_content_public_read ON public.site_content
  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY site_content_staff_write ON public.site_content
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
  WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));

CREATE OR REPLACE FUNCTION public.set_content_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER projects_content_updated_at BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.set_content_updated_at();
CREATE TRIGGER partnerships_updated_at BEFORE UPDATE ON public.partnerships
  FOR EACH ROW EXECUTE FUNCTION public.set_content_updated_at();
CREATE TRIGGER insights_updated_at BEFORE UPDATE ON public.insights_articles
  FOR EACH ROW EXECUTE FUNCTION public.set_content_updated_at();
CREATE TRIGGER enquiries_updated_at BEFORE UPDATE ON public.contact_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.set_content_updated_at();
CREATE TRIGGER site_content_updated_at BEFORE UPDATE ON public.site_content
  FOR EACH ROW EXECUTE FUNCTION public.set_content_updated_at();

INSERT INTO public.partnerships (name, slug, featured, status, sort_order)
VALUES
  ('CUT CEOs', 'cut-ceos', true, 'published', 1),
  ('Zimbabwe Youth and Varsity CEOs', 'zimbabwe-youth-varsity-ceos', true, 'published', 2),
  ('DMC', 'dmc', true, 'published', 3),
  ('Moneyfest Enterprises', 'moneyfest-enterprises', true, 'published', 4)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects
  (name, slug, client_name, description, project_type, cover_image_url, status, division, summary, content, image_alt, external_url, featured, published, project_kind, sort_order)
VALUES
  ('CUT CEOs Night of Influence', 'cut-ceos-night-of-influence', 'CUT CEOs', 'Event campaign artwork created for the CUT CEOs Night of Influence dinner.', 'Digital Campaigns', '/__l5e/assets-v1/ef27cfca-f2b4-4c35-b798-f4bbcd94c4bd/imi-cut-ceos-dinner.jpeg', 'active', 'IMI Design', 'Leadership event graphics with a formal, high-contrast visual system.', 'A supplied IMI Design poster for the CUT CEOs Night of Influence dinner, presented as selected graphic design work.', 'CUT CEOs Night of Influence dinner poster designed by IMI Design', 'https://imimedia6.pixieset.com/imidesignxcutceos/cutceosgraphics/', true, true, 'selected_work', 1),
  ('CUT CEOs Campus Store', 'cut-ceos-campus-store', 'CUT CEOs', 'Launch artwork for the CUT CEOs campus store.', 'Social Media Graphics', '/__l5e/assets-v1/8351f195-8284-4ddc-8f32-885bdd9949a6/imi-cut-ceos-store.jpeg', 'active', 'IMI Design', 'A bold opening announcement adapted for digital promotion.', 'A supplied IMI Design campus-store opening graphic, presented as selected visual communication work.', 'CUT CEOs campus store opening artwork designed by IMI Design', 'https://imimedia6.pixieset.com/imidesignxcutceos/cutceosgraphics/', true, true, 'selected_work', 2),
  ('Velvet & Bloom Graduation Campaign', 'velvet-bloom-graduation', NULL, 'Graduation promotion artwork supplied as IMI Design work.', 'Poster Design', '/__l5e/assets-v1/f98a679b-d1c2-492a-8a36-a7e31a4a0313/imi-velvet-bloom.jpeg', 'active', 'IMI Design', 'A graduation promotion built around portrait-led composition.', 'A supplied IMI Design graduation promotion poster. No printing or merchandise production service is implied.', 'Velvet and Bloom graduation promotion poster designed by IMI Design', 'https://imimedia6.pixieset.com/imidesignxcutceos/standalonedesigns/', true, true, 'selected_work', 3),
  ('Dhara Album Launch Artwork', 'dhara-album-launch', NULL, 'Album launch poster supplied as IMI Design work.', 'Poster Design', '/__l5e/assets-v1/2db126c8-1493-4538-9bb6-18c8f9519027/imi-dhara-launch.jpeg', 'active', 'IMI Design', 'Music launch artwork with an editorial event-poster layout.', 'A supplied IMI Design album launch poster, presented as selected graphic artwork.', 'Dhara album launch poster designed by IMI Design', 'https://imimedia6.pixieset.com/imidesignxcutceos/standalonedesigns/', false, true, 'selected_work', 4),
  ('Executive Birthday Poster', 'executive-birthday-poster', NULL, 'Executive birthday poster supplied as IMI Design work.', 'Digital Artwork', '/__l5e/assets-v1/bbfba73d-0a9b-48be-a0e3-67429dfdfc18/imi-uebert-angel.jpeg', 'active', 'IMI Design', 'A formal portrait-led celebratory composition.', 'A supplied IMI Design executive birthday poster, presented as selected digital artwork.', 'Executive birthday poster designed by IMI Design', 'https://imimedia6.pixieset.com/imidesignxcutceos/standalonedesigns/', false, true, 'selected_work', 5),
  ('IMI Design Opening Flyer', 'imi-design-opening-flyer', NULL, 'Opening announcement flyer for IMI Design.', 'Flyer Design', '/__l5e/assets-v1/5d95d6cc-adac-4207-8861-c44d02996be5/imi-design-open.jpeg', 'active', 'IMI Design', 'A service announcement flyer for the creative design division.', 'IMI Group’s own opening flyer for IMI Design, focused on graphic design and visual communication.', 'IMI Design opening announcement flyer', 'https://imimedia6.pixieset.com/imidesignxcutceos/standalonedesigns/', false, true, 'internal_product', 6),
  ('Zim Uni Hub', 'zim-uni-hub', NULL, 'A concept for a digital hub connecting Zimbabwean university students with resources and opportunities.', 'Website and Digital Projects', NULL, 'concept', 'IMI Technologies', 'A clearly labelled digital-platform concept for student resources and community.', 'Concept scope: an opportunity board, resource library, events, and community features. This is presented as a concept, not a claimed client launch.', NULL, NULL, true, true, 'concept', 10),
  ('Murimi.AI', 'murimi-ai', NULL, 'An AI farming-assistant concept tailored to African smallholder agriculture.', 'AI and Digital Products', NULL, 'concept', 'IMI Technologies', 'A clearly labelled AgriTech AI concept.', 'Concept scope: multilingual crop guidance, weather alerts, and market information. This is presented as a concept, not a claimed deployment.', NULL, NULL, true, true, 'concept', 11),
  ('BioInsight.AI', 'bioinsight-ai', NULL, 'A concept for AI-supported biomedical data interpretation in African contexts.', 'AI and Digital Products', NULL, 'concept', 'IMI Technologies', 'A clearly labelled HealthTech AI concept.', 'Concept scope: research workflows, data ingestion, and contextual summaries. This is presented as a concept, not a claimed clinical product.', NULL, NULL, false, true, 'concept', 12),
  ('CUT CEOs Attendance System', 'cut-ceos-attendance', 'CUT CEOs', 'A digital attendance and member-management project for CUT CEOs.', 'Website and Digital Projects', NULL, 'active', 'IMI Technologies', 'QR check-in, member records, reports, and administration.', 'Existing IMI project scope covering digital attendance, member records, reporting, and an administration dashboard.', NULL, NULL, true, true, 'internal_product', 13)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  client_name = EXCLUDED.client_name,
  description = EXCLUDED.description,
  project_type = EXCLUDED.project_type,
  cover_image_url = EXCLUDED.cover_image_url,
  status = EXCLUDED.status,
  division = EXCLUDED.division,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  image_alt = EXCLUDED.image_alt,
  external_url = EXCLUDED.external_url,
  featured = EXCLUDED.featured,
  published = EXCLUDED.published,
  project_kind = EXCLUDED.project_kind,
  sort_order = EXCLUDED.sort_order;

INSERT INTO public.site_content (key, data)
VALUES
  ('homepage', '{"headline":"Engineering Ideas. Creating Impact.","description":"IMI Group brings technology, creative media and graphic design together to help organisations build, communicate and grow."}'::jsonb),
  ('contact', '{"whatsapp":"+263785693657","emailSetupActive":false,"generalInbox":"info@imigroupzim.com","enquiryInbox":"enquiries@imigroupzim.com","partnershipInbox":"partnerships@imigroupzim.com"}'::jsonb),
  ('division-technologies', '{"mission":"Build useful digital products and technology solutions for organisations navigating growth and digital transformation."}'::jsonb),
  ('division-media', '{"mission":"Produce purposeful media content and manage digital communication that helps organisations connect with their audiences."}'::jsonb),
  ('division-design', '{"mission":"Create distinctive graphic artwork, visual identities and design assets for businesses, institutions, organisations and individuals."}'::jsonb)
ON CONFLICT (key) DO NOTHING;
