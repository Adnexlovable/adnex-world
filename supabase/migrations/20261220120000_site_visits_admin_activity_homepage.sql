-- Free first-party analytics, owner activity log, and editable homepage copy.
-- Idempotent: safe to re-run after merge.

-- ---------------------------------------------------------------------------
-- site_visits: anonymous INSERT, super_admin SELECT only
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  page_title text,
  referrer text,
  device_type text NOT NULL DEFAULT 'desktop',
  session_id text NOT NULL,
  visitor_name text,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT site_visits_path_len CHECK (char_length(path) BETWEEN 1 AND 300),
  CONSTRAINT site_visits_title_len CHECK (page_title IS NULL OR char_length(page_title) <= 200),
  CONSTRAINT site_visits_referrer_len CHECK (referrer IS NULL OR char_length(referrer) <= 500),
  CONSTRAINT site_visits_session_len CHECK (char_length(session_id) BETWEEN 8 AND 80),
  CONSTRAINT site_visits_name_len CHECK (visitor_name IS NULL OR char_length(visitor_name) <= 120),
  CONSTRAINT site_visits_device_chk CHECK (device_type IN ('mobile', 'tablet', 'desktop'))
);

CREATE INDEX IF NOT EXISTS site_visits_created_at_idx ON public.site_visits (created_at DESC);
CREATE INDEX IF NOT EXISTS site_visits_path_idx ON public.site_visits (path);
CREATE INDEX IF NOT EXISTS site_visits_session_idx ON public.site_visits (session_id);

GRANT INSERT ON public.site_visits TO anon, authenticated;
GRANT SELECT ON public.site_visits TO authenticated;
GRANT ALL ON public.site_visits TO service_role;

ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon insert public site visits" ON public.site_visits;
CREATE POLICY "anon insert public site visits"
  ON public.site_visits
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    path NOT LIKE '/admin%'
    AND path NOT LIKE '/auth%'
    AND path NOT LIKE '/reset-password%'
    AND path NOT LIKE '/admin-preview%'
  );

DROP POLICY IF EXISTS "super admin reads site visits" ON public.site_visits;
CREATE POLICY "super admin reads site visits"
  ON public.site_visits
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'::public.app_role));

-- ---------------------------------------------------------------------------
-- admin_activity: owner create/update/delete trail
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity text NOT NULL,
  entity_id text,
  summary text NOT NULL,
  detail jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT admin_activity_action_len CHECK (char_length(action) BETWEEN 1 AND 80),
  CONSTRAINT admin_activity_entity_len CHECK (char_length(entity) BETWEEN 1 AND 80),
  CONSTRAINT admin_activity_summary_len CHECK (char_length(summary) BETWEEN 1 AND 240)
);

CREATE INDEX IF NOT EXISTS admin_activity_created_at_idx ON public.admin_activity (created_at DESC);

GRANT SELECT, INSERT ON public.admin_activity TO authenticated;
GRANT ALL ON public.admin_activity TO service_role;

ALTER TABLE public.admin_activity ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "super admin reads activity" ON public.admin_activity;
CREATE POLICY "super admin reads activity"
  ON public.admin_activity
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'::public.app_role));

DROP POLICY IF EXISTS "super admin writes activity" ON public.admin_activity;
CREATE POLICY "super admin writes activity"
  ON public.admin_activity
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'super_admin'::public.app_role));

-- ---------------------------------------------------------------------------
-- homepage_content: public read, super_admin write
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.homepage_content (
  id text PRIMARY KEY DEFAULT 'home',
  hero_tag text,
  hero_h1 text,
  hero_subtitle text,
  hero_cta1 text,
  hero_cta2 text,
  machinery_intro text,
  about_p1 text,
  about_p2 text,
  featured_note text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.homepage_content TO anon, authenticated;
GRANT INSERT, UPDATE ON public.homepage_content TO authenticated;
GRANT ALL ON public.homepage_content TO service_role;

ALTER TABLE public.homepage_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public reads homepage content" ON public.homepage_content;
CREATE POLICY "public reads homepage content"
  ON public.homepage_content
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "super admin writes homepage content" ON public.homepage_content;
CREATE POLICY "super admin writes homepage content"
  ON public.homepage_content
  FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'super_admin'::public.app_role));

INSERT INTO public.homepage_content (id)
VALUES ('home')
ON CONFLICT (id) DO NOTHING;

DROP TRIGGER IF EXISTS homepage_content_touch ON public.homepage_content;
CREATE TRIGGER homepage_content_touch
  BEFORE UPDATE ON public.homepage_content
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_updated_at();
