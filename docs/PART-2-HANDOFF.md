# Part 2 handoff: About, Testimonials, FAQs

## Owned files
`about.html` · `testimonials.html` · `faqs.html` · `assets/js/pages/about.js` · `assets/js/pages/testimonials.js` · `assets/js/pages/faqs.js` · `docs/PART-2-HANDOFF.md`

## Pages
**about.html**: Hero (banner-alt) → 01 Profile → 02 Journey (staircase) → 03 Approach (3D flip cards) → 04 Technology & recognition → CTA band. Interactions: tilt scenes, rotating UI.cube, count-up stats, timeline line draws when visible, flip cards on hover / focus-within / "Read" button (`aria-pressed`). Slots: `banner-alt`, `doctor-cutout`, `doctor-tablet`.

**testimonials.html**: Hero (banner-default) → 01 Rating (count-up 4.9, animated distribution bars, tilt stack) → 02 All stories (filter buttons with `aria-pressed`, 3 at a time, "Load more stories", empty state) → 03 CTA. Slots: `banner-default`, `doctor-listening`.

**faqs.html**: Hero (banner-alt) → 01 Questions (debounced search with highlight, clear button, live count, vertical keycap tablist with arrow/Home/End keys and count badges, `UI.faq` list, empty state with Contact button; tabs become a horizontal scroll row on mobile) → 02 Still need help? (Call / WhatsApp / Email slabs, Book Appointment). Slots: `banner-alt`, `doctor-window`.

## Shared-kit features used
`data-ui` recipes, `data-banner`, `data-img`, `data-tilt`/`data-z`, `data-reveal`, `data-count`, `UI.cube`, `UI.card.testimonial`, `UI.faq`, `UI.render`, `UI.refresh`, `UI.icon`, `UI.stars`, `animate-float3d`, `animate-draw-line`, `SITE.doctor/contact/testimonials/faqs`.

## URL parameters read / written
Read: none. Written: none (plain links to `appointment.html`, `services.html`, `contact.html`).

## Page scripts
`about.js`, `testimonials.js`, `faqs.js`, each loaded with `defer` at the end of `<body>`.

## Notes for the merger
None

## Contrast review
| Section / container | Tone | Text colours |
|---|---|---|
| About hero | page-hero (dark) | inherited |
| About 01 Profile | section-white | inherited; stat numerals `text-brand-700`; name plate `bg-ink text-white` / `text-slate-200` |
| About 02 Journey | section-ink | slabs dark by recipe; years `text-white` |
| About 03 Approach | section-mist | front slab inherited; back face `bg-ink text-white`/`text-slate-200` |
| About 04 Technology | section-white | inherited |
| About CTA | section-blue | inherited, `btn-light` / `btn-outline` |
| Testimonials hero | page-hero | inherited |
| Testimonials 01 Rating | section-white | `text-brand-700` numeral; chip `bg-ink text-white` |
| Testimonials 02 Stories | section-mist | inherited; pressed filter `bg-brand-50 text-brand-700` |
| Testimonials 03 CTA | section-blue | inherited |
| FAQs hero | page-hero | inherited |
| FAQs 01 Questions | section-white | inherited; badges `bg-brand-600 text-white` / `bg-brand-100 text-ink` |
| FAQs 02 Help | section-ink | dark slabs by recipe |

## Self-test checklist
- [x] check-merge passes
- [x] audit-contrast.py passes
- [ ] responsive 360/768/1440 (classes written mobile-first; not visually verified, Tailwind CDN not reachable in the build sandbox)
- [x] keyboard (tablist arrows, filter buttons, flip buttons, focus-within)
- [x] no console errors from page scripts
- [x] no placeholder text
- [x] no raw `<img>`
- [x] no newsletter
- [x] 3D effects degrade gracefully
