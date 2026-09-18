ALTER TABLE public.partner_leads
  ADD COLUMN IF NOT EXISTS follow_up_status text NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS follow_up_note text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

ALTER TABLE public.partner_leads
  DROP CONSTRAINT IF EXISTS partner_leads_follow_up_status_check;
ALTER TABLE public.partner_leads
  ADD CONSTRAINT partner_leads_follow_up_status_check
  CHECK (follow_up_status IN ('new','contacted','qualified','negotiating','won','lost'));

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$
LANGUAGE plpgsql SET search_path = public;

DROP TRIGGER IF EXISTS update_partner_leads_updated_at ON public.partner_leads;
CREATE TRIGGER update_partner_leads_updated_at
BEFORE UPDATE ON public.partner_leads
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();