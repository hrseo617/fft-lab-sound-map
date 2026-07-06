create table if not exists public.fft_records (
  id uuid primary key default gen_random_uuid(),
  session_id text not null default '2026-space-sound-1',
  student_name text,
  position text not null,
  low_value double precision,
  mid_value double precision,
  high_value double precision,
  overall_value double precision,
  image_url text,
  memo text,
  created_at timestamptz not null default now()
);

do $$
begin
  begin
    alter publication supabase_realtime add table public.fft_records;
  exception when duplicate_object then null;
  end;
end $$;

alter table public.fft_records enable row level security;

drop policy if exists "allow read fft_records" on public.fft_records;
drop policy if exists "allow insert fft_records" on public.fft_records;
drop policy if exists "allow delete fft_records" on public.fft_records;

create policy "allow read fft_records" on public.fft_records for select to anon using (true);
create policy "allow insert fft_records" on public.fft_records for insert to anon with check (true);
create policy "allow delete fft_records" on public.fft_records for delete to anon using (true);
