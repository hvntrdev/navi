-- Enable pgvector
create extension if not exists vector;

-- Businesses table
create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  website_url text not null,
  theme_color text default '#2563eb',
  greeting_message text default 'Hi! Ask me anything about our website.',
  crawl_status text default 'pending',
  created_at timestamptz default now()
);

-- Documents (content chunks with embeddings)
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  url text not null,
  content_chunk text not null,
  embedding vector(1536),
  created_at timestamptz default now()
);

-- Indexes
create index if not exists documents_business_id_idx on documents(business_id);
create index if not exists businesses_user_id_idx on businesses(user_id);

-- Vector similarity search function
create or replace function match_documents(
  query_embedding vector(1536),
  match_business_id uuid,
  match_count int default 5
)
returns table (
  id uuid,
  url text,
  content_chunk text,
  similarity float
)
language sql stable
as $$
  select
    d.id,
    d.url,
    d.content_chunk,
    1 - (d.embedding <=> query_embedding) as similarity
  from documents d
  where d.business_id = match_business_id
    and d.embedding is not null
  order by d.embedding <=> query_embedding
  limit match_count;
$$;

-- Row Level Security
alter table businesses enable row level security;
alter table documents enable row level security;

create policy "Users can view own businesses"
  on businesses for select
  using (auth.uid() = user_id);

create policy "Users can insert own businesses"
  on businesses for insert
  with check (auth.uid() = user_id);

create policy "Users can update own businesses"
  on businesses for update
  using (auth.uid() = user_id);

create policy "Users can delete own businesses"
  on businesses for delete
  using (auth.uid() = user_id);

create policy "Users can view own documents"
  on documents for select
  using (
    business_id in (
      select id from businesses where user_id = auth.uid()
    )
  );

create policy "Users can insert own documents"
  on documents for insert
  with check (
    business_id in (
      select id from businesses where user_id = auth.uid()
    )
  );

create policy "Users can delete own documents"
  on documents for delete
  using (
    business_id in (
      select id from businesses where user_id = auth.uid()
    )
  );

-- Public read for widget config (business name, theme)
create policy "Public can read businesses for widget"
  on businesses for select
  using (true);
