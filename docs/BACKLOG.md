# Development backlog — handoff
Status: all implementation tasks not started. IDs RN-001 through RN-018 retain PRD meanings; work packages below are implementation epics, not new approved stories. Must before release; Should as capacity permits; Could and Won't excluded absent new approval.

| Order | Epic / work | Dependencies | Definition of done |
|---|---|---|---|
| 1 | EP-01 — initialize new repo, scaffold, README, docs, agent rules, ignore/env templates, feature/develop/main workflow | Owner confirms location | Local scaffold runs, lint/type/build scripts pass, Git status clean after reviewed commit, no secrets |
| 2 | EP-02 — tokens, typography, shared primitives, navigation/footer, dark/light RN-017 | 1 | Responsive keyboard-accessible components, themes and preference persistence verified |
| 3 | EP-03 — homepage RN-001, About RN-005, Contact, resume CTA RN-015 | 2 and approved content | Mockup hierarchy, truthful copy, navigable routes, email/fallback functional |
| 4 | EP-04 — services RN-002, gallery RN-003, case study RN-004 | 2 and content | Typed reusable templates and authorized/labelled concept projects, working direct links |
| 5 | EP-04 — carousel RN-018, comparison RN-016 | 4 and matching stage assets | Controls, keyboard/touch, focus, responsive full-stage fallback, boundaries/reset pass |
| 6 | EP-05 — reusable enquiry dialog RN-006 | 2 and server contract | Required/optional fields, prefill, errors, discard, focus, pending/success/failure states tested with mocks |
| 7 | EP-05 — persistence RN-007, emails RN-008, privacy RN-009 | 6, approved backend config | One intended record, RLS verified, both notifications attempted independently, failure/retry documented; policy reflects actual practice |
| 8 | Should — RN-010 details, RN-011 filtering, RN-012 attachments, RN-013 FAQ, RN-014 immersive motion | Relevant Must feature; uploads after privacy/storage controls | Respective PRD acceptance criteria; no accessibility/performance regression |
| 9 | EP-06 — QA, accessibility, responsiveness, SEO, performance, security | 2 onward continuously; end-to-end after 7 | QA checklist and evidence, issues fixed or approved deferrals |
| 10 | EP-07 — staging, CI, UAT, production, smoke and rollback | 9, account access, explicit release approval | Environment isolation, staging signed off, production release authorized |
| Later | EP-08 optional testimonials/CMS/booking/client portal | Separate scope approval | Not part of MVP |

Workflow: Backlog -> To Do -> In Progress -> In Review -> Testing -> Done. One small feature/change per branch; document assumptions, files, acceptance evidence and remaining issues. Do not mark Done based on code generation alone. PRD section 7 plus QA-RELEASE form the acceptance checklist. No tickets remotely created.
