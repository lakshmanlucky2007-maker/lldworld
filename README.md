# LLDWORLD

The website for LLDWORLD: AI agents and working prototypes, built for you.

It's a static site. It needs no server code, no build step and no tracking.

The site includes:
- a 3D agent core
- 120 agents across 12 lines of work
- 96 prototypes you can click
- an agent finder
- an agent builder
- a compare tool
- pricing and a quote builder

## Files

- `index.html` is the whole site, and `404.html` is the "page not found" page.
- `css/` and `js/` hold the styles and scripts.
- three.js 0.149 (MIT licence) loads from the jsDelivr CDN. If it can't load, the site still works without the 3D core.
- `og-image.png` is the picture shown when the link is shared.
- The favicon files, `site.webmanifest` and `robots.txt` are the icons and the files for phones and search engines.

## Editing

- **Prices:** the `PRICE` line in `js/app.js`. The answer in the questions section is in the `FAQ` list in the same file.
- **Agents and prototypes:** `js/data.js`, `js/agents3.js` and `js/protos3.js`.
- **Sharing preview:** once the domain works, change `og-image.png` in the `og:image` and `twitter:image` tags in `index.html` to the full address, `https://lldworld.com/og-image.png`.

## Hosting

The site is served by GitHub Pages from the `main` branch, at the repository root.
