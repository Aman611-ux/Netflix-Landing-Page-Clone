# VELVET — Cinematic Streaming Landing Page

A premium, original, Netflix-inspired streaming platform landing page built with **HTML5, CSS3, vanilla JavaScript (ES6+), Bootstrap 5, and Font Awesome**. No frameworks, no build step, no backend — open `index.html` and it runs.

This is a portfolio/demo project. All movie titles, posters, and branding are original/fictional. Poster and hero imagery is sourced live from [Picsum Photos](https://picsum.photos) (royalty-free placeholder photography) — no copyrighted artwork is used.

## Run it

Just open `index.html` in any modern browser. No install, no server required (though serving it locally, e.g. `npx serve` or VS Code Live Server, avoids any `file://` CORS quirks with fonts).

## Project structure

```
Streaming/
├── index.html
├── css/
│   ├── style.css        → design tokens, layout, components
│   ├── responsive.css   → breakpoints (mobile → ultra-wide)
│   └── animations.css   → keyframes, reduced-motion handling
├── js/
│   ├── app.js            → movie data, card rendering, favorites, modal, nav, newsletter
│   ├── search.js          → live search with debounce
│   └── animation.js       → curtain-reveal load sequence, scroll reveals, parallax
├── assets/
│   ├── images/ posters/ icons/ fonts/   → empty, reserved for local assets
└── README.md
```

## Design system

| Token            | Value     |
|-------------------|-----------|
| Background        | `#0B0B0B` |
| Surface           | `#161616` |
| Card              | `#1F1F1F` |
| Primary (red)      | `#E50914` |
| Accent            | `#B20710` |
| Text              | `#FFFFFF` |
| Secondary text     | `#B3B3B3` |
| Border            | `#2D2D2D` |

**Type:** Bebas Neue (display/headlines), Inter (body/UI), JetBrains Mono (ratings, durations, filter chips — anything numeric/data-like).

**Signature element:** the page opens with a velvet-curtain reveal — two textured panels part to expose the hero, echoing a cinema curtain rising. The motif repeats subtly in dividers and the logo mark. This entire sequence is skipped automatically for users with `prefers-reduced-motion: reduce`.

## Features implemented

- Sticky, blurred-glass navigation with scroll state
- Curtain-reveal page-load animation + scroll progress bar
- Cinematic hero with parallax/zoom background, gradient overlay, favorite toggle, and an "info" modal
- 6 horizontally scrollable movie rails: Featured, Trending (with genre filter chips), Popular, Top Rated, Continue Watching (with progress bars), Recently Added
- Loading skeletons before content renders
- Movie cards with hover lift/scale, overlay reveal, play button, per-card favorite toggle, and a detail modal
- Genre grid that feeds into live search
- Live search (debounced, keyboard accessible, no `innerHTML` use of the raw query)
- Subscription plan cards (demo only — no real payment)
- Accessible FAQ accordion
- Newsletter form with inline validation (demo only — no email is sent)
- Toast notifications for favorite actions
- Full footer with sitemap, social links, legal links
- Button ripple micro-interaction
- IntersectionObserver-based scroll reveals
- Fully responsive: mobile, tablet, laptop, desktop, ultra-wide, landscape phones

## Accessibility

- Semantic landmarks (`header`, `main`, `footer`, `nav`, `section` with `aria-labelledby`)
- Skip-to-content link
- Visible focus states on all interactive elements
- Keyboard-operable movie cards, search results, and genre tiles
- `aria-label`s on icon-only buttons
- Respects `prefers-reduced-motion`

## Security notes

- Strict mode (`'use strict'`) in all scripts
- No `eval`, `Function()`, or `document.write`
- No inline `on*` JS handlers in HTML — all listeners attached via `addEventListener`
- The live-search query string is never written into the DOM; only static, internally-authored data is rendered, and even that is passed through an `escapeHTML()` helper before insertion
- No external form submissions, no hardcoded secrets, no third-party tracking

## Notes

- "Select (Demo)" and "Notify Me" buttons are illustrative only — no real checkout or email collection occurs.
- Swap the `picsum.photos` poster URLs in `js/app.js` for your own licensed artwork before using this commercially.
