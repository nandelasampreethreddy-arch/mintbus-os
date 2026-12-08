create extension if not exists pgcrypto;
create table if not exists public.member_profiles (
 id uuid primary key default gen_random_uuid(), auth_user_id uuid unique references auth.users(id) on delete cascade,
 employee_id text unique not null, full_name text not null, designation text not null,
 access_role text not null default 'member' check(access_role in ('founder','admin','hod','member')),
 hod_teams text[] not null default '{}', primary_team text, secondary_team text,
 recovery_email text, auth_email text unique, date_of_birth date, weekly_hours numeric,
 skills text, past_work text, interests text, active boolean not null default false,
 created_at timestamptz not null default now(), check(primary_team is null or secondary_team is null or primary_team <> secondary_team)
);
create table if not exists public.assignments (
 id uuid primary key default gen_random_uuid(), employee_id text not null references public.member_profiles(employee_id) on delete cascade,
 title text not null, description text, status text not null default 'pending' check(status in ('pending','in_progress','submitted','approved','needs_changes')),
 due_date date, week_number int check(week_number between 1 and 3), created_at timestamptz not null default now()
);
create table if not exists public.audit_logs (
 id uuid primary key default gen_random_uuid(), actor uuid references auth.users(id), action text not null, target_employee_id text,
 details jsonb not null default '{}', created_at timestamptz not null default now()
);
create or replace function public.current_member_role() returns text language sql stable security definer set search_path=public as $$ select access_role from member_profiles where auth_user_id=auth.uid() $$;
create or replace function public.current_employee_id() returns text language sql stable security definer set search_path=public as $$ select employee_id from member_profiles where auth_user_id=auth.uid() $$;
create or replace function public.is_founder() returns boolean language sql stable security definer set search_path=public as $$ select coalesce(public.current_member_role()='founder',false) $$;
create or replace function public.can_view_employee(target_id text) returns boolean language sql stable security definer set search_path=public as $$
 select public.is_founder() or target_id=public.current_employee_id() or exists(
  select 1 from member_profiles viewer join member_profiles target on target.employee_id=target_id
  where viewer.auth_user_id=auth.uid() and viewer.access_role='hod'
  and (target.primary_team=any(viewer.hod_teams) or target.secondary_team=any(viewer.hod_teams))
 )
$$;
alter table public.member_profiles enable row level security;
alter table public.assignments enable row level security;
alter table public.audit_logs enable row level security;
create policy "profile self or authorized manager" on public.member_profiles for select to authenticated using (public.can_view_employee(employee_id));
create policy "founder manages profiles" on public.member_profiles for all to authenticated using(public.is_founder()) with check(public.is_founder());
create policy "authorized users read assignments" on public.assignments for select to authenticated using(public.can_view_employee(employee_id));
create policy "founder or assigned HOD manages assignments" on public.assignments for all to authenticated using(public.is_founder() or exists(select 1 from member_profiles p join member_profiles m on m.employee_id=assignments.employee_id where p.auth_user_id=auth.uid() and p.access_role='hod' and (m.primary_team=any(p.hod_teams) or m.secondary_team=any(p.hod_teams)))) with check(public.is_founder() or exists(select 1 from member_profiles p join member_profiles m on m.employee_id=assignments.employee_id where p.auth_user_id=auth.uid() and p.access_role='hod' and (m.primary_team=any(p.hod_teams) or m.secondary_team=any(p.hod_teams))));
create policy "founder reads audit" on public.audit_logs for select to authenticated using(public.is_founder());

-- Private member-to-management chat. Only the sender, intended recipient and
-- founder can read a conversation. Only approved management contacts can receive messages.
create table if not exists public.chat_messages (
 id uuid primary key default gen_random_uuid(),
 sender_employee_id text not null references public.member_profiles(employee_id) on delete cascade,
 recipient_employee_id text not null references public.member_profiles(employee_id) on delete cascade,
 body text not null check (char_length(body) between 1 and 4000),
 created_at timestamptz not null default now(),
 check(sender_employee_id <> recipient_employee_id)
);
create index if not exists chat_messages_sender_created_idx on public.chat_messages(sender_employee_id, created_at);
create index if not exists chat_messages_recipient_created_idx on public.chat_messages(recipient_employee_id, created_at);
alter table public.chat_messages enable row level security;
create or replace function public.is_authorized_chat_contact(target_employee_id text)
returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.member_profiles p where p.employee_id=target_employee_id and (p.access_role in ('founder','hod') or p.employee_id in ('GTX-05','GTX-08')))
$$;
create policy "participants and founder read chat" on public.chat_messages for select to authenticated
 using (public.is_founder() or sender_employee_id=public.current_employee_id() or recipient_employee_id=public.current_employee_id());
create policy "members send to approved management contacts" on public.chat_messages for insert to authenticated
 with check (sender_employee_id=public.current_employee_id() and public.is_authorized_chat_contact(recipient_employee_id));

-- Replace the initial insert policy so HODs can reply to members in their own teams;
-- the founder can initiate conversations with any employee.
drop policy if exists "members send to approved management contacts" on public.chat_messages;
create policy "authorized management and members send chat" on public.chat_messages for insert to authenticated
 with check (
  sender_employee_id=public.current_employee_id() and (
   public.is_founder() or
   public.is_authorized_chat_contact(recipient_employee_id) or
   exists(select 1 from public.member_profiles viewer join public.member_profiles target on target.employee_id=recipient_employee_id
    where viewer.auth_user_id=auth.uid() and viewer.access_role='hod'
    and (target.primary_team=any(viewer.hod_teams) or target.secondary_team=any(viewer.hod_teams)))
  )
 );
