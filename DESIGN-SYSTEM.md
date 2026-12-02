# WowIdea Technology — Design System (derived from the existing site)

**Pattern** — Agency marketing site: Hero → proof strip → About → Services → Contact CTA; every inner page ends in a single clear CTA ("Let's Talk").
**Style** — Dark, premium "glass + glow": near-black surfaces, frosted-glass pills/cards (blur 18–24px), crimson glow accents, conic-gradient border on the primary CTA.
**Palette** — Background `#080808` / `#0c0505` · Primary `#ff3030` (hover `#ff4444`, deep `#b90000`) · Text `#ffffff` · Muted `#d7cece` / `#b9a2a2` · Hairline `rgba(255,50,50,.15)`.
**Typography** — Poppins 400–800 (UI/body) + Playfair Display (editorial accent headings). Loaded once in `index.html` with preconnect + `display=swap`.
**Effects** — Lerp smooth scroll (desktop wheel only), scroll-progress bar, IntersectionObserver reveal (opacity/translate), opacity-only page fade, navbar hide-on-scroll-down / show-on-scroll-up.
**Anti-patterns (avoid)** — Layout-shifting animations · transforms on page wrappers (break sticky) · scroll hijacking on touch / inside modals / nested scrollers · full-page reloads for internal links · popups on every visit · text under 4.5:1 contrast · motion without a `prefers-reduced-motion` fallback · placeholder domains/phones in production.

## Pre-delivery checklist
- [x] One `<h1>` per route, one `<main>` per route, skip link works
- [x] Visible `:focus-visible` ring on every interactive element
- [x] Internal links use `<Link>` (no reloads); anchors/hash links smooth-scroll under the sticky navbar
- [x] `prefers-reduced-motion` disables smooth scroll, reveals, loops
- [x] Per-route title / description / canonical / OG / JSON-LD; unknown URLs → noindex 404
- [x] Images lazy + async decode (hero eager); fonts preconnected; routes code-split
- [x] 375 / 768 / 1280 px: no horizontal scroll
