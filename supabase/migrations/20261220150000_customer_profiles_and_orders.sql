-- Login-gated customer identity, address capture, and orders.
-- Idempotent: safe to re-run after merge.

CREATE TABLE IF NOT EXISTS public.customer_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone_whatsapp text NOT NULL,
  address_line text NOT NULL,
  area_city text NOT NULL,
  country text NOT NULL DEFAULT 'Oman',
  id_type text NOT NULL,
  id_number text NOT NULL,
  company_name text,
  last_login_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT customer_profiles_name_len CHECK (char_length(full_name) BETWEEN 2 AND 120),
  CONSTRAINT customer_profiles_email_len CHECK (char_length(email) BETWEEN 3 AND 255),
  CONSTRAINT customer_profiles_phone_len CHECK (char_length(phone_whatsapp) BETWEEN 6 AND 40),
  CONSTRAINT customer_profiles_id_type_chk CHECK (id_type IN ('Civil ID', 'Passport', 'CR / Company ID'))
);

CREATE TABLE IF NOT EXISTS public.customer_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code text NOT NULL UNIQUE DEFAULT ('ADX-' || upper(substr(md5(gen_random_uuid()::text), 1, 7))),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id text,
  product_name text NOT NULL,
  category text,
  quantity integer NOT NULL DEFAULT 1,
  unit_price numeric,
  currency text NOT NULL DEFAULT 'OMR',
  status text NOT NULL DEFAULT 'pending',
  delivery_address text NOT NULL,
  phone_whatsapp text NOT NULL,
  customer_notes text,
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT customer_orders_qty_chk CHECK (quantity >= 1 AND quantity <= 99),
  CONSTRAINT customer_orders_status_chk CHECK (status IN ('pending', 'confirmed', 'processing', 'completed', 'cancelled'))
);

CREATE INDEX IF NOT EXISTS customer_orders_user_id_idx ON public.customer_orders (user_id);
CREATE INDEX IF NOT EXISTS customer_orders_created_at_idx ON public.customer_orders (created_at DESC);
CREATE INDEX IF NOT EXISTS customer_profiles_last_login_idx ON public.customer_profiles (last_login_at DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.customer_profiles TO authenticated;
GRANT SELECT, INSERT ON public.customer_orders TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.customer_orders TO authenticated;
GRANT ALL ON public.customer_profiles TO service_role;
GRANT ALL ON public.customer_orders TO service_role;

ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "customers read own profile" ON public.customer_profiles;
CREATE POLICY "customers read own profile"
  ON public.customer_profiles FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'super_admin'::public.app_role));

DROP POLICY IF EXISTS "customers insert own profile" ON public.customer_profiles;
CREATE POLICY "customers insert own profile"
  ON public.customer_profiles FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "customers update own profile" ON public.customer_profiles;
CREATE POLICY "customers update own profile"
  ON public.customer_profiles FOR UPDATE TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'super_admin'::public.app_role))
  WITH CHECK (auth.uid() = user_id OR public.has_role(auth.uid(), 'super_admin'::public.app_role));

DROP POLICY IF EXISTS "super admin delete profiles" ON public.customer_profiles;
CREATE POLICY "super admin delete profiles"
  ON public.customer_profiles FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'::public.app_role));

DROP POLICY IF EXISTS "customers read own orders" ON public.customer_orders;
CREATE POLICY "customers read own orders"
  ON public.customer_orders FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'super_admin'::public.app_role));

DROP POLICY IF EXISTS "customers insert own orders" ON public.customer_orders;
CREATE POLICY "customers insert own orders"
  ON public.customer_orders FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "super admin update orders" ON public.customer_orders;
CREATE POLICY "super admin update orders"
  ON public.customer_orders FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'super_admin'::public.app_role));

DROP POLICY IF EXISTS "super admin delete orders" ON public.customer_orders;
CREATE POLICY "super admin delete orders"
  ON public.customer_orders FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'::public.app_role));

DROP TRIGGER IF EXISTS customer_profiles_touch ON public.customer_profiles;
CREATE TRIGGER customer_profiles_touch
  BEFORE UPDATE ON public.customer_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS customer_orders_touch ON public.customer_orders;
CREATE TRIGGER customer_orders_touch
  BEFORE UPDATE ON public.customer_orders
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_updated_at();

DO $$
BEGIN
  IF to_regclass('public.homepage_content') IS NOT NULL THEN
    ALTER TABLE public.homepage_content ADD COLUMN IF NOT EXISTS owner_name text;
    ALTER TABLE public.homepage_content ADD COLUMN IF NOT EXISTS phone text;
    ALTER TABLE public.homepage_content ADD COLUMN IF NOT EXISTS whatsapp text;
    ALTER TABLE public.homepage_content ADD COLUMN IF NOT EXISTS contact_email text;
    ALTER TABLE public.homepage_content ADD COLUMN IF NOT EXISTS social_links text;
    ALTER TABLE public.homepage_content ADD COLUMN IF NOT EXISTS hero_mobile_image text;
    ALTER TABLE public.homepage_content ADD COLUMN IF NOT EXISTS hero_desktop_image text;
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.log_customer_order_activity()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF to_regclass('public.admin_activity') IS NOT NULL THEN
    INSERT INTO public.admin_activity (actor_id, action, entity, entity_id, summary)
    VALUES (
      NEW.user_id,
      'order_create',
      'customer_orders',
      NEW.order_code,
      left('Customer placed order ' || NEW.order_code || ' for ' || NEW.product_name, 240)
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS customer_orders_activity ON public.customer_orders;
CREATE TRIGGER customer_orders_activity
  AFTER INSERT ON public.customer_orders
  FOR EACH ROW
  EXECUTE FUNCTION public.log_customer_order_activity();
