# Motion and interaction specification — approved Step 3.8

Use CSS for simple states/theme, Motion for component transitions and GSAP for coordinated timelines and scroll effects. Do not install both just to animate a simple state. React pointer handling for the comparison. Motion enhances content; content cannot depend on effects.

## Timing tokens
100ms instant feedback, 150ms fast, 300ms regular, 500ms medium, 800ms slow, 1200ms cinematic. Adapt duration/easing after testing; these are initial motion tokens.

| Feature | Behavior | Implementation recommendation |
|---|---|---|
| Header/menu | Subtle hover/focus; responsive menu reveal | CSS/Motion |
| Hero | Staggered copy and portrait entrance, subtle pointer parallax and RANDY background scroll | GSAP |
| Projects | Scroll entrance, restrained image hover scale | CSS/GSAP |
| Services | Reveal with natural stagger; visible without motion | CSS/GSAP |
| Carousel | Previous/next, horizontal transition; touch, keyboard, no forced autoplay | Motion |
| Design progression | Three aligned stages, two independently draggable dividers | React pointer events |
| Process | Sequential six-card reveal on scroll | GSAP |
| CTA | Subtle magnetic pointer treatment on suitable devices only | GSAP |
| Enquiry modal | Open/close transition, focus independent of animation | Motion |
| Theme | Brief semantic color transition | CSS |
| Route changes | Optional lightweight transition preserving navigation and focus | Motion |

## Comparison behavior (RN-016, Must)
Stage 1 IA, stage 2 low fidelity, stage 3 high fidelity. Shared viewport; images registered and clipped, not resized independently as handles move. Start near one-third/two-thirds. Prevent crossing and maintain usable minimum stage region. Use two labeled controls, pointer capture with cancellation cleanup, touch and arrow-key controls, reset, and full-stage viewing. Avoid intercepting normal vertical page scrolling unnecessarily. Provide alternative stacked/tabbed stage view on narrow screens and descriptive stage labels. Images must show same authorized project and be meaningful with or without motion.

## Accessibility/performance
Prefer transform/opacity; avoid scroll hijacking, excessive pointer tracking, blocking entrances, inaccessible hidden content, unmanaged autoplay or focus movement from animation. Honor prefers-reduced-motion: eliminate parallax, magnetic effects and lengthy transitions; show all content immediately. Hover has touch/keyboard equivalent where functional. Clean up animation contexts on unmount. Test with actual imagery, reduced motion and mobile devices.
