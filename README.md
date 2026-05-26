# Navi

AI website chat widget SaaS. Businesses embed Navi on their site; it learns from their website content and answers visitor questions.

## Stack

- **Frontend:** Next.js (App Router), TailwindCSS, shadcn-style UI
- **Backend:** Next.js API routes
- **Database:** Supabase (PostgreSQL + pgvector)
- **AI:** Claude (chat), OpenAI (embeddings)
- **Crawling:** Firecrawl

## Setup

### 1. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server only) |
| `ANTHROPIC_API_KEY` | Claude API key |
| `OPENAI_API_KEY` | OpenAI embeddings key |
| `FIRECRAWL_API_KEY` | Firecrawl API key |
| `NEXT_PUBLIC_APP_URL` | App URL (e.g. `http://localhost:3000`) |

### 2. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL in `supabase/migrations/001_schema.sql` in the SQL Editor
3. Enable Email auth (Magic Link) under Authentication → Providers
4. Add redirect URL: `http://localhost:3000/auth/callback`

### 3. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Usage flow

1. **Sign up** — Email magic link at `/login`
2. **Add website** — Dashboard → Add Website (name + URL)
3. **Crawl** — System crawls via Firecrawl, chunks content, creates embeddings
4. **Embed** — Copy script from dashboard:

```html
<script src="http://localhost:3000/navi-widget.js" data-business-id="YOUR-UUID"></script>
```

5. **Chat** — Visitors use the widget; answers come from your site content only

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/chat` | POST | `{ business_id, message }` → AI response |
| `/api/widget-config` | GET | `?business_id=` → name, theme, greeting |
| `/api/businesses` | GET/POST | List/create businesses (auth required) |
| `/api/crawl` | POST | `{ business_id }` → crawl & index site |

## Project structure

```
src/
  app/           # Pages & API routes
  components/ui/ # UI components
  lib/           # Supabase, crawl, embeddings, chat
public/
  navi-widget.js # Embeddable chat widget
supabase/
  migrations/    # Database schema
```
