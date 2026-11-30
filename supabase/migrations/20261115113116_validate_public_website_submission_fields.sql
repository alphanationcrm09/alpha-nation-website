
alter table public.appointments
  add constraint appointments_full_name_length_check
    check (char_length(btrim(full_name)) between 2 and 120),
  add constraint appointments_phone_length_check
    check (char_length(btrim(phone)) between 7 and 32),
  add constraint appointments_email_length_check
    check (email is null or char_length(email) <= 254),
  add constraint appointments_state_code_format_check
    check (state_code ~ '^[A-Z]{2}$'),
  add constraint appointments_zip_code_format_check
    check (zip_code ~ '^[0-9]{5}(-[0-9]{4})?$'),
  add constraint appointments_address_length_check
    check (char_length(btrim(residential_address)) between 3 and 250),
  add constraint appointments_city_length_check
    check (char_length(btrim(city)) between 2 and 100),
  add constraint appointments_service_length_check
    check (char_length(btrim(insurance_type)) between 2 and 80),
  add constraint appointments_source_length_check
    check (source is null or char_length(source) <= 40);

alter table public.inquiries
  add constraint inquiries_full_name_length_check
    check (char_length(btrim(full_name)) between 2 and 120),
  add constraint inquiries_phone_length_check
    check (char_length(btrim(phone)) between 7 and 32),
  add constraint inquiries_email_length_check
    check (email is null or char_length(email) <= 254),
  add constraint inquiries_state_code_format_check
    check (state_code is null or state_code ~ '^[A-Z]{2}$'),
  add constraint inquiries_zip_code_format_check
    check (zip_code is null or zip_code ~ '^[0-9]{5}(-[0-9]{4})?$'),
  add constraint inquiries_type_length_check
    check (char_length(btrim(inquiry_type)) between 2 and 80),
  add constraint inquiries_message_length_check
    check (message is null or char_length(message) <= 3000),
  add constraint inquiries_source_length_check
    check (source is null or char_length(source) <= 40);
;
