update public.admin_products set category = 'Backhoe Loader' where lower(coalesce(category,'')) in ('backhoe loaders','backhoe loader');
update public.admin_products set category = 'Machinery Spare Parts' where lower(coalesce(category,'')) in ('touring gear','outdoor accessories','accessories','spare parts','machinery spare parts');
update public.admin_products set brand = upper(brand) where lower(coalesce(brand,'')) in ('jcb','cat');
update public.admin_brands set name = upper(name) where lower(name) in ('jcb','cat');
drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images" on storage.objects for select using (bucket_id = 'product-images');