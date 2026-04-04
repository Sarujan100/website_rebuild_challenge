create table if not exists articles (
  id bigint generated always as identity primary key,
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  published_at date not null default now()
);

create table if not exists publications (
  id bigint generated always as identity primary key,
  title text not null,
  event_name text not null,
  year int not null,
  summary text not null
);

create table if not exists leads (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  message text not null,
  inquiry_type text not null default 'general',
  created_at timestamptz not null default now()
);

create index if not exists idx_articles_slug on articles(slug);
create index if not exists idx_articles_published_at on articles(published_at desc);
create index if not exists idx_publications_year on publications(year desc);
create index if not exists idx_leads_created_at on leads(created_at desc);
