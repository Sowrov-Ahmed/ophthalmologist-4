# Part 3 Handoff: Services, Service Details, Appointment

## Owned files
`services.html`, `service-details.html`, `appointment.html`, `assets/js/pages/services.js`, `assets/js/pages/service-details.js`, `assets/js/pages/appointment.js`, `docs/PART-3-HANDOFF.md`

## Pages
**services.html** (`services`): hero (banner-default, tilted stack with doctor-listening) → 01 All services (filter tablist with counts, aria-live count, `UI.card.service` grid) → 02 How it works (4 dark slabs, dashed path, travelling dot) → 03 Why Drishti (tilted stack, checklist, `UI.cube`, fee note). Interactions: arrow/Home/End keys on tabs, re-render with flip reveal. Slots: banner-default, doctor-listening, service-* via cards.

**service-details.html** (`service-details`): hero (JS-filled, tilted stack with service photo) → body (overview + Best for, What's included, treatment journey, 3 Treatments FAQs; sticky booking slab with chambers, Call, doctor avatar) → More services (3 cards). Unknown or missing id shows a not-found state with a button to `services.html`; static HTML has one `h1`. Slots: viewed service image, doctor-cutout.

**appointment.html** (`appointment`): hero (banner-alt) → section-mist with stepper, 3D page-turn wizard (Visit, Date & time, Your details, Confirm), sticky boarding-pass slab with doctor-tablet. Success state: reference number, `.ics` download (Blob), Print, Book another visit. Slots: banner-alt, doctor-tablet.

## Shared-kit features used
`data-ui` recipes, `data-icon`, `data-img`, `data-reveal`, `data-tilt`/`data-z`/`data-base`, `UI.card.service`, `UI.cube`, `UI.faq`, `UI.render`, `UI.param`, `UI.get.*`, `UI.bdt`, `UI.slots`, `UI.nextDates`.

## URL parameters read / written
Read: `service-details.html?id`; `appointment.html?chamber, service, date, name, phone`.
Written: `service-details.html?id=<id>` (via cards), `appointment.html?service=<id>`, `appointment.html?chamber=<id>&service=<id>`, links to `terms.html`, `privacy.html`, `services.html`.

## Page scripts
`services.js`, `service-details.js`, `appointment.js` (each included last in body, `defer`).

## Notes for the merger
None

## Contrast review
| Section / container | Tone | Text colours |
|---|---|---|
| services: hero | page-hero | inherited, btn-light, btn-outline |
| services: 01 All services | section-mist | inherited copy/ink; active tab `bg-brand-700 text-white` |
| services: 02 How it works | section-ink | inherited; slabs auto-dark |
| services: 03 Why Drishti | section-white | inherited; note box `bg-mist` with `text-ink`; chip `bg-ink text-white` |
| service-details: hero | page-hero | inherited, chips |
| service-details: body | section-white | inherited; price header `bg-ink text-white` |
| service-details: more services | section-mist | inherited |
| appointment: hero | page-hero | inherited |
| appointment: wizard | section-mist (light slab) | `text-ink`, selected `bg-brand-700 text-white` |
| appointment: boarding pass | `bg-ink` + `dk` | `text-slate-300`, `text-white`, `text-brand-200` |

## Self-test checklist
- [x] checker passes
- [x] audit-contrast.py passes
- [ ] responsive 360/768/1440 (built mobile-first; not visually tested in a browser)
- [x] keyboard (tabs, radio groups with arrow keys, focus to step heading)
- [ ] no console errors (scripts syntax-checked only, not run in a browser)
- [x] no placeholder text
- [x] no raw `<img>`
- [x] no newsletter
- [x] 3D effects degrade gracefully (reduced-motion skips page-turn; tilt scenes hidden below lg)
