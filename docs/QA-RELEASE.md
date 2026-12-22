# QA and release gate

Record pass/fail/not run and evidence (environment/build, test method, actual result, defects). No checks have been run for this not-yet-initialized project.

| Scope | Acceptance checks |
|---|---|
| Pages/content | Home hierarchy correct; project/service/about/contact/privacy routes and direct case-study links work; correct 404 recovery; all copy and assets approved |
| Resume | Correct approved email draft, copy fallback, no public résumé or false delivery claim |
| Theme/navigation | Both modes readable; persists on navigation/reopen; mobile menu usable; focus visible; footer links correct |
| Carousel | Prev/next update content and link, touch/keyboard, focus preserved, predictable ends |
| Progression | Two independent dividers, no crossing, pointer/touch/keyboard, reset and full-stage fallback; reduced motion |
| Enquiry | Empty/invalid rejected; only required fields needed; preselection, loading/duplicate prevention, discard confirmation, focus restore, successful submission clears form |
| Backend | One intended record, server validation, DB failure preserves inputs, independent notification failure leaves record intact, safe retry; unauthorized access denied |
| Upload (if shipped) | Private access, approved type/size, removal/retry, rejects invalid files, optional |
| Accessibility | Manual keyboard, headings, labels, screen-reader feedback, contrast, reduced motion, dialog focus, responsive zoom; automation supplements |
| Responsive | 320/390/768/1024/1440 and between; no essential clipping/overflow; touch interactions |
| SEO/performance | Metadata, sitemap, canonical, social previews; image/font optimization; Lighthouse target 90+ on agreed test profile, report actual |
| Security | No secrets committed, RLS, abuse limits, no public enquiries, sensitive logs minimized, previews protected, distinct data |
| Build/CI | lint, typecheck, unit/integration tests as relevant, production build, browser smoke (Chrome/Edge/Firefox/Safari or document limitations) |

Release: Must criteria pass; no critical defects/security blockers; document Should omissions and obtain Randy's sign-off; final content and actual privacy/retention reviewed, production credentials configured separately. Run staging smoke with test data; approve release before main/production. Post-release verify navigation, theme, safe live submission/notification, and monitoring. Record release commit, known issues, rollback method; roll back app deployment if needed, never blindly reverse database migrations/data.
