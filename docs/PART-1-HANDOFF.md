# PART 1 HANDOFF — Home + 404

## Owned files
`index.html` · `404.html` · `assets/js/pages/home.js` · `assets/js/pages/404.js` · `docs/PART-1-HANDOFF.md`

## Pages
**index.html (`home`)** — sections in order: `#hero` (3D stage) → ticker band → `#about` → `#services` → `#chambers` (contains `#appointment` booking form) → `#testimonials` → `#blog` → `#faqs`.
- Interactions: tilting hero stage with cursor-following eye and rotating stat cube; marquee ticker; count-up stats; booking form (chamber → date refresh, map swap, chamber keys, phone validation, redirect); 3D testimonial coverflow (buttons, dots, arrow keys, 7 s auto-advance paused on hover/focus, off for reduced motion; scroller below lg); FAQ accordion.
- Image slots: `doctor-cutout` (hero), `doctor-portrait` (about), `doctor-tablet` (FAQs); cards bring their own.

**404.html (`404`)** — one section: extruded “4 · eye · 4” in a `data-tilt="14"` scene with `animate-sway`; h1, sentence, Back to Home / Book Appointment buttons, chips to Services, Chambers, Contact. No images.

## Shared-kit features used
`data-ui` recipes (section tones, slab, btn, btn-light, btn-outline, eyebrow, h1–h3, lead, accent, input, label, chip, icon-box, container), `data-icon`, `data-img`, `data-reveal`, `data-count`, `data-tilt`/`data-z`/`data-tilt-zone`, `data-scroller`, `UI.eye`, `UI.cube`, `UI.marquee`, `UI.map`, `UI.nextDates`, `UI.get.chamber`, `UI.card.service/blog/testimonial`, `UI.faq`, `UI.stars`, `UI.render`, `UI.refresh`.

## URL parameters read / written
Read: none. Written: `appointment.html?chamber=<id>&date=<YYYY-MM-DD>&name=<text>&phone=<text>[&service=<id>]` (all `encodeURIComponent`). Links: `about.html`, `services.html`, `chambers.html`, `testimonials.html`, `blog.html`, `faqs.html`, `contact.html`, `appointment.html`, `index.html`, `#about`.

## Page scripts
`assets/js/pages/home.js` (all home rendering/logic) · `assets/js/pages/404.js` (mounts the 3D eye).

## Notes for the merger
None

## Contrast review
| Section / container | Tone / background | Text colours |
|---|---|---|
| `#hero` | `section-ink` (solid bg-ink) | inherited light; slabs dark; chip `bg-white text-ink` |
| Hero stage plates | `bg-brand-800` + `bg-iso-dark` (one image class), `bg-brand-600` | no text |
| Ticker band | solid `bg-brand-600` | `text-white` bold chips |
| `#about` | `section-white` | inherited dark; slabs light |
| `#services` | `section-mist` | inherited dark; “See all” tile `bg-ink text-white` / `text-slate-300` |
| `#chambers` | `section-ink` | inherited light; slab form dark; map frame `bg-ink-800`; chamber keys `bg-ink-800 text-white`/`text-slate-300`, pressed `bg-white text-ink`/`text-copy` |
| `#testimonials` | `section-white` | inherited dark; rating slab light |
| `#blog` | `section-mist` | inherited dark |
| `#faqs` | `section-blue` (solid bg-brand-700) | inherited white; buttons `btn-light` |
| 404 hero | `section-ink` | white extruded digits, inherited light text |

## Self-test checklist
- [x] check-merge passes
- [x] audit-contrast.py passes
- [x] responsive 360/768/1440 (mobile-first classes; coverflow swaps to scroller below lg)
- [x] keyboard (buttons, arrow keys on coverflow, focus rings)
- [x] no console errors expected (no external calls beyond kit)
- [x] no placeholder text
- [x] no raw `<img>`
- [x] no newsletter
- [x] 3D effects degrade gracefully (flat on small screens, `motion-safe:` animations)
