# Skitii: homepage hero and "How Skitii Works"

A small, responsive build of two sections of skitii.com for the Mindful Gurukul assessment. Plain HTML, CSS and JavaScript. No framework, no build step.

## Run it

Open `index.html` in a browser, or serve the folder:

    npm start

(or `python3 -m http.server 8000` and visit http://localhost:8000).

## Folders

- `css/` six small files: tokens, base, layout, components, sections, responsive
- `js/` seven small scripts: menu, header, steps, contact, config, utils, main
- `assets/` photos (WebP) and icons (SVG)
- `docs/` accessibility, performance, claims and sources, maintenance, file map, next steps, plus the audit and decisions PDFs
- `_archive/` ideas that were not built

## Decisions in short

- Inter for everything, as on the live site.
- Navy text on teal buttons (white on this teal is 2.9:1). Teal text uses #0B746E.
- Layouts for desktop, tablet and phone; 48px touch targets; skip link; visible focus; reduced motion respected.
- Wording follows the brand guide: investigational, under clinical evaluation, not a cancer treatment, HRV is a signal and not a diagnosis of emotion.

## Notes

- The contact address is a placeholder.
- The 1 in 4 / 23% figure is from Amiri S., Frontiers in Psychiatry 2024;15:1422540.
- Images come from the public skitii.com site, for this assessment only.
