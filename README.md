# SiftIQ Money website

Published by GitHub Pages from `main` at https://money.getsiftiq.com.

The December 9, 2026 refresh updates the public dashboard and bills previews,
adds a Light theme preview, and restyles the interactive demo to match Money's
muted teal palette, slim navigation, simpler surfaces, and updated charts.
All preview financial records are fictional. No banking or API credentials are
used by the browser demo.

## Demo source

- `demo/app.html`: original sample data, markup and interaction logic, decoded
  from the previous `demo/parts` package for maintainable editing.
- `demo/ui.css`: current theme, responsive layout and presentation overrides.
- `demo/ui.js`: chart rendering, accessible labels, settings icons, and redraws.
- `demo/index.html`: loader with a direct-demo fallback on loading failure.

The earlier `demo/parts` files remain unchanged for rollback/reference.
The actual desktop and Android applications are maintained separately.

## Verification

Checked in isolated headless Edge at desktop (1920px) and phone (390px) sizes:
all eight demo screens; bill search, selection and save; phone bills tabs;
settings icons; Light/Dark theme switching; no horizontal document overflow;
homepage image loads; and no JavaScript page errors.

Preview PNG filenames include `20261209` to avoid stale image caches.
