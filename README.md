# Navi

Navi helps a shopper narrow down products and services on a merchant's own site. This branch implements a pilot with an embeddable assistant, an owner workspace and a homepage sample catalog in the same widget.

## Local review

Use Node 24 and npm. A clean checkout runs without credentials.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 and choose **Try Navi**. Compare the two Ridge jackets, pick a size and add one to the sample bag. The catalog answers locally without a model or sign-in. The homepage, dashboard preview and installable widget share the same Shadow DOM script. Without Supabase, /login explains the limitation and /dashboard opens an in-memory workspace. Reload to reset. Prices are proposals, with no checkout or billing.

[Desktop](docs/review/landing-1440.jpg) · [Chromebook](docs/review/landing-1280.jpg) · [Tablet](docs/review/landing-768.jpg) · [Phone](docs/review/landing-390.jpg) · [Small phone](docs/review/landing-320.jpg) · [Agent editor](docs/review/dashboard.png) · [Sample widget](docs/review/widget.png)

## Connected setup

1. Create a staging Supabase project with pgvector support. For a fresh database apply `supabase/migrations/001_schema.sql` then `002_pilot.sql` before enabling any access. For an existing 001 installation back up and rehearse 002 only. Never rerun 001 over 002. Read [compatibility and operations](docs/PILOT.md) first.
2. Enable email/password auth and email confirmation. Allow the exact app URL with the path `/auth/callback` in Supabase Auth. The callback has a fixed dashboard destination.
3. Copy `env.example` to `.env.local` and supply the values below. Rebuild after changing public variables. Keep service credentials in the server environment only.
4. Create a test account and business on a domain you control. Save a product with a direct HTTPS URL and accurate description in Knowledge. Review all text, destinations and images. Approval sends content for embedding. Only recently approved content can be selected for visitors.
5. With explicit authorization for provider costs, use **Test saved knowledge** in Agent. Appearance mode is scripted. Verify control of the business domain separately before enabling installation or import.
6. Copy the embed from Installation into the authorized host. See /docs for the snippet and CSP considerations. The public script is /navi-widget.js. The business UUID is a public identifier.

| Setting | Purpose |
| --- | --- |
| NEXT_PUBLIC_APP_URL | Exact HTTPS app origin, including the scheme. Local development can use http://localhost:3000 for auth. Use HTTPS for embeds. |
| NEXT_PUBLIC_SUPABASE_URL | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Public Supabase client key |
| SUPABASE_SERVICE_ROLE_KEY | Server-only database key |
| NAVI_WIDGET_SECRET | Independent random secret with at least 32 bytes of entropy for short-lived widget tokens |
| OPENAI_API_KEY | Server-only key for embeddings and selection |
| OPENAI_CHAT_MODEL | Optional model with strict JSON schema support. Defaults to gpt-4o-mini. Embeddings use text-embedding-3-small with 1536 dimensions. |

OpenAI is the sole AI provider. The provider boundary is in src/lib/embeddings.ts and src/lib/chat.ts. This pilot has no Firecrawl, Anthropic, payment or PDF dependency.

## Checks

Run against a clean environment without live credentials. Tests mock downstream services and use disposable PGlite Postgres with pgvector.

```sh
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npm start -- --port 3011
```

In another shell with Playwright Chromium installed run `npm run test:browser`. For a system browser use `CHROMIUM_PATH=/usr/bin/chromium npm run test:browser`. TEST_ORIGIN overrides the default http://localhost:3011. The tests expect a credential-free server. Set NEXT_PUBLIC_APP_URL to the same canonical HTTPS origin during the build and test to check an embed that points to a different host.

## Design and provenance

Figtree variable Latin is served from public/figtree.woff2 under the SIL Open Font License in src/app/fonts. The symbol is an original cut navigation arrow. The Ridge business, catalog and prices are fictional. The outdoor campaign and product images were generated for this demo and encoded as WebP. Confirm artwork and naming rights before commercial use. The silent 15-second launch film combines rendered store scenes, rain and captures of the actual sample widget. Both H.264 variants are 24 fps with a matching WebP poster. Reduced motion skips video loading. Lucide supplies controls. No third-party store or endorsement is represented.

The official Leonxlnx/taste-skill checkout at bada7b7 provided the software showcase and dashboard inspector directions. The local skill link and review scratch files are excluded from version control. [Review notes](docs/PILOT.md) describe the actual checks and limits.
