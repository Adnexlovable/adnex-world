drop policy if exists "anyone can apply" on public.partner_leads;

create policy "anyone can apply"
on public.partner_leads
for insert
to anon, authenticated
with check (
  char_length(full_name) between 2 and 120
  and char_length(company) between 1 and 160
  and char_length(country) between 2 and 80
  and char_length(email) between 3 and 255
  and position('@' in email) > 1
  and char_length(whatsapp) between 5 and 40
  and char_length(vertical) between 1 and 80
  and (corporate_title is null or char_length(corporate_title) <= 120)
  and (linkedin_url is null or char_length(linkedin_url) <= 300)
  and (message is null or char_length(message) <= 2000)
  and (source_path is null or char_length(source_path) <= 300)
  and follow_up_status = 'new'
  and follow_up_note is null
);