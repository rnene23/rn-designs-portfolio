# Technical design — approved Step 3.9
22 December 2026 | v1.0 planning baseline

## Architecture
Full-stack Next.js App Router + React + TypeScript + Tailwind CSS + npm. Separate server-rendered presentation/content from interactive client islands and server-side integration code. Use shadcn/ui as appropriate for accessible primitives, Zod for runtime validation, React Hook Form for state, Lucide icons, CSS/Motion/GSAP per motion spec, Vitest and Playwright for verification. Add dependencies when needed; exact versions and compatibility verified when installed. No separate backend application required.

## Target tree
src/app/ (routes, layouts, server submission endpoint/action), src/components/ (shared primitives/sections), src/features/ (projects, enquiries, progression, theme), src/content/ (typed portfolio content and services), src/lib/ (server-only integrations and utilities), src/hooks/, src/types/, src/styles/, public/ (authorized optimized assets), supabase/ (migrations), tests/{unit,integration,e2e}, docs/, .github/workflows/, root AGENTS.md, CLAUDE.md, README.md, .env.example, .gitignore. Exact files may evolve.

## Route contract
/ ; /projects ; /projects/[slug] ; /services ; /about ; /contact ; /privacy ; not-found. Optional /services/[slug] is Should. Header Projects; footer Work links /projects. Start a Project is a reusable dialog on relevant pages. Request My Résumé opens correctly addressed mail draft and copy-email fallback, no public download or false sent message.

Server: content, metadata, project and service templates; client: theme, menu, carousel, compare, filtering, modal and form. Use client boundaries narrowly; avoid shipping secrets/server code to browser. Static/local typed content for portfolio, FAQ, profile, services; no MVP CMS. Define project slug, title, discipline/category, status (authorized/concept), summary, visual metadata/alt, context/role/challenge/process/solution/outcomes or learning, optional progression assets; unique slugs, approved public copy.

## Enquiry integration
Client validates and submits to server endpoint/action. Server validates and normalizes again, checks abuse controls, persists one intended submission, then attempts separate owner/customer notifications. Track notification status independently; if DB fails preserve form inputs; if mail fails preserve saved record and avoid forcing another submission. Prevent duplicate clicks and make retries idempotent through an approved unique submission identifier/constraint (final schema at Step 9). Avoid exposing internal errors or personal data in logs. Confirm discarding incomplete form, preselect service on context, restore focus.

Logical enquiries table (final migration later): id UUID generated; full_name, email, service_required, project_description required text; company_name, estimated_budget, expected_timeline, phone_number, attachment_path optional text; status default new; owner_email_status and customer_email_status default pending; created_at, updated_at timezone timestamps. Add stable idempotency key as needed. Enumerated allowed states, constraints, retention, timestamps and delivery retry mechanics finalized at Step 9. Optional private upload: approve types/sizes, validate server-side, private paths and only authorized access; remove orphaned files on failures as appropriate. Do not require upload for a valid enquiry. No public read/update/delete; no unnecessary anonymous direct DB access; RLS and least-privilege server credentials.

## Environment and Git
DEV localhost, mocked data first; local Supabase when WSL/Docker available, or approved isolated dev backend. STG Vercel protected preview + separate test database, develop branch. PROD main + separate production database. Confirm plan slots, access protection, and environment-specific email behavior before provision; test only with safe recipient/test data. Do not copy prod PII into DEV/STG. Branch feature/* from develop, test/review PR, merge to develop, stage/UAT; main requires owner approval. CI lint/typecheck/test/build; end-to-end smoke on preview. No force push or unreviewed deployment.

Proposed config names in .env.example (empty values only): NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, EMAIL_API_KEY, EMAIL_FROM, ENQUIRY_NOTIFICATION_EMAIL. Server secrets never NEXT_PUBLIC. Verify provider-specific names at implementation. .env.local and credentials ignored, never supplied to AI. Validate required config server-side; no production secret needed for initial mock build.

## Quality
Optimized imagery, appropriate responsive sizes, minimal JS, meaningful semantic headings, route metadata, sitemap and social previews; canonical public URLs and no accidental preview indexing. WCAG 2.2 AA target with manual and automated checks; Lighthouse 90+ target under agreed conditions. Not yet tested. See QA-RELEASE.

## Open decisions
Email provider, validation length/rate limits and budgets/timeline choices, file policy, spam controls, schema and migration, final contact/email/content, domain and analytics/retention/privacy review. WSL/Docker/Supabase CLI deferred Step 9, Vercel access deferred Step 12. No new repo or deployment created.
