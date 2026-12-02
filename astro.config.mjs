// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import { externalLinks } from './src/plugins/external-links.mjs';
import { externalInlineScripts } from './src/integrations/external-inline-scripts.mjs';
import sitemap from '@astrojs/sitemap';
import starlightLlmsTxt from 'starlight-llms-txt';
import { readdirSync } from 'node:fs';

// Polish pages that really exist. Starlight renders every other docs page under /pl/ as an
// English fallback copy; those copies stay out of the sitemap and get `noindex` (see Head.astro).
const plPages = new Set(
  readdirSync(new URL('./src/content/docs/pl/', import.meta.url), { recursive: true })
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => file.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, ''))
    .map((slug) => (slug ? `/pl/${slug}` : '/pl')),
);

const head = [
  { tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' } },
  { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' } },
  { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' } },
  { tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
];

if (process.env.VITE_UMAMI_ID && process.env.VITE_UMAMI_SRC) {
  head.push({
    tag: 'script',
    attrs: { async: true, 'data-website-id': process.env.VITE_UMAMI_ID, src: process.env.VITE_UMAMI_SRC },
  });
}

if (process.env.VITE_MEDAMA_SRC) {
  head.push({ tag: 'script', attrs: { defer: true, src: process.env.VITE_MEDAMA_SRC } });
}

export default defineConfig({
  site: 'https://gander.pl',
  trailingSlash: 'never',
  markdown: {
    // External Markdown links get target="_blank" at build time (also in astro dev);
    // the Worker covers every other link in production. See src/plugins/external-links.mjs.
    processor: satteri({ hastPlugins: [externalLinks()] }),
  },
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
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 6 },
      editLink: { baseUrl: 'https://github.com/gander-pages/gander.pl/edit/master/' },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/gander' },
        { icon: 'stackOverflow', label: 'Stack Overflow', href: 'https://stackoverflow.com/users/4559414/gander' },
        { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/adam-gasowski/' },
        { icon: 'blueSky', label: 'Bluesky', href: 'https://bsky.app/profile/gander.pl' },
        { icon: 'rss', label: 'RSS feed', href: '/rss.xml' },
      ],
      head,
      customCss: ['./src/styles/custom.css'],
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
      },
      sidebar: [
        {
          label: 'Useful links',
          translations: { pl: 'Przydatne linki' },
          items: [
            {
              label: 'Remote desktop',
              translations: { pl: 'Zdalny pulpit' },
              items: [
                {
                  label: 'Google Chrome',
                  link: 'https://google-chrome-remote-desktop.gander.pl/',
                  attrs: { 'data-m:click': 'action=useful_link;target=google-chrome-remote-desktop' },
                },
                {
                  label: 'RustDesk',
                  link: 'https://rust-desk-remote-desktop.gander.pl/',
                  attrs: { 'data-m:click': 'action=useful_link;target=rust-desk-remote-desktop' },
                },
              ],
            },
          ],
        },
        {
          label: 'Articles',
          translations: { pl: 'Artykuły' },
          items: [
            { label: 'Hype Driven Development', link: '/articles/hype-driven-development' },
            { label: '/.well-known/ in practice', translations: { pl: '/.well-known/ w praktyce' }, link: '/articles/well-known-uris' },
            { label: 'Claude Code LSP plugins', translations: { pl: 'Wtyczki LSP do Claude Code' }, link: '/articles/claude-code-lsp-plugins' },
          ],
        },
        {
          label: 'Services',
          translations: { pl: 'Usługi' },
          items: [{ label: 'IFTTT: Maker Webhooks', link: '/solutions/services/ifttt-maker-webhooks' }],
        },
        {
          label: 'Self-Hosted',
          items: [
            {
              label: 'Sentry',
              items: [
                { label: 'Install & Backup', translations: { pl: 'Instalacja i kopia zapasowa' }, link: '/solutions/self-hosted/sentry' },
                { label: 'Feature Flags', translations: { pl: 'Flagi funkcji' }, link: '/solutions/self-hosted/sentry/feature-flags' },
              ],
            },
            { label: 'Fluentd: Docker Compose', link: '/solutions/self-hosted/fluentd-docker-compose' },
          ],
        },
        {
          label: 'Pimcore',
          items: [
            { label: 'Action Argument Resolving', translations: { pl: 'Rozwiązywanie argumentów akcji' }, link: '/solutions/pimcore/action-argument-resolving' },
            { label: 'Workflow Management', translations: { pl: 'Zarządzanie przepływami pracy' }, link: '/solutions/pimcore/workflows' },
            { label: 'Tinkerwell Driver', translations: { pl: 'Sterownik Tinkerwell' }, link: '/solutions/pimcore/tinkerwell-driver' },
            { label: 'ExtJS', link: '/solutions/pimcore/ext-js' },
          ],
        },
        {
          label: 'Tools / Projects',
          translations: { pl: 'Narzędzia / projekty' },
          items: [
            { label: 'Buggregator', link: '/tools/buggregator' },
            {
              label: 'JetBrains',
              items: [
                { label: 'PhpStorm: LightEdit', link: '/tools/jet-brains/php-storm/light-edit' },
                {
                  label: 'File Watchers',
                  items: [
                    { label: 'Macro Preview', translations: { pl: 'Podgląd makr' }, link: '/tools/jet-brains/file-watchers/macro-preview' },
                    { label: 'Using NVM', translations: { pl: 'Używanie NVM' }, link: '/tools/jet-brains/file-watchers/using-nvm' },
                  ],
                },
              ],
            },
            {
              label: 'GitHub',
              items: [{ label: 'Remove failed workflows', translations: { pl: 'Usuwanie nieudanych workflow' }, link: '/tools/github/delete-failed-workflows-cli' }],
            },
            {
              label: 'Open Street Map',
              items: [
                { label: 'OSM: Cheat Sheet', translations: { pl: 'OSM: ściągawka' }, link: 'https://wiki.openstreetmap.org/wiki/User:GanderPL' },
                { label: 'JOSM: Install on Linux Mint', translations: { pl: 'JOSM: instalacja w Linux Mint' }, link: '/tools/osm/josm/install-on-linux-mint' },
              ],
            },
            { label: 'NMS Frigate Calc', translations: { pl: 'NMS: kalkulator fregat' }, link: '/tools/nms-frigate-calc' },
          ],
        },
        {
          label: 'Utils',
          translations: { pl: 'Biblioteki' },
          items: [{ label: 'List', translations: { pl: 'Lista' }, link: '/utils' }],
        },
        {
          label: 'Outdated:',
          translations: { pl: 'Nieaktualne:' },
          collapsed: true,
          items: [
            { label: 'Debian CheatSheet', translations: { pl: 'Ściągawka Debiana' }, link: '/debian-cheatsheet' },
            { label: 'Doctrine DebugStack with Symfony Console Table', translations: { pl: 'Doctrine DebugStack z tabelą Symfony Console' }, link: '/doctrine-debugstack-with-symfony-console-table' },
            { label: 'FFmpeg with NVIDIA Acceleration', translations: { pl: 'FFmpeg z akceleracją NVIDIA' }, link: '/ffmpeg-nvenc' },
            { label: 'Git tricks', translations: { pl: 'Triki w Git' }, link: '/git-tricks' },
            { label: 'Graylog Memory/Heap usage', translations: { pl: 'Zużycie pamięci/sterty przez Graylog' }, link: '/graylog-memory-heap-usage' },
            { label: 'How to connect to VPN with CLI password prompting', translations: { pl: 'Jak połączyć się z VPN, gdy CLI pyta o hasło' }, link: '/how-to-connect-to-vpn-with-cli-password-prompting' },
            { label: 'How to resolve SAOError when using create-nuxt-app', translations: { pl: 'Jak rozwiązać SAOError podczas używania create-nuxt-app' }, link: '/how-to-resolve-saoerror-when-using-create-nuxt-app' },
            { label: 'JSFiddle quick add predefined external resources', translations: { pl: 'JSFiddle: szybkie dodawanie predefiniowanych zasobów zewnętrznych' }, link: '/jsfiddle-quick-add-predefined-external-resources' },
            { label: 'JetBrains Linux .desktop file', translations: { pl: 'Plik .desktop JetBrains w Linuksie' }, link: '/jetbrains-linux-desktop-file' },
            { label: 'Linux Mint 20 NVIDIA Driver', translations: { pl: 'Sterownik NVIDIA w Linux Mint 20' }, link: '/linux-mint-20-nvidia-driver' },
            { label: 'Linux reboot to EFI', translations: { pl: 'Ponowne uruchomienie Linuksa do EFI' }, link: '/linux-reboot-to-efi' },
            { label: 'MATE Desktop Environment', translations: { pl: 'Środowisko graficzne MATE' }, link: '/mate-desktop-environment' },
            { label: 'MySQL utf8 Default Charset', translations: { pl: 'Domyślne kodowanie utf8 w MySQL' }, link: '/mysql-utf8-default-charset' },
            { label: 'PhpStorm Inotify Watches Limit', translations: { pl: 'Limit obserwacji inotify w PhpStorm' }, link: '/phpstorm-inotify-watches-limit' },
            { label: 'PhpStorm Plugins', translations: { pl: 'Wtyczki PhpStorm' }, link: '/phpstorm-plugins' },
            { label: 'RegEx change chars case', translations: { pl: 'RegEx: zmiana wielkości liter' }, link: '/regex-change-chars-case' },
            { label: 'Scanning for btrfs file systems', translations: { pl: 'Skanowanie w poszukiwaniu systemów plików btrfs' }, link: '/scanning-for-btrfs-file-systems' },
            { label: 'Set GRUB to remember recently selected os', translations: { pl: 'Ustawienie GRUB tak, by pamiętał ostatnio wybrany system' }, link: '/set-grub-to-remember-recently-selected-os' },
            { label: 'Signal Desktop Tray Icon', translations: { pl: 'Ikona Signal Desktop w zasobniku systemowym' }, link: '/signal-desktop-tray-icon' },
            { label: 'Symfony 5/6', link: '/symfony' },
            { label: 'Symfony Quirks', translations: { pl: 'Osobliwości Symfony' }, link: '/symfony-quirks' },
            { label: 'Take all registered jQuery Event Handlers', translations: { pl: 'Pobranie wszystkich zarejestrowanych obsług zdarzeń jQuery' }, link: '/take-all-registered-jquery-event-handlers' },
            { label: 'Transparent Delayed Screen Autolock', translations: { pl: 'Przezroczysta, opóźniona automatyczna blokada ekranu' }, link: '/transparent-delayed-screen-autolock' },
            { label: 'Windows 10 Auto LogIn', translations: { pl: 'Automatyczne logowanie w Windows 10' }, link: '/windows-10-auto-login' },
            { label: 'Windows: Switch Display Output using command line and hot keys', translations: { pl: 'Windows: przełączanie wyjścia obrazu z wiersza poleceń i skrótami klawiszowymi' }, link: '/windows-swich-display-output-using-command-line-and-hot-keys' },
            { label: 'dconf-tools', link: '/dconf-tools' },
            { label: 'jQuery getScript alternative', translations: { pl: 'Alternatywa dla jQuery getScript' }, link: '/jquery-getscript-alternative' },
            { label: '~/.ssh/config', link: '/ssh-config' },
          ],
        },
      ],
    }),
    // Last, so it sees the final HTML: moves the remaining inline scripts (Starlight's) into files.
    externalInlineScripts(),
  ],
});
