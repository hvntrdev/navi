-- Apply after 001. Existing businesses require verification and re-approval.
begin;
drop policy if exists "Public can read businesses for widget" on public.businesses;
alter table public.businesses
 add column if not exists verified boolean not null default false,
 add column if not exists launcher_shape text default 'circle',
 add column if not exists proactive boolean not null default false,
 add column if not exists dwell_seconds integer not null default 30;
alter table public.documents
 add column if not exists published_at timestamptz,
 add column if not exists kind text not null default 'note',
 add column if not exists title text not null default 'Imported information',
 add column if not exists image text;
-- Only the server can write. Avoid owner writes bypassing validation or enabling a domain.
revoke all on public.businesses, public.documents from public, anon, authenticated;
grant select on public.businesses, public.documents to authenticated;
grant select, insert, update, delete on public.businesses, public.documents to service_role;

create or replace function public.match_documents(
 query_embedding vector(1536), match_business_id uuid, match_count int default 5
) returns table(id uuid,url text,content_chunk text,similarity float)
language sql stable security invoker set search_path=pg_catalog,public,extensions as $$
 select d.id,d.url,d.content_chunk,1-(d.embedding <=> query_embedding)
 from public.documents d where d.business_id=match_business_id
 and d.published_at > now()-interval '90 days' and d.embedding is not null
 order by d.embedding <=> query_embedding limit least(greatest(match_count,1),8)
$$;
revoke execute on function public.match_documents(vector, uuid, int) from public, anon, authenticated;
grant execute on function public.match_documents(vector, uuid, int) to service_role;

create table if not exists public.navi_usage(
 scope text not null, bucket timestamptz not null, used integer not null, primary key(scope,bucket)
);
alter table public.navi_usage enable row level security;
revoke all on public.navi_usage from public, anon, authenticated;
grant select,insert,update,delete on public.navi_usage to service_role;
create or replace function public.navi_reserve(scope_key text, minutes int, max_calls int)
returns boolean language plpgsql security invoker set search_path=pg_catalog,public as $$
declare hits int;
begin
 insert into public.navi_usage as u(scope,bucket,used)
 values(scope_key,to_timestamp(floor(extract(epoch from now())/(60*minutes))*60*minutes),1)
 on conflict(scope,bucket) do update set used=u.used+1 where u.used<max_calls
 returning used into hits;
 return hits is not null;
end $$;
revoke execute on function public.navi_reserve(text,int,int) from public, anon, authenticated;
grant execute on function public.navi_reserve(text,int,int) to service_role;

-- Aggregate completed public responses without storing visitor IDs or messages.
create table if not exists public.navi_daily(
 business_id uuid not null references public.businesses(id) on delete cascade,
 day date not null,
 responses int not null default 0,
 recommendations int not null default 0,
 primary key (business_id,day)
);
alter table public.navi_daily enable row level security;
revoke all on public.navi_daily from public, anon, authenticated;
grant select,insert,update,delete on public.navi_daily to service_role;
create or replace function public.navi_record(tenant uuid, recommended boolean)
returns void language sql security invoker set search_path=pg_catalog,public as $$
 insert into public.navi_daily as d(business_id,day,responses,recommendations)
 values (tenant,(now() at time zone 'UTC')::date,1,recommended::int)
 on conflict (business_id,day) do update
 set responses=d.responses+1,recommendations=d.recommendations+excluded.recommendations;
$$;
revoke execute on function public.navi_record(uuid,boolean) from public, anon, authenticated;
grant execute on function public.navi_record(uuid,boolean) to service_role;
commit;
