CREATE TABLE public.lease_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  company text NOT NULL,
  asset_class text NOT NULL,
  asset_description text,
  amount_omr numeric NOT NULL,
  term_months integer NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'submitted',
  admin_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lease_applications TO authenticated;
GRANT ALL ON public.lease_applications TO service_role;
ALTER TABLE public.lease_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "investors read own applications" ON public.lease_applications FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'super_admin'));
CREATE POLICY "investors submit own applications" ON public.lease_applications FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND status = 'submitted' AND admin_note IS NULL
    AND char_length(company) BETWEEN 1 AND 160 AND amount_omr > 0 AND term_months BETWEEN 6 AND 120);
CREATE POLICY "admins update applications" ON public.lease_applications FOR UPDATE TO authenticated
  USING (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'super_admin'))
  WITH CHECK (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'super_admin'));
CREATE TRIGGER lease_applications_touch BEFORE UPDATE ON public.lease_applications
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();