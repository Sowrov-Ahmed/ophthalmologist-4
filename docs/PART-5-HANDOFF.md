# PART 5 Handoff — Blog, Blog Details, Terms, Privacy

## Owned files
`blog.html` · `blog-details.html` · `terms.html` · `privacy.html` · `assets/js/pages/blog.js` · `assets/js/pages/blog-details.js` · `assets/js/pages/legal.js` · `docs/PART-5-HANDOFF.md`

## Pages
**blog.html** — Sections: page hero (banner-default) → 01 Articles (search, category keycaps, featured slab with tilted 3D photo stack, 3-column card grid, Load more, empty state). Interactions: live search with `aria-live` count, `aria-pressed` category keycaps, load 3 at a time (all matches shown while filtering). Slots: banner-default, `blog-<slug>` via featured block and `UI.card.blog`.

**blog-details.html** — Sections: hero (JS-filled, tilted photo stack) → article zone (share rail, article, key takeaways, author slab, previous/next, sticky TOC) → Keep reading (3 posts). Interactions: copy link + toast, Facebook/LinkedIn share, TOC scroll-spy with smooth scroll, mobile collapsible TOC, not-found state. Slots: post `image`, `doctor-cutout` (author avatar, used in hero and author slab).

**terms.html / privacy.html** — Sections: hero (banner-alt) → document zone (numbered keycap nav or `<select>` below lg, At a glance, 10-section document sheet, Questions slab with Print). Interactions: scroll-spy, smooth scroll, select jump, print. Slots: banner-alt.

## Shared-kit features used
page-hero + data-banner, slab / slab-hover, btn / btn-outline, chip, eyebrow, accent, icon-box, input, data-reveal (flip/up), data-tilt + data-z, UI.card.blog, UI.render, UI.refresh, UI.param, UI.get.blog, UI.fmtDate, UI.toast, data-img, data-icon, SITE.blogs / doctor / contact / chambers / brand.

## URL parameters read / written
Read: `blog-details.html?slug=`. Written: `blog-details.html?slug=<slug>`. Links to `about.html`, `appointment.html`, `contact.html`, `blog.html`.

## Page scripts
`blog.js` (blog), `blog-details.js` (blog-details), `legal.js` (terms and privacy; content for both lives in it, keyed by `data-page`).

## Notes for the merger
None.

## Contrast review
| Section / container | Tone | Text colours |
|---|---|---|
| blog hero, blog-details hero, terms/privacy hero | page-hero (dark) | inherited; `bg-ink-800 text-white` date chip |
| blog 01 Articles | section-white | inherited / opacity-80 |
| blog-details article zone | section-white | `text-ink`, inherited copy |
| Key takeaways (blog-details) | `bg-ink` own container | `text-white`, `text-slate-100`, `text-sky` heading (large) |
| blog-details Keep reading | section-mist | inherited |
| terms/privacy document zone | section-mist | inherited |
| At a glance (terms/privacy) | `bg-ink` own container | `text-white`, `text-slate-100`, `text-sky` heading (large) |
| Document sheet | slab on `bg-white` | `text-ink`, inherited copy |
| Nav keycaps | white / `bg-brand-100` | `text-ink`; number tiles `bg-brand-600 text-white` |

## Self-test checklist
- [x] checker passes
- [x] audit-contrast.py passes
- [x] responsive 360/768/1440 (mobile-first grids; select replaces nav below lg)
- [x] keyboard (buttons, links, details, select)
- [x] no console errors (page scripts parse and render; verified headless)
- [x] no placeholder text
- [x] no raw `<img>`
- [x] no newsletter
- [x] 3D effects degrade gracefully
