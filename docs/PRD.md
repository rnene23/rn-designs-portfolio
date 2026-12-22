# RN Designs - Personal Portfolio Product Requirements Document

| Document control | Details |
|---|---|
| Version | 0.2 - Approved by product owner (22 December 2026) |
| Product owner / designer | Randy Nene |
| Product | Randy Nene's multidisciplinary personal design portfolio (RN Designs, working label) |
| Target release | v1.0 - MVP |
| Revision date | 22 December 2026 |
| Intended repository location | docs/PRD.md (when initialized in Step 4) |
| Design reference | Approved personal portfolio mockup, "Randy's dark-mode design portfolio.png" |

## 1. Change of scope and product overview

The product owner approved the transition from the RN Creative Studio agency website to a personal portfolio. The previously approved design system, development workflow, conversion requirements, and technical constraints remain in effect unless explicitly revised here. PRD v0.1 is the prior agency baseline; this revision is the new proposed personal portfolio baseline, not permission to deploy.

Randy Nene is a multidisciplinary UX/UI, product and graphic designer with seven years of UX/UI experience, who is expanding into frontend development through AI-assisted development and vibe coding. The portfolio will demonstrate visual craft, user-centered design, project reasoning, and the ability to translate designs into usable digital experiences. The site supports both employment opportunities and freelance or collaborative creative projects. Use factual first-person language, accurately distinguish existing professional experience from developing frontend skills, and avoid representing a fictional agency, team, or unverified client results.

Hero headline: **Designing digital experiences that work.** Supporting tagline: **Design with purpose, built for impact.** Brand tone: bold, premium, sophisticated, approachable. Personal portrait and prominent name are now in scope rather than the previously excluded founder profile.

Core expertise: UX/UI Design, Product Design, Graphic Design, Brand Identity, Web Design and Frontend Development. Proposed homepage grouping (to retain three service blocks in the approved mockup): UX/UI & Product Design; Graphic & Brand Design; Web & Frontend Development. Individual offerings can be expanded elsewhere. The final brand name/wordmark and actual portrait asset remain subject to asset confirmation.

## 2. Audiences and user needs

| Audience | Proposed priority | Needs (hypotheses, not completed primary research) |
|---|---|---|
| Recruiters and hiring managers | Primary | Quickly evaluate visual craft, product experience, process, skills, professional background, and request a resume or make contact. |
| Freelance prospects, including SMEs and startup founders | Primary | Assess relevant work and services and discuss a project. |
| Corporate/marketing teams and creative agencies | Secondary | Identify a multidisciplinary collaborator and evaluate delivery capabilities. |
| Design/development peers | Secondary | Understand the end-to-end design process and approach. |

Public visitors do not need an account. The owner receives enquiries, resume requests and project opportunities, and follows up directly. The website is intended for both Philippine and international audiences.

## 3. Objectives and conversion strategy

- Showcase high-quality authorized work and transparently labeled concepts, with responsive previews and detailed case studies.
- Communicate Randy's professional profile, distinct design disciplines, design process and developing frontend capability.
- Primary CTA: **Start a Project**, opening the reusable accessible enquiry modal from any page.
- Secondary CTA: **Request My Résumé**. Opens an email draft addressed to the approved professional address with a useful subject; no public resume download or automatic email sending. If no mail client is configured, provide an accessible copy-address fallback. No resume document should be published without explicit permission.
- Supporting CTA: View case study / Explore projects. The footer provides direct navigation and a theme switcher.

| Success measure | Definition |
|---|---|
| Project enquiry conversion | Successfully saved enquiries divided by visitors over a consistent reporting period. |
| Resume CTA engagement | Clicks or copy-address actions, not proof an email was delivered. |
| Case study engagement | Visitors who open a project detail; optional privacy-respecting engagement measurement. |
| Qualified opportunities | Relevant project, employment and collaboration enquiries assessed by Randy. |
| Response time | Time between receipt and initial owner response where measured. |

Establish a baseline after launch; no fabricated targets or outcomes. Analytics provider, consent and retention choices are deferred until launch planning.

## 4. Approved visual and content baseline

Use the approved personal-portfolio mockup as inspiration for the original website, not as a flattened screenshot or a pixel-perfect implementation contract. The designs in the earlier agency Figma file are reference work; the approved personal mockup supersedes their agency layout. It is a static concept and does not establish functional behavior by itself.

- Visual direction: refined Neo Brutalist, predominantly #0D0D0D black, #F5F5F5 off-white, #CAFF02 lime used sparingly. Dark/light themes with accessible semantic tokens, theme switcher, Space Grotesk headings and Inter body.
- A premium photographic/project-led visual treatment; generous whitespace and minimal decorative borders. Functional borders remain for focus, inputs, secondary CTAs and the two comparison dividers.
- Desktop 1440, tablet 768, mobile 390 design references; use fluid content layouts. Polishing spacing, responsive variants, motion and exact asset placement is deferred to development.
- Homepage sequence: header; personal portrait hero with name and role list; four featured work cards (mobile/web examples in mockup, replace with actual permitted portfolio selection); three creative service groups; featured case-study carousel; three-stage design progression; six-step process (Discover, Research, Plan, Design, Develop, Deliver); project/resume CTA; compact footer.
- Curate UX/UI and product design (e.g., mobile/web/admin), graphic/brand projects, web design and frontend work. Case studies should communicate real role, context, problem, requirements, process, solution, artifacts and verified outcomes/learning. Label concept projects clearly; don't publish former employer/client materials without permission. The mockup's project imagery and fictional travel/finance projects are illustrative, not actual credentials or outcomes.
- Previous agency research (Designblue Manila, Arc Design Lab and Halo Lab) remains general inspiration, not a design to reproduce. No new research claim is made.

## 5. Revised MVP scope

| Priority | Features |
|---|---|
| Must have | Personal homepage and bio/portrait; services/expertise overview; project gallery; case-study pages; personal About/experience page; Start a Project enquiry modal; Supabase persistence; notifications to owner and visitor; responsive layouts; privacy; accessibility and SEO; Request My Résumé CTA; design progression comparison; dark/light theme; featured case-study carousel. |
| Should have | Individual service detail pages; category filtering; optional attachments; FAQ on Contact page; immersive page/scroll/hover animations. |
| Could have | Authorized testimonials; CMS/admin; appointment booking; client portal. |
| Won't have for now | Blog/insights; public resume download; payments; account/login or advanced CRM. |

The newly added resume CTA, comparison, theme and carousel are proposed Must-have items because they are visible in the approved concept and central to the personal portfolio. The rest of the earlier MVP requirements are retained or reframed. The original service detail, filters, uploads, FAQ and immersive motion remain Should-have. The revised priorities are approved as the planning baseline; optional enhancements require separate approval.

## 6. Information architecture and journeys

The header mirrors the approved mockup: RN. logo links to Home; Projects, About, Contact; Start a Project CTA. Proposed footer links Home, Services, Work (alias label for Projects), About, Contact, Privacy, plus dark/light theme switcher. Include the privacy link even though it was not visible in the conceptual mockup. Make services discoverable from both homepage and footer. Final route slugs subject to technical design.

| Route | Purpose | Priority |
|---|---|---|
| / | Personal portfolio homepage | Must |
| /projects | All work; portfolio gallery | Must |
| /projects/[slug] | Reusable project case study template | Must |
| /services | Expertise and detailed overview | Must |
| /services/[slug] | Optional individual service template | Should |
| /about | Personal bio, experience, disciplines, verified achievements, working process | Must |
| /contact | Contact details, Start a Project, Request My Résumé, optional FAQ | Must |
| /privacy | Data handling and enquiry privacy | Must |
| Not-found | Accessible route recovery | Supporting requirement |

Key flows:
1. Recruiter: Home -> Projects -> relevant case study -> About -> Request My Résumé or Contact.
2. Client: Home/Services -> relevant work -> Start a Project modal -> validate -> save -> success confirmation -> owner receives notification and follows up.
3. Portfolio exploration: featured carousel and gallery -> individual case study -> project progression -> return to gallery or enquire.
4. Theme: choose light/dark, retain preference on future visits where supported; initial default and persistence method to be finalized.
5. Modal: preselect service from relevant service page, confirm before discarding incomplete inputs, return focus to trigger on close. Keep entered data on save failure.

## 7. Functional requirements and user stories

Stable existing ticket IDs retained for continuity. New IDs RN-015 through RN-018 address personal portfolio requirements. These revised requirements and acceptance criteria are approved as the planning baseline; no GitHub tickets have been created yet.

| ID | Priority | Requirement and acceptance criteria |
|---|---|---|
| RN-001 / FR-001 | Must | As a visitor, I want to understand Randy's expertise quickly. Hero shows name, portrait, role, tagline, bio, both CTAs and links to work. Homepage follows approved section order; no fictitious agency claims. |
| RN-002 / FR-002 | Must | As a prospective client or employer, I want to understand relevant skills. Six offerings are represented, with three homepage groups and full services overview; project CTA works. |
| RN-003 / FR-003 | Must | As a visitor, I want to browse relevant projects. Cards show authorized title, category, preview, status (concept if applicable) and accessible links; gallery works on mobile. |
| RN-004 / FR-004 | Must | As a recruiter or client, I want to see the rationale behind a project. Reusable case study includes context, role, challenge, process, design solution, visuals and verified outcome/learning; navigation and enquiry CTA work. |
| RN-005 / FR-005 | Must | As a recruiter, I want to assess Randy's experience. About page contains truthful personal profile, experience, disciplines, working process and verified credentials; contacts and resume request are discoverable. |
| RN-006 / FR-006 | Must | As a potential client, I want to enquire about a design or website so I can discuss my requirements with Randy. Reusable modal meets detailed requirements in 7.1. |
| RN-007 / FR-007 | Must | As the owner, I want valid enquiries saved in Supabase. Valid submission creates one intended record; server validates input; public read/update/delete denied; verification available using test data. |
| RN-008 / FR-008 | Must | As the owner and visitor, we want appropriate confirmation emails. Save first, then attempt separate owner notification and visitor confirmation; record delivery status/failure separately; do not lose saved enquiry or force duplicate submission. |
| RN-009 / FR-009 | Must | As a visitor, I want to understand how my data is handled. Privacy page is discoverable and reflects actual collection, storage, use, contact, retention and upload practices; review before launch. |
| RN-010 / FR-010 | Should | Individual service details explain purpose, deliverables, relevant work and service-preselected project CTA. Direct route works. |
| RN-011 / FR-011 | Should | Filter projects by clear categories, reset filters, show appropriate results and useful empty state. |
| RN-012 / FR-012 | Should | Optional supporting file uploads enforce approved size/type, private access, error and remove/retry behavior; form works without attachment. |
| RN-013 / FR-013 | Should | FAQ on Contact page with approved answers; keyboard-accessible accordion with visible focus and notification of expanded state. |
| RN-014 / FR-014 | Should | Immersive yet purposeful motion and visual feedback: hero reveal, scroll entrances, hover, page transitions. CSS/Motion/GSAP only as needed; honor reduced motion, ensure essential content always accessible, avoid scroll locking or blocking. |
| RN-015 / FR-015 | Must | As a recruiter, I want to request a resume. CTA opens a correctly addressed mail draft (approved address only); fallback lets visitor copy address; no public resume file or claim request was sent. |
| RN-016 / FR-016 | Must | As a visitor, I want to inspect design progression. Three meaningful stages (information architecture, low-fidelity wireframe, high-fidelity design) use a unified comparison viewport with two independently controllable dividers. Pointer, touch and keyboard support; prevent handles crossing; accessible labels; responsive fallback for narrow screens, full-stage viewing/reset; no dependence on animation to understand content. Real authorized stage artifacts required for final case study. |
| RN-017 / FR-017 | Must | As a visitor, I want to choose theme. Both themes render legibly across routes, elements and form feedback; switch is keyboard accessible with an understandable state and retains preference where available. |
| RN-018 / FR-018 | Must | As a visitor, I want to explore featured case studies. Previous/next controls update current preview and accessible link, operate with touch/keyboard, preserve focus; no uncontrolled autoplay required; graceful first/last behavior decided during implementation. |

### 7.1 Project enquiry form - approved fields

| Field | Required |
|---|---|
| Full name | Yes |
| Email address | Yes |
| Service required | Yes |
| Project description | Yes |
| Company name | No |
| Estimated budget | No |
| Expected timeline | No |
| Phone number | No |
| Attachment | No; Should-have capability |

Detailed acceptance: reusable modal opens from all Start a Project CTAs; selected service prefilled when relevant; mandatory items labeled and validated client/server; invalid input receives accessible inline feedback; loading prevents accidental repeated submissions; successfully persisted enquiry shows confirmation, clears inputs appropriately, and triggers emails to both parties; failure preserves input and permits retry; notification failure never discards persisted record or asks visitor to resubmit; confirm before discarding incomplete entry; keyboard focus management and mobile scrolling supported. Optional attachment, if shipped, must enforce controlled storage, approved sizes/types and removal/retry. Proposed data contract: nine fields plus unique ID, timestamps and notification state; finalize in Step 9. No actual credentials or personal enquiries in code/repository/AI prompts.

### 7.2 Sample acceptance scenarios

| Given | When | Then |
|---|---|---|
| Empty form or invalid email | Submit attempted | Relevant error(s); no stored record. |
| Valid data, optional fields omitted | Submit | One intended record and success state. |
| Submission pending | Repeat submit | Accidental duplicates prevented. |
| DB unavailable | Submit | Error with inputs preserved for retry. |
| Save succeeds, one email fails | Finish | Enquiry remains saved, email failure tracked separately. |
| Incomplete enquiry | Close/escape | Confirm discard or keep editing; focus restores after closure. |
| Visitor requests resume | CTA selected | Email draft or copy-address fallback; no public file or false sent claim. |
| Comparison handle focused | Arrow keys/drag | Corresponding divider moves within bounds; stages remain meaningfully accessible. |
| Visitor changes theme | Navigate/reopen | Preference applied where supported, contrast and controls remain legible. |
| Visitor chooses next featured work | Carousel control | Visible item and link update, keyboard navigation works. |
| Unauthorized visitor | Requests enquiry storage | Read/update/delete denied. |

## 8. Non-functional and release requirements

| ID | Requirement | Verification |
|---|---|---|
| NFR-001 | Responsive desktop/tablet/mobile | Test 320/390/768/1024/1440 px and intermediate widths; no essential clipping or horizontal overflow. |
| NFR-002 | Target WCAG 2.2 AA | Manual keyboard, focus, semantic structure, contrast, labeling, screen-reader feedback, accessible modal and comparison; automation supplements, not certifies; reduced motion. |
| NFR-003 | Lighthouse performance target of 90+ | Record agreed device/network/build conditions and score; optimize images/fonts/animations; target not guarantee. |
| NFR-004 | SEO | Unique metadata, meaningful headings, indexable pages, canonical URLs, sitemap; social sharing previews and appropriate personal metadata when approved. |
| NFR-005 | Security | Least privilege, database RLS/access policies, server validation, spam/rate limits, controlled upload, protected secrets; verify denied access. |
| NFR-006 | Maintainability | Reusable React components, design tokens, clear architecture and documented tests. |
| NFR-007 | Reliability | DB/API failure recovery, notifications decoupled, preserved form input, graceful asset/route fallbacks. |
| NFR-008 | Environment isolation | DEV/STG/PROD distinct config and data; test data only in non-production. |
| NFR-009 | Testability | Repeatable lint/type/build, selected unit/integration/browser tests, documented human review and release evidence. |

Release gate: Must-have criteria pass, no critical defects or security blockers; document/approve any deferrals. No unverified claim of compliance or passing tests.

## 9. Technical plan and development backlog

Retain Next.js App Router, React, TypeScript, Tailwind CSS and npm; Supabase for enquiry storage; server-side submission; email provider TBD; CSS/Motion/GSAP as needed; Git/GitHub, GitHub Actions, Vercel, Vitest/Playwright as appropriate. Claude Code and Codex can share repo instructions and Git history. No dependency installs or network deployments are authorized by this planning revision.

| Epic | Scope / dependency |
|---|---|
| EP-01 Foundation | Repo initialization, README, docs, agent instructions, dependencies, environments. |
| EP-02 Design system | Semantic tokens, typographic scale, button/form/dialog, theme and accessibility (RN-017). |
| EP-03 Personal website | Homepage and About, header/footer, contact, resume CTA (RN-001, 005, 015). |
| EP-04 Work and expertise | Services, gallery and reusable case study, carousel and progression (RN-002, 003, 004, 016, 018), filtering/details as Should. |
| EP-05 Enquiries | Modal, server contract, Supabase, emails, privacy, optional attachment (RN-006-009, 012). |
| EP-06 QA and optimization | Continuous tests; responsive, accessibility, SEO, performance, security and motion (RN-013/014 where included). |
| EP-07 Release | CI, preview/staging, approval, production, smoke tests, rollback. |
| EP-08 Enhancements | Optional scope after MVP, separate approval. |

Dependencies: foundation -> design system -> homepage/services/work and enquiry UI; server API contract permits independent backend work; data and email integration -> end-to-end QA -> staging -> release. Use feature branches, reviews, verification and acceptance criteria per ticket; lifecycle Backlog -> To Do -> In Progress -> In Review -> Testing -> Done. No actual issues/repository created yet.

### 9.1 Environment strategy (unchanged)

| Environment | Website | Database | Branch |
|---|---|---|---|
| DEV | Next.js localhost | Planned local Supabase with WSL/Docker | Feature branches |
| STG | Vercel preview | Separate cloud test project | develop |
| PROD | Vercel production | Separate cloud production project | main |

Local Supabase setup (WSL/Docker and Supabase CLI) deferred to Step 9. Vercel account access verification deferred to Step 12. Check project slot limits and resolve or approve alternative architecture before corresponding stage. Do not reuse production data in dev/staging. No new production work authorized.

## 10. Open decisions and development-stage polish

- Confirm RN Designs / Randy Nene naming and supply existing logo, approved portrait, final contact email, social links and authorized portfolio assets. Use appropriate alt text and provenance. Do not use illustrative mock projects as real client work.
- Dual primary audiences, three-group service organization, proposed navigation routes, new Must-have priorities and resume requests by email are approved; exact public email address remains pending.
- Step 3.8: specify interactions, carousel, slider stages and reduced-motion behavior; Step 3.9: technical design; Step 3.10: handoff. Refine visual spacing, typography, image crops, responsiveness and light theme during development per owner direction. The static high-fidelity mockup is approved; no new editable personal Figma screens have yet been created.
- Step 9: determine validation rules, limits, budget/timeline choices, service cardinality, RLS, email provider, delivery tracking, upload and spam handling.
- Before launch: approve truthful content, privacy wording, retention, actual owner response process, accessibility evidence and analytics choices. Verify availability/resume/contact details at launch instead of hardcoding assumptions.

## 11. Sign-off and revision history

- v0.1: RN Creative Studio agency PRD approved 22 December 2026.
- v0.2: Personal portfolio scope and latest visual mockup approved by Randy Nene; revised requirements, audience prioritization, grouped expertise, route proposals and feature priorities approved by Randy Nene on 22 December 2026. Remaining agreed development setup/backlog constraints retained.
- v0.2 editorial (22 December 2026): CTA labels standardized by the product owner to **Start a Project** and **Request My Résumé**; no scope change.
- v0.2 public-repository edit (22 December 2026): internal troubleshooting remarks removed from §9 and §9.1 for public publication; setup requirements and deferred dependencies unchanged; no scope change.

Continue from Step 3.8 (Prototyping and Motion), then Step 3.9 and Step 3.10. Repository initialization is Step 4. Approval is not authorization for production deployment or production data changes.
