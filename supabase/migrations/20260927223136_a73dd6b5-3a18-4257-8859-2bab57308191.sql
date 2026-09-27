GRANT UPDATE ON public.partner_leads TO authenticated;
CREATE POLICY "admins update applications" ON public.partner_leads FOR UPDATE TO authenticated
USING (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role))
WITH CHECK (has_role(auth.uid(),'super_admin'::app_role) OR has_role(auth.uid(),'admin'::app_role));