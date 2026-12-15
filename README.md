# Gander Site

Technical articles, code solutions and development guides, built with [Astro Starlight](https://starlight.astro.build/) and hosted on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/).

## Development

Requires [Node.js](https://nodejs.org/) v26 (see `.nvmrc`).

```bash
npm ci
npm run dev
```

| Command           | Description                        |
|-------------------|------------------------------------|
| `npm run dev`     | Start the dev server               |
| `npm run build`   | Build the site for production      |
| `npm run preview` | Serve the production build locally |

## Analytics

Each tracker is added only when its variables are set at build time. On Cloudflare, define them as build variables of the Worker (not runtime variables). `.env` files are not read. Both trackers count visits on `gander.pl` only (Umami through `data-domains`, Medama because the Worker removes its script elsewhere).

| Variable          | Example                                |
|-------------------|----------------------------------------|
| `VITE_UMAMI_SRC`  | `https://cloud.umami.is/script.js`     |
| `VITE_UMAMI_ID`   | Website ID from the Umami dashboard    |
| `VITE_MEDAMA_SRC` | `https://medama.gander.tools/script.js` |

With Medama, clicks on links, buttons and sidebar groups, and theme changes, are sent as click events (`src/components/ClickTracking.astro`). Enable "Click Events" in the tracker settings of the Medama dashboard.

The session recorder (`https://mws03-53341.wykr.es/recorder.js`, set in `src/components/Head.astro`) is part of every production build and absent from `astro dev`. It needs no variables; like Medama, the Worker removes it on hosts other than `gander.pl`, so previews do not record.

Every page shows a privacy notice bar at the bottom (`src/components/Footer.astro`). Its text is under the `privacyNotice.*` keys in `src/content/i18n/`.

## Feeds

| Format        | English      | Polish          |
|---------------|--------------|-----------------|
| RSS 2.0       | `/rss.xml`   | `/pl/rss.xml`   |
| Atom 1.0      | `/atom.xml`  | `/pl/atom.xml`  |
| JSON Feed 1.1 | `/feed.json` | `/pl/feed.json` |

Feeds carry the pages under `articles/`. Each of them needs a `description`, otherwise the build fails.

## License

[MIT](LICENSE)
