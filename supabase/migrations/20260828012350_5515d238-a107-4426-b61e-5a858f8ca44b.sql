CREATE TABLE public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  rating smallint NOT NULL,
  body text NOT NULL,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.reviews TO anon;
GRANT SELECT, INSERT ON public.reviews TO authenticated;
GRANT ALL ON public.reviews TO service_role;

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public reads published reviews" ON public.reviews
  FOR SELECT TO anon, authenticated
  USING (published = true);

CREATE POLICY "anyone can submit a review" ON public.reviews
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(name) BETWEEN 2 AND 80
    AND (company IS NULL OR char_length(company) <= 120)
    AND rating BETWEEN 1 AND 5
    AND char_length(body) BETWEEN 10 AND 1000
    AND published = true
  );

CREATE POLICY "admins manage reviews" ON public.reviews
  FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'super_admin'::app_role) OR has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'super_admin'::app_role) OR has_role(auth.uid(), 'admin'::app_role));

-- Security fix: product-images objects were readable by anyone regardless of
-- whether the owning product is published. Scope public reads to files that
-- belong to a published product.
CREATE OR REPLACE FUNCTION public.is_published_product_image(_path text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_products p
    WHERE p.published = true
      AND (
        p.cover_image = _path
        OR p.images ? _path
      )
  )
$$;

REVOKE EXECUTE ON FUNCTION public.is_published_product_image(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_published_product_image(text) TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;

CREATE POLICY "published product images are readable" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (
    bucket_id = 'product-images'
    AND public.is_published_product_image(name)
  );