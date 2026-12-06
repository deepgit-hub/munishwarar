# Sri Muniswarar Temple — Website

A static website for Sri Muniswarar Temple.
No npm, no build step. Extract the ZIP and open `index.html` in a browser.
Internet access is needed only for the CDN files (GSAP, Google Fonts) and the Google Maps embed.

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home: hero with unfolding history card, temple history, five auto-scrolling specialities, location |
| `deivangal.html` | Divine Gallery: ten shrines with scroll-scrubbed manuscript folding cards |
| `poojas.html` | Poojas: full-width hero, five editorial pooja chapters, timing calendar |
| `contact.html` | Contact: vehicle background, info panel, Google Maps, social links |

## Structure
```
munishwaran-temple/
├── index.html · deivangal.html · poojas.html · contact.html
├── photo-credits.html   photo sources and licenses
├── css/
│   ├── style.css        shared theme + page layouts
│   └── responsive.css   tablet / phone / large-screen rules
├── js/
│   ├── main.js          Temple data, navigation, content rendering, maps
│   └── animations.js    GSAP + ScrollTrigger effects, with static fallbacks
├── assets/
│   ├── images/          locally stored reference photos (WebP)
│   └── icons/           small decorative SVG icons
└── README.md
```

## Updating temple content
1. **Temple details, poojas, deities and specialities:** edit the `TEMPLE_DATA` object in `js/main.js`. The Home history is in `index.html`.
2. **Images:** replace files in `assets/images/` with the same file names (WebP).
   If you use a different extension, update the `img` entries in `js/main.js` and the `src` attributes in the HTML. Update the corresponding alt text and credits in `photo-credits.html`.
3. **Colours:** edit the CSS variables at the top of `css/style.css`.
4. **Map:** change `mapQuery` in `js/main.js`, or paste an exact Google Maps embed in the `[data-map]` containers.

## Motion & accessibility
- Manuscript folds and pooja reveals use GSAP ScrollTrigger at all viewport sizes.
- The site respects `prefers-reduced-motion`.
- If GSAP cannot load, the pages still work with static content and the CSS banner entrance.
- Keyboard: specialities expand with Enter/Space. The mobile menu is a button with `aria-expanded`.

## Notes
- The locally stored photographs are representative images sourced from Wikimedia Commons. See [photo credits](photo-credits.html) for authors and licenses.
- The map currently points to Salem, Tamil Nadu. An exact temple address and working contact details can be added when available.
# temple
# temple
