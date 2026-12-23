<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# RN Designs — shared coding agent instructions

Shared by Claude Code and Codex. Keep all common requirements and decisions in `docs/` so either assistant can continue from Git history, not private chat. The Next.js blocks above are managed by `next dev`; do not edit between their markers.

## Authority and required reading
- Randy Nene is product owner and final approver.
- Read before implementing: `README.md`, `docs/PRD.md`, `docs/TECHNICAL-DESIGN.md`, `docs/DESIGN-SYSTEM.md`, `docs/MOTION-SPEC.md`, `docs/BACKLOG.md`, `docs/QA-RELEASE.md`, `docs/DESIGN-REFERENCE.md`, `docs/HANDOFF-CHECKLIST.md`.
- PRD v0.2 controls scope; approved technical and motion specs supplement it. Ask about conflicts; never silently expand scope.
- The mockup (`docs/design-reference/`, git-ignored, local only) is a conceptual reference. Never recreate it as an image-only page.

## Project stack (verify against installed versions before use)
- Next.js 16.5 App Router, React 19.3, TypeScript (strict), npm. Read `node_modules/next/dist/docs/` before using any Next.js API.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`: uncached dynamic data (cookies, headers, fetches) needs `<Suspense>` boundaries.
- Tailwind CSS 4 through the `@tailwindcss/turbopack` loader in `next.config.ts` (no PostCSS config). Tokens live in CSS variables mapped via `@theme`.
- Import alias `@/*` → `src/*`. Target structure: see `docs/TECHNICAL-DESIGN.md`.
- Scripts: `npm run dev`, `npm run build`, `npm run lint`.

## Before changes
- Inspect repository/Git status and the relevant files. Git is not yet initialized; the owner will initialize it manually at Step 4.6 — agents must not run `git init` or create commits/remotes before then. Once it is, branch `feature/*` from `develop`.
- Identify the ticket (RN-xxx / EP-xx) and its acceptance criteria; state the plan and dependencies.
- Preserve unrelated work.

## Implementation
- Work in small increments; implement only the approved task.
- Reuse components and tokens, keep client boundaries narrow, use TypeScript and accessible semantic markup.
- Do not add unnecessary or unapproved dependencies.
- Use original permitted assets and accurate personal copy; clearly label concept projects.

## After changes
- Run relevant checks and inspect the output; report commands and results, actual changed files, known issues and next action.
- If a check could not be run, say so; never claim tests passed.
- Update the backlog only based on evidence.

## Approval gates (ask the owner first)
Merge to `develop` or `main`, deployment, remote creation, destructive operations, forced push/reset/deletes, account/provider purchases, credential access, schema changes, scope changes, dependency installs.

## Security and data
- Never write secrets or PII into logs, docs or the repository; never supply `.env.local` or credentials to an AI assistant.
- Never use production data in tests. Follow least privilege and server-side validation.
- The repository is **public**: everything committed must be suitable for public view. Do not commit the mockup, portraits, résumé files, private asset links or unapproved former-employer/client material; keep private reference assets outside version control.
- UI labels: use **Start a Project** and **Request My Résumé** exactly.
- The create-next-app starter page and starter assets are intentionally retained until frontend development; do not remove them outside an approved EP-02/EP-03 task. (Geist fonts were replaced by Space Grotesk and Inter in approved EP-02 Step 5.4.)
- Do not touch the existing `rn-designs` repository unless explicitly approved.
