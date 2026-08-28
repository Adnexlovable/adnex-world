-- allow spare parts kind
ALTER TABLE public.admin_products DROP CONSTRAINT IF EXISTS admin_products_kind_check;
ALTER TABLE public.admin_products ADD CONSTRAINT admin_products_kind_check CHECK (kind = ANY (ARRAY['machinery'::text,'car'::text,'part'::text]));

-- draft / review / publish workflow
ALTER TABLE public.admin_products ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'published';
ALTER TABLE public.admin_products DROP CONSTRAINT IF EXISTS admin_products_status_check;
ALTER TABLE public.admin_products ADD CONSTRAINT admin_products_status_check CHECK (status = ANY (ARRAY['draft'::text,'in_review'::text,'published'::text]));
UPDATE public.admin_products SET status = CASE WHEN published THEN 'published' ELSE 'draft' END;

-- keep the public "published" flag in sync with the editorial status
CREATE OR REPLACE FUNCTION public.sync_product_publish_state()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.published := (NEW.status = 'published');
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.sync_product_publish_state() FROM PUBLIC;
DROP TRIGGER IF EXISTS trg_sync_product_publish_state ON public.admin_products;
CREATE TRIGGER trg_sync_product_publish_state
BEFORE INSERT OR UPDATE ON public.admin_products
FOR EACH ROW EXECUTE FUNCTION public.sync_product_publish_state();

-- revision history for the spec/product editor
CREATE TABLE IF NOT EXISTS public.product_revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.admin_products(id) ON DELETE CASCADE,
  snapshot jsonb NOT NULL,
  note text,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS product_revisions_product_idx ON public.product_revisions(product_id, created_at DESC);
GRANT SELECT, INSERT, DELETE ON public.product_revisions TO authenticated;
GRANT ALL ON public.product_revisions TO service_role;
ALTER TABLE public.product_revisions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "admins manage revisions" ON public.product_revisions;
CREATE POLICY "admins manage revisions" ON public.product_revisions
  FOR ALL TO authenticated
  USING (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role))
  WITH CHECK (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role));

-- institutional partnership / investor applications
CREATE TABLE IF NOT EXISTS public.partner_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  corporate_title text,
  company text NOT NULL,
  country text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  linkedin_url text,
  vertical text NOT NULL,
  message text,
  source_path text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.partner_leads TO anon;
GRANT SELECT, INSERT, DELETE ON public.partner_leads TO authenticated;
GRANT ALL ON public.partner_leads TO service_role;
ALTER TABLE public.partner_leads ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anyone can apply" ON public.partner_leads;
CREATE POLICY "anyone can apply" ON public.partner_leads
  FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admins read applications" ON public.partner_leads;
CREATE POLICY "admins read applications" ON public.partner_leads
  FOR SELECT TO authenticated
  USING (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role));
DROP POLICY IF EXISTS "admins delete applications" ON public.partner_leads;
CREATE POLICY "admins delete applications" ON public.partner_leads
  FOR DELETE TO authenticated
  USING (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role));