-- migration: admin groups page
-- purpose: the admin page «Grupper» (/admin/grupper) lists every group with
--          its teacher, members and what is shared with it, and lets an admin
--          add users to a group by hand (without the access code) and remove
--          them again.
-- affected: new functions public.admin_list_groups,
--           public.admin_group_members, public.admin_add_group_members,
--           public.admin_remove_group_member
-- special: additive only. no tables or policies change. every function checks
--          public.is_admin() itself, since they are security definer.

-- ---------------------------------------------------------------------------
-- admin_list_groups: every group with owner, member count and shared content
-- ---------------------------------------------------------------------------
create or replace function public.admin_list_groups()
returns table (
  id uuid,
  name text,
  access_code text,
  owner_id uuid,
  owner_email text,
  owner_name text,
  member_count bigint,
  word_list_count bigint,
  chatbot_count bigint,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'admin only';
  end if;

  return query
  select
    g.id,
    g.name,
    g.access_code,
    g.created_by,
    u.email::text,
    p.first_name,
    (select count(*) from public.group_members m where m.group_id = g.id),
    (select count(*) from public.word_list_groups w where w.group_id = g.id),
    (select count(*) from public.chatbot_groups c where c.group_id = g.id)
      + (select count(*) from public.chatbot_collection_groups cc where cc.group_id = g.id),
    g.created_at
  from public.groups g
  left join auth.users u on u.id = g.created_by
  left join public.profiles p on p.id = g.created_by
  order by g.created_at desc;
end;
$$;

revoke all on function public.admin_list_groups() from public, anon;
grant execute on function public.admin_list_groups() to authenticated;

-- ---------------------------------------------------------------------------
-- admin_group_members: the members of one group, with name and role
-- ---------------------------------------------------------------------------
create or replace function public.admin_group_members(p_group_id uuid)
returns table (
  user_id uuid,
  email text,
  first_name text,
  role text,
  joined_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'admin only';
  end if;

  return query
  select
    m.user_id,
    u.email::text,
    p.first_name,
    coalesce(nullif(u.raw_app_meta_data ->> 'role', ''), p.role::text, 'student'),
    m.joined_at
  from public.group_members m
  left join auth.users u on u.id = m.user_id
  left join public.profiles p on p.id = m.user_id
  where m.group_id = p_group_id
  order by coalesce(p.first_name, u.email::text);
end;
$$;

revoke all on function public.admin_group_members(uuid) from public, anon;
grant execute on function public.admin_group_members(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- admin_add_group_members: adds users to a group without the access code.
-- users already in the group are skipped. returns how many were added.
-- ---------------------------------------------------------------------------
create or replace function public.admin_add_group_members(p_group_id uuid, p_user_ids uuid[])
returns integer
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_added integer;
begin
  if not public.is_admin() then
    raise exception 'admin only';
  end if;

  if not exists (select 1 from public.groups where public.groups.id = p_group_id) then
    raise exception 'group not found';
  end if;

  insert into public.group_members (group_id, user_id)
  select p_group_id, u.id
  from auth.users u
  where u.id = any (coalesce(p_user_ids, '{}'))
  on conflict (group_id, user_id) do nothing;

  get diagnostics v_added = row_count;
  return v_added;
end;
$$;

revoke all on function public.admin_add_group_members(uuid, uuid[]) from public, anon;
grant execute on function public.admin_add_group_members(uuid, uuid[]) to authenticated;

-- ---------------------------------------------------------------------------
-- admin_remove_group_member: removes one user from a group
-- ---------------------------------------------------------------------------
create or replace function public.admin_remove_group_member(p_group_id uuid, p_user_id uuid)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'admin only';
  end if;

  delete from public.group_members
  where public.group_members.group_id = p_group_id
    and public.group_members.user_id = p_user_id;
end;
$$;

revoke all on function public.admin_remove_group_member(uuid, uuid) from public, anon;
grant execute on function public.admin_remove_group_member(uuid, uuid) to authenticated;
