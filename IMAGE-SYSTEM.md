# IMAGE SYSTEM — how to change any picture

Every picture on the site is a **slot**. Pages never contain image paths; they contain `<div data-img="slot-key">`. The only file that knows which picture belongs to a slot is `assets/js/images.js`.

## Change an image — pick one way
1. **Replace the file** at the path in the table (same file name).
2. **Edit one line** in `assets/js/images.js`: set `src` to a local path, any `https://` image link, `pexels:<photo id>` (e.g. `pexels:6749697`), `unsplash:<photo-xxxx id>`, or `slot:<other-slot>` to reuse another slot's picture.
3. **Bulk**: paste links (or `pexels:ID`) into `assets/images/sources.json`, then run `python3 tools/fetch-images.py` on a computer with internet (downloads, resizes, saves to the right paths).

Nothing else changes — crop, hover zoom, parallax, lazy loading, alt text and fade-in work automatically. A missing or failing file never shows a broken image: a designed ink tile with the slot's icon appears until the photo exists. Adjust `alt` and `pos` (focal point such as `'60% 30%'`) in the same manifest entry.
Finding Pexels IDs: open a photo on pexels.com — the number at the end of its URL is the id. Free stock sources: Pexels, Unsplash, Pixabay (follow each licence).

## Slots
| Slot key | Current source | Recommended crop | Stock-photo search words |
|---|---|---|---|
| `doctor-cutout` | `assets/images/doctor-cutout.webp` | 1:1 transparent | doctor portrait cut-out |
| `doctor-portrait` | `assets/images/doctor-portrait.webp` | 1:1 | doctor portrait |
| `doctor-corridor` | `assets/images/doctor-corridor.webp` | 16:9 | doctor arms crossed corridor |
| `doctor-standing` | `assets/images/doctor-standing.webp` | 3:2 | doctor standing smiling |
| `doctor-crossed` | `assets/images/doctor-crossed.webp` | 3:2 | doctor arms crossed |
| `doctor-window` | `assets/images/doctor-window.webp` | 16:9 | doctor looking out window |
| `doctor-tablet` | `assets/images/doctor-tablet.webp` | 4:3 | doctor reviewing tablet |
| `doctor-listening` | `assets/images/doctor-listening.webp` | 4:3 | doctor listening to patient |
| `banner-default` | `slot:doctor-standing` | 4:3 | modern eye clinic interior |
| `banner-alt` | `slot:doctor-crossed` | 4:3 | doctor patient consultation |
| `about-clinic` | `slot:doctor-tablet` (no separate file needed) | 4:3 | modern eye clinic interior |
| `service-comprehensive-eye-exam` | `assets/images/service-comprehensive-eye-exam.webp` | 16:9 or 4:3 | ophthalmologist eye examination patient slit lamp |
| `service-cataract-surgery` | `assets/images/service-cataract-surgery.webp` | 16:9 or 4:3 | cataract surgery operating microscope |
| `service-retina-diabetic-eye-care` | `assets/images/service-retina-diabetic-eye-care.webp` | 3:2 or 4:3 | retina scan OCT eye imaging |
| `service-glaucoma-management` | `assets/images/service-glaucoma-management.webp` | 16:9 or 4:3 | glaucoma eye pressure test tonometer |
| `service-lasik-refractive-surgery` | `assets/images/service-lasik-refractive-surgery.webp` | 5:4 | LASIK laser eye surgery |
| `service-pediatric-eye-care` | `assets/images/service-pediatric-eye-care.webp` | 3:2 or 4:3 | child eye exam optometrist kids glasses |
| `blog-yearly-diabetic-eye-screening` | `slot:service-retina-diabetic-eye-care` | 16:10 | diabetes eye screening retina |
| `blog-20-20-20-rule-digital-eye-strain` | `slot:service-lasik-refractive-surgery` | 16:10 | tired eyes laptop screen strain |
| `blog-cataract-signs-and-surgery-timing` | `slot:service-cataract-surgery` | 16:10 | senior eye care cataract |
| `blog-glaucoma-the-silent-thief-of-sight` | `slot:service-glaucoma-management` | 16:10 | glaucoma screening eye test |
| `blog-childrens-vision-before-school` | `slot:service-pediatric-eye-care` | 16:10 | child school glasses eye test |
| `blog-dry-eye-in-air-conditioned-offices` | `slot:service-comprehensive-eye-exam` | 16:10 | dry eye drops office worker |

Slots set to `slot:…` reuse another slot's photo (banners reuse doctor photos; blog covers reuse the service photos).
**Chambers have no image slots** — each chamber is shown with an embedded OpenStreetMap map only (`UI.map`), using the `lat`/`lng` stored for each chamber in `assets/js/data.js`. Edit those two numbers to move a pin.

**Notes on the provided photos**
- `doctor-cutout` (transparent) was generated automatically from `doctor-portrait`. Replace it with a professional cut-out PNG/WebP if you have one.
- `service-cataract-surgery` and `service-comprehensive-eye-exam` show "Drishti" signage (this kit's brand) — and the exam photo also shows a "Dr. Nabila Sultana, BMDC A-50963" name tag that does not match Dr. Arif Mahmud. Retouch/regenerate it or swap the slot before launch.
- The doctor files were delivered as `.png` but contained AVIF data; they were converted to WebP.
