# Design system — implementation baseline

Approved: refined Neo Brutalist, clean premium editorial design, bold typography, immersive but considered motion. Dark and light themes. Space Grotesk headings, Inter body. Base references: dark #0D0D0D, light #F5F5F5, lime #CAFF02. Lime is primarily accent; choose contrast-tested text colors and semantic tokens for both themes. Do not use lime body text on white without contrast verification.

## Token model
Implement CSS variables for background, surface, text, muted text, accent, accent foreground, border, focus, error, success and disabled. Map Tailwind utilities to these tokens. Establish typography, spacing, radius, shadows, layout gutters and motion tokens; precise numeric values are development-stage recommendations, not separately approved visual requirements. Start with a 4px spacing base and fluid type; review against mockup. Keep borders functional: field, focus, controls, comparison handles. Avoid gratuitous gradients, glass, card outlines or glow.

## Component inventory
- Primitives: Button, Link, Input, Select, Textarea, Label, Checkbox, Icon, Badge, ThemeSwitch, Dialog, Accordion, visually hidden text.
- Shared: Header, MobileNav, Footer, SectionHeading, FormField, ProjectCard, ServiceCard, ProcessCard.
- Features: Hero, FeaturedProjects, ServicesOverview, FeaturedCaseStudyCarousel, DesignProgression, ProcessSection, FinalCTA, EnquiryModal, ResumeCTA, ProjectFilter, CaseStudyTemplate.
- Each interactive component supports normal, hover where appropriate, keyboard focus, active, disabled/loading/error/success where meaningful; screen-reader name, semantic markup and reduced motion.
- Ensure dialog traps focus while open, returns focus to trigger, is scrollable on mobile and confirms discarding incomplete values. Use accessible shadcn/ui foundations where helpful, custom style applied.

## Responsive requirements
Reference widths 1440, 768 and 390; test 320, 390, 768, 1024, 1440 and intermediate widths. On narrow screens stack the hero, project cards and process sections; no forced desktop widths. Carousel and comparison remain operable; provide full-stage fallback. Preserve reading order, focus visibility, legible contrast and touch targets. Respect theme preference and allow user switch.

## Content
Approved hero: “Designing digital experiences that work.” Supporting: “Design with purpose, built for impact.” Use first-person voice. Roles include UX/UI, Product, Graphic Design and developing frontend capabilities; no fabricated agency/team claims. CTA Start a Project plus Request My Résumé. Logo home link; footer Work points to /projects. No public resume download.
