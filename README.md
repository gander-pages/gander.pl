# Gander Site

Technical articles, code solutions and development guides, built with [Astro Starlight](https://starlight.astro.build/) and hosted on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/).

## Development

Requires [Node.js](https://nodejs.org/) v24 (see `.nvmrc`).

```bash
npm ci
npm run dev
```

| Command           | Description                        |
|-------------------|------------------------------------|
| `npm run dev`     | Start the dev server               |
| `npm run build`   | Build the site for production      |
| `npm run preview` | Serve the production build locally |

## Feeds

| Format        | English      | Polish          |
|---------------|--------------|-----------------|
| RSS 2.0       | `/rss.xml`   | `/pl/rss.xml`   |
| Atom 1.0      | `/atom.xml`  | `/pl/atom.xml`  |
| JSON Feed 1.1 | `/feed.json` | `/pl/feed.json` |

Every article under `articles/`, `solutions/` and `tools/` needs a `description`, otherwise the build fails.

## License

[MIT](LICENSE)
