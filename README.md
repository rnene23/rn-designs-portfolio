# RN Designs — Personal Portfolio

Randy Nene's multidisciplinary personal design portfolio (UX/UI, product, graphic design and developing frontend work). Product owner and final approver: Randy Nene.

**Status:** Step 4 / EP-01 foundation. The Next.js scaffold and approved documentation are in place; no features are implemented and no checks are claimed. The create-next-app starter page and starter assets are intentionally retained until frontend development (Geist fonts were replaced by the approved Space Grotesk and Inter at EP-02 Step 5.4). This repository is intended to be public: commit nothing confidential, and keep private reference assets outside version control.

## Tech stack

Next.js 16.5 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · npm. Planned as needed: Supabase (enquiry storage), Zod, React Hook Form, shadcn/ui, Lucide, Motion/GSAP, Vitest, Playwright, GitHub Actions, Vercel. See `docs/TECHNICAL-DESIGN.md`.

## Getting started

```bash
npm install      # only when approved
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Environment: copy `.env.example` to `.env.local` and fill in values locally. Never commit `.env.local` or share it with AI assistants. Only `NEXT_PUBLIC_*` variables reach the browser. The initial mock build needs no secrets.

## Documentation (reading order)

1. `docs/PRD.md` — approved scope, stories, acceptance criteria
2. `docs/DESIGN-SYSTEM.md` — visual and component requirements
3. `docs/MOTION-SPEC.md` — approved interactions
4. `docs/TECHNICAL-DESIGN.md` — architecture and security
5. `docs/BACKLOG.md` — build order, dependencies, acceptance gates
6. `docs/QA-RELEASE.md` — test and sign-off
7. `docs/DESIGN-REFERENCE.md` — mockup notes and asset manifest
8. `AGENTS.md` / `CLAUDE.md` — shared coding-agent rules
9. `docs/HANDOFF-CHECKLIST.md` — decisions and next step

The approved mockup is kept locally at `docs/design-reference/` and is git-ignored; ask the owner for a copy. It is a conceptual reference, never the page itself.

## Authority

PRD v0.2 controls scope. Approved technical and motion specs supplement it. Where conflict or ambiguity remains, ask the product owner before changing requirements.

## Workflow (once the owner initializes Git at Step 4.6)

`feature/*` → pull request → `develop` (staging / Vercel preview) → `main` (production, owner approval required). Ticket lifecycle: Backlog → To Do → In Progress → In Review → Testing → Done. No force push or unreviewed deployment.
