CREATE TABLE public.seo_settings (
  id text PRIMARY KEY,
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  og_title text NOT NULL DEFAULT '',
  og_description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.seo_settings TO anon;
GRANT SELECT, INSERT, UPDATE ON public.seo_settings TO authenticated;
GRANT ALL ON public.seo_settings TO service_role;

ALTER TABLE public.seo_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "seo settings readable by everyone" ON public.seo_settings
  FOR SELECT USING (true);

CREATE POLICY "admins insert seo settings" ON public.seo_settings
  FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role));

CREATE POLICY "admins update seo settings" ON public.seo_settings
  FOR UPDATE TO authenticated
  USING (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role))
  WITH CHECK (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role));

CREATE TRIGGER seo_settings_updated_at BEFORE UPDATE ON public.seo_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.seo_settings (id, title, description, og_title, og_description, image_url)
VALUES (
  'home',
  'ADNEX Oman — Vision 2040 Machinery Investment & US 4x4 Sourcing',
  'Deploy capital into asset-backed Oman Vision 2040 heavy equipment leasing and US auction 4x4 vehicle imports. 12+ years GCC trade dominance.',
  'ADNEX Oman — Strategic Vision 2040 Machinery Investment & US 4x4 Sourcing Gateway',
  'Deploy capital into asset-backed Oman Vision 2040 heavy equipment leasing and US auction 4x4 vehicle imports. 12+ years GCC trade dominance.',
  '/og-investment.jpg'
);