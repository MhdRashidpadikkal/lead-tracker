-- Create contacts table
create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  platform text check (platform in ('whatsapp','facebook','instagram')) not null,
  profile_name text,
  profile_url text,
  phone text,
  business_name text,
  contact_person text not null,
  response text check (
    response in ('no_response','interested','not_interested','follow_up')
  ) default 'no_response',
  notes text,
  contacted_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create function to update updated_at timestamp
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Create trigger to automatically update updated_at
create trigger trigger_set_updated_at
before update on public.contacts
for each row
execute function public.set_updated_at();

-- Create indexes for better query performance
create index if not exists idx_contacts_phone on public.contacts(phone);
create index if not exists idx_contacts_profile_name on public.contacts(profile_name);
create index if not exists idx_contacts_platform on public.contacts(platform);
create index if not exists idx_contacts_contact_person on public.contacts(contact_person);
create index if not exists idx_contacts_response on public.contacts(response);
create index if not exists idx_contacts_created_at on public.contacts(created_at desc);

