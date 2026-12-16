// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { externalInlineScripts } from './src/integrations/external-inline-scripts.mjs';
import sitemap from '@astrojs/sitemap';
import starlightLlmsTxt from 'starlight-llms-txt';
import { copyFileSync, existsSync, readdirSync } from 'node:fs';

// Polish pages that really exist. Starlight renders every other docs page under /pl/ as an
// English fallback copy; those copies stay out of the sitemap and get `noindex` (see Head.astro).
const plPages = new Set(
  readdirSync(new URL('./src/content/docs/pl/', import.meta.url), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => file.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, ''))
    .map((slug) => (slug ? `/pl/${slug}` : '/pl')),
);

// A /pl/ page exists when it has a Polish file or an English one to fall back to.
const hasPlPage = (/** @type {string} */ slug) =>
  ['', 'pl/'].some((dir) =>
    ['.md', '.mdx', '/index.md', '/index.mdx'].some((end) =>
      existsSync(new URL(`./src/content/docs/${dir}${slug}${end}`, import.meta.url)),
    ),
  );

/** @type {NonNullable<import('@astrojs/starlight/types').StarlightUserConfig['head']>} */
const head = [
  { tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' } },
  { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' } },
  { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' } },
  { tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
];

if (process.env.VITE_UMAMI_ID && process.env.VITE_UMAMI_SRC) {
  head.push({
    tag: 'script',
    attrs: {
      defer: true,
      'data-website-id': process.env.VITE_UMAMI_ID,
      // Count production visits only, not previews or local builds.
      'data-domains': 'gander.pl',
      src: process.env.VITE_UMAMI_SRC,
    },
  });
}

if (process.env.VITE_MEDAMA_SRC) {
  head.push({ tag: 'script', attrs: { defer: true, src: process.env.VITE_MEDAMA_SRC } });
}

export default defineConfig({
  site: 'https://gander.pl',
  trailingSlash: 'never',
  vite: {
    // Never inline small hoisted scripts into the HTML; they become /_astro/*.js files instead.
    build: { assetsInlineLimit: 0 },
  },
  integrations: [
    // Own sitemap instead of Starlight's built-in one, to filter out the fallback pages.
    sitemap({
      i18n: { defaultLocale: 'root', locales: { root: 'en', pl: 'pl' } },
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        return !path.startsWith('/pl') || plPages.has(path);
      },
    }),
    starlight({
      title: 'Gander Site',
      description: 'Code solutions, tips and tricks.',
      logo: { src: './src/assets/gander-duck.png', alt: 'Gander duck' },
      favicon: '/favicon.ico',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        pl: { label: 'Polski', lang: 'pl' },
      },
      lastUpdated: true,
      tableOfContents: false,
      editLink: { baseUrl: 'https://github.com/gander-pages/gander.pl/edit/main/' },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/gander' },
        { icon: 'stackOverflow', label: 'Stack Overflow', href: 'https://stackoverflow.com/users/4559414/gander' },
        { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/adam-gasowski/' },
        { icon: 'blueSky', label: 'Bluesky', href: 'https://bsky.app/profile/gander.pl' },
        { icon: 'rss', label: 'RSS feed', href: '/rss.xml' },
      ],
      head,
      customCss: ['./src/styles/custom.css'],
      routeMiddleware: './src/routeData.ts',
      // Generates /llms.txt, /llms-full.txt and /llms-small.txt from the English pages.
      // Heading anchor links would otherwise leave "Section titled …" text after every heading.
      plugins: [starlightLlmsTxt({ customSelectors: { all: ['.sl-anchor-link'] } })],
      components: {
        Head: './src/components/Head.astro',
        PageTitle: './src/components/PageTitle.astro',
        SocialIcons: './src/components/SocialIcons.astro',
        Footer: './src/components/Footer.astro',
        Sidebar: './src/components/Sidebar.astro',
        LanguageSelect: './src/components/LanguageSelect.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      sidebar: [
        { label: 'About me', translations: { pl: 'O mnie' }, link: '/' },
        {
          label: 'Projects',
          translations: { pl: 'Projekty' },
          items: [
            { label: 'NMS Frigate Calc', translations: { pl: 'NMS: kalkulator fregat' }, link: '/projects/nms-frigate-calc' },
            {
              label: 'OpenStreetMap',
              items: [
                // src/routeData.ts points these at the /pl/ pages on Polish pages.
                { label: 'OSM Tagging Schema MCP', link: 'https://openstreetmap.gander.pl/projects/osm-tagging-schema-mcp/' },
                { label: 'OSM Overpass MCP', link: 'https://openstreetmap.gander.pl/projects/osm-overpass-mcp/' },
                { label: 'OSM Helper', link: 'https://openstreetmap.gander.pl/projects/osm-helper/' },
              ],
            },
            { label: '⚗️ Gander Labs 🧪', link: '/labs', attrs: { class: 'sidebar-labs' } },
          ],
        },
        {
          label: 'My Other Sites',
          translations: { pl: 'Moje inne strony' },
          items: [
            { label: 'Geocaching', link: 'https://geocaching.gander.pl/', attrs: { class: 'sidebar-mine' } },
            { label: 'OpenStreetMap', link: 'https://openstreetmap.gander.pl/', attrs: { class: 'sidebar-mine' } },
            // A link with the sidebar-divider class gets a line above it: it sets the remote desktop guides apart from the other sites.
            { label: 'Google Remote', link: 'https://google-chrome-remote-desktop.gander.pl/', attrs: { class: 'sidebar-divider' } },
            { label: 'RustDesk Remote', link: 'https://rust-desk-remote-desktop.gander.pl/' },
          ],
        },
        { label: 'Recommended software', translations: { pl: 'Polecane oprogramowanie' }, link: '/software', attrs: { class: 'sidebar-software' } },
        { label: 'Audio', link: '/audio' },
        {
          label: 'Articles',
          translations: { pl: 'Artykuły' },
          items: [
            { label: 'Hype Driven Development', link: '/articles/hype-driven-development' },
            { label: '/.well-known/ in practice', translations: { pl: '/.well-known/ w praktyce' }, link: '/articles/well-known-uris' },
            { label: 'Claude Code LSP plugins', translations: { pl: 'Wtyczki LSP do Claude Code' }, link: '/articles/claude-code-lsp-plugins' },
            { label: 'Organic Maps', translations: { pl: 'Organic Maps' }, link: '/articles/organic-maps' },
          ],
        },
        {
          label: 'GitHub Snippets',
          translations: { pl: 'Snippety GitHub' },
          collapsed: true,
          // Each folder under src/content/docs/snippets/ becomes a sub-group (one per category).
          items: [
            { label: 'Overview', translations: { pl: 'Przegląd' }, link: '/github-snippets' },
            { autogenerate: { directory: 'snippets' } },
          ],
        },
        {
          label: 'Notes',
          translations: { pl: 'Notatki' },
          collapsed: true,
          items: [
            {
              label: 'Tools',
              translations: { pl: 'Narzędzia' },
              items: [
                { label: 'JetBrains', link: '/notes/jetbrains' },
                { label: 'Git', link: '/notes/git' },
              ],
            },
            {
              label: 'Cloud',
              items: [
                { label: 'IFTTT: Maker Webhooks', link: '/notes/ifttt' },
                { label: 'GitHub', link: '/notes/github' },
              ],
            },
            {
              label: 'Self-Hosted / Local',
              items: [
                { label: 'Buggregator', link: '/notes/buggregator' },
                { label: 'Sentry', link: '/notes/sentry' },
                { label: 'Fluentd', link: '/notes/fluentd' },
                { label: 'Docker', link: '/notes/docker' },
              ],
            },
            {
              label: 'Frameworks',
              translations: { pl: 'Frameworki' },
              items: [
                { label: 'Symfony', link: '/notes/symfony' },
                { label: 'Pimcore', link: '/notes/pimcore' },
              ],
            },
            { label: 'Linux', link: '/notes/linux' },
            { label: 'Windows', link: '/notes/windows' },
            { label: 'OpenStreetMap', link: '/notes/openstreetmap' },
            { label: 'Snippets', translations: { pl: 'Fragmenty kodu' }, link: '/notes/snippets' },
          ],
        },
        { label: 'Archived', translations: { pl: 'Archiwum' }, link: '/archived' },
      ],
    }),
    // Last, so it sees the final HTML: moves the remaining inline scripts (Starlight's) into files.
    externalInlineScripts(),
    // Cloudflare serves the nearest 404.html, so the Polish page needs that file name under /pl/.
    {
      name: 'polish-404',
      hooks: {
        'astro:build:done': ({ dir }) => copyFileSync(new URL('pl/404/index.html', dir), new URL('pl/404.html', dir)),
        // astro dev only knows the English 404 page, so send unknown /pl/ pages to the Polish one.
        'astro:server:setup': ({ server }) => {
          server.middlewares.use((req, _res, next) => {
            const slug = req.url?.match(/^\/pl\/([^.?]+?)\/?(\?.*)?$/)?.[1];
            if (slug && !hasPlPage(slug)) req.url = '/pl/404';
            next();
          });
        },
      },
    },
  ],
});
