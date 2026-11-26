# PART 4 Handoff: Chambers, Contact, Sign-in / Sign-up

## Owned files
`chambers.html`, `contact.html`, `sign-in.html`, `assets/js/pages/chambers.js`, `assets/js/pages/contact.js`, `assets/js/pages/sign-in.js`, `docs/PART-4-HANDOFF.md`

## Pages
**chambers.html** (`chambers`): page hero (3D tilt plate with `UI.cube`, floating chip) → 01 Find a chamber (expanding 3-panel accordion, hash `#<chamber id>`, lazy map, keyboard arrows) → 02 Week at a glance (7 day keys, today inset + pulsing dot, scroller on mobile) → 03 Before you visit (tilted photo stack + 4 tip slabs). Slots: `banner-default`, `doctor-corridor`.

**contact.html** (`contact`): hero with `UI.eye` tilt scene → 01 Reach us (4 contact keys, rose emergency slab, social keys, validated message form with counter and thank-you state) → 02 Visit us (3 `UI.card.chamber`, wide `about-clinic` panel with caption chip). Slots: `banner-alt`, `about-clinic`.

**sign-in.html** (`sign-in`): single dark section; benefits + tilt scene (`doctor-cutout`, `UI.eye(110)`); keycap tabs Sign in / Sign up; Forgot view; spinner → check result. Slot: `doctor-cutout`.

## Shared-kit features used
`data-ui` recipes (slab, slab-hover, btn, btn-light, btn-outline, chip, icon-box, input, label, eyebrow, accent, lead, section tones, page-hero), `data-img`, `data-reveal` (flip/up/left/right/zoom), `data-tilt` + `data-z`, `data-scroller`, `UI.render`, `UI.map`, `UI.directions`, `UI.cube`, `UI.eye`, `UI.card.chamber`, `UI.bdt`, `UI.toast`, `UI.get.chamber`, `animate-float3d`, `animate-pulse-ring`.

## URL parameters read / written
Read: `chambers.html#<chamber id>`, `sign-in.html#signup`, `#forgot`. Written: `appointment.html?chamber=<id>` (chambers panels), `appointment.html` (CTAs / Continue to booking), `terms.html`, `privacy.html`. Sign-in updates the hash on tab switch (sign in = no hash).

## Page scripts
`chambers.js`, `contact.js`, `sign-in.js` — vanilla JS, no storage, no network.

## Notes for the merger
None. (Tailwind CDN was unreachable in my sandbox, so visual checks at 360/768/1440 should be done after merge. Logic was run headlessly with no script errors.)

## Contrast review
| Section / container | Tone | Text colours |
|---|---|---|
| chambers hero | page-hero (dark) | inherited; `bg-brand-700` plate + `bg-ink text-white` chip |
| chambers 01 | section-white | slabs white; `text-ink`, copy; `text-white` only on `bg-brand-600/700` keys |
| chambers 02 | section-ink | day keys `bg-ink-800` / `bg-ink` with `text-white`, `text-slate-300`; badges `bg-brand-700 text-white` |
| chambers 03 | section-mist | white slabs, `text-ink` |
| contact hero | page-hero (dark) | inherited; `bg-ink text-white` chip |
| contact 01 | section-white | slab white; emergency `bg-rose-50 text-rose-900`; errors `text-rose-800`; social keys `bg-brand-600 text-white` |
| contact 02 | section-ink | cards via UI.card; caption chip `bg-ink text-white`; `btn-light` |
| sign-in | section-ink | dark slab; errors `text-rose-300`; links `text-brand-200`; tabs `bg-brand-600`/`bg-ink` + `text-white` |

## Self-test checklist
- [x] checker passes
- [x] `audit-contrast.py` passes (29/29)
- [ ] responsive 360/768/1440 (could not render: Tailwind CDN blocked in sandbox; layouts are mobile-first)
- [x] keyboard (tabs, accordion arrows, buttons)
- [x] no console errors from page scripts
- [x] no placeholder text
- [x] no raw `<img>`
- [x] no newsletter
- [x] 3D effects degrade gracefully (tilt scenes hidden/flat below lg)
