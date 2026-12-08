# App architecture

Demo site for a fictional landscaping company, built with Vue 3, Vite 5 and Tailwind CSS 3. One page, no router, no backend. [README.md](../../README.md) covers the pitch, licence credit and commands.

## Entry points

- `index.html`: Vite entry, mounts `#app`.
- `src/main.js`: imports Font Awesome CSS and `src/assets/tailwind.css`, then mounts `src/App.vue`.
- `src/App.vue`: skip link, then Topbar, Navbar, a `<main>` with the sections in page order (Hero, Feature, About, Service, FeatureHighlights, Projects, Team, Testimonial, FreeQuote), then Footer and Copyrights.

## Layout

- `src/sections/`: one component per page section. Navbar links scroll to section ids.
- `src/components/`: reusable pieces: `Carousel.vue` (own implementation, props include `slides` and `autoplay`; autoplay timer is cleared and restarted on change), `CardCarousel.vue`, `SectionHeading.vue`, `Copyrights.vue`.
- `src/data/`: all copy and content as plain JS exports (`metaData.js`, `contentData.js`, `servicesData.js`, `projectData.js`, `teamData.js`, `testimonialData.js`). Components read from these, so text changes need no component edits.
- `src/utils/validation.js`: `isEmail` and `isPhone` helpers for the quote form.
- `src/assets/img/`: images. `@` aliases `src/` (see `vite.config.js`).

## Motion, reveal and mobile bar

- `src/directives/reveal.js`: `v-reveal` (optional value = delay in ms) fades an element up once when it scrolls into view. The hidden class is added from JS only; with reduced motion or no IntersectionObserver nothing is hidden. Registered in `src/main.js`.
- `src/directives/countUp.js`: `v-count-up="stat.value"` counts the About stats up; the element always ends on the exact data string and keeps it with reduced motion.
- `src/directives/canAnimate.js`: shared motion gate (IntersectionObserver present and no reduced motion) for both directives. Count-up markup: an `sr-only` span holds the final value and the animated span is `aria-hidden`.
- `src/components/StarRating.vue`: decorative `aria-hidden` star row filled in proportion to a score (`about.stats` rating) via a clipped overlay; used in the hero trust row and the reviews badge.
- `src/components/MobileCtaBar.vue`: fixed bottom Call / Free quote bar below `md`; hides while `#quote` is on screen. `Copyrights.vue` pads its bottom on mobile to clear it. On mobile the bar's height, the back-to-top button (in `Copyrights.vue`, `fixed bottom-20 right-5`, `h-12`) and the copyright block's bottom padding (`8rem` plus the safe-area inset) depend on each other: the padding must clear both the bar and the button, so change them together.
- Other shared pieces: `AccentText.vue` (italic accent phrase), `WaveDivider.vue` (section edge), `CtaStrip.vue` (CTA after Projects and Reviews).

## Data fields added

In `contentData.js`: `accent` (substring of `title` to highlight; hero, about, services, banner, projects, team, reviews, quote), `about.stats[].key` plus `getStat(key)` (hero proof cards and reviews badge reuse the stats), `hero.phoneLabel`, `banner.phoneLabel`, `projectsCta`, `reviewsCta`, `quoteForm.contact`, `mobileBar`.

## Styling

Tailwind config is `tailwind.config.js` with palettes `forest` (primary), `sand` (neutrals) and a terracotta accent, `gold` (stars only), plus fonts. Fraunces italic is loaded for accent phrases. Prettier config is `.prettierrc.json`, ESLint is `.eslintrc.cjs`.

## Gotchas

- The footer credit link to the template author must stay (licence requirement); it is configured in `src/data/metaData.js` under `credits`.
- The quote and newsletter forms only validate; nothing is sent.
- The site is `noindex` and all contact details are fictional placeholders.
- The services carousel only appears on phone-sized screens (commit e396980).
