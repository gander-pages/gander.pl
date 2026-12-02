import { execFileSync } from 'node:child_process';
import { getCollection, type CollectionEntry } from 'astro:content';
import { Feed } from 'feed';

// Only the maintained article sections go into the feeds; legacy root pages are under content review.
const ARTICLE_SECTIONS = ['articles/', 'solutions/', 'tools/'];

// Absolute path, so the build does not run whatever `git` comes first on PATH.
const GIT = '/usr/bin/git';

const TITLE = 'Gander Site';
const DESCRIPTIONS = { en: 'Code solutions, tips and tricks.', pl: 'Rozwiązania w kodzie, porady i triki.' };

/** One feed per language and format. `lang` is the URL prefix: none for English, `pl` for Polish. */
export function getStaticPaths() {
    return [{ params: { lang: undefined } }, { params: { lang: 'pl' } }];
}

export function feedPaths(lang?: string) {
    const base = lang === 'pl' ? '/pl' : '';
    return { rss: `${base}/rss.xml`, atom: `${base}/atom.xml`, json: `${base}/feed.json` };
}

/**
 * Publication date = author date of the commit that added the file (following renames).
 * Needs full git history (`npm run build:shallow` unshallows the clone on Cloudflare).
 * Falls back to the `lastUpdated` frontmatter date when git history is unavailable.
 */
function getPubDate({ filePath, data }: CollectionEntry<'docs'>): Date | undefined {
    if (filePath) {
        try {
            const dates = execFileSync(GIT, ['log', '--follow', '--diff-filter=A', '--format=%aI', '--', filePath], {
                encoding: 'utf8',
                stdio: ['ignore', 'pipe', 'ignore'],
            }).trim().split('\n').filter(Boolean);
            if (dates.length > 0) return new Date(dates[dates.length - 1]);
        } catch {
            // Git not available: use the fallback below.
        }
    }
    return data.lastUpdated instanceof Date ? data.lastUpdated : undefined;
}

/** Channel metadata and articles shared by all three formats, newest first. */
export async function getFeed(lang: string | undefined, site: URL) {
    const language = lang === 'pl' ? 'pl' : 'en';
    const prefix = lang ? `${lang}/` : '';
    const docs = await getCollection('docs');
    const byId = new Map(docs.map((entry) => [entry.id, entry]));
    const url = (path: string) => new URL(path, site).href;

    const items = docs
        .filter(({ id, data }) => !data.draft && ARTICLE_SECTIONS.some((section) => id.startsWith(prefix + section)))
        .flatMap((entry) => {
            const { id, filePath, data } = entry;
            if (!data.description) throw new Error(`Feed article without a description: ${filePath ?? id}`);
            // A translation carries the date of its English original.
            const date = getPubDate(byId.get(id.slice(prefix.length)) ?? entry);
            if (!date) return [];
            return [{ title: data.title, description: data.description, date, link: url(`/${id}`), topic: data.topic }];
        })
        .sort((a, b) => b.date.getTime() - a.date.getTime());

    const paths = feedPaths(lang);
    return {
        title: TITLE,
        description: DESCRIPTIONS[language],
        language,
        home: url(lang ? `/${lang}` : '/'),
        urls: { rss: url(paths.rss), atom: url(paths.atom), json: url(paths.json) },
        items,
    };
}

// Atom text from `feed` is typed as HTML.
const escapeHtml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

/** RSS 2.0 or Atom 1.0 document. */
export async function xmlFeed(format: 'rss' | 'atom', lang: string | undefined, site: URL) {
    const { title, description, language, home, urls, items } = await getFeed(lang, site);
    const feed = new Feed({
        id: home,
        link: home,
        title,
        description,
        language,
        feedLinks: { rss: urls.rss, atom: urls.atom },
        author: { name: 'Gander', link: site.href },
        // Newest article, not the build time, so an unchanged feed stays byte-identical.
        updated: items[0]?.date,
        generator: false,
    });
    const text = format === 'atom' ? escapeHtml : (value: string) => value;
    for (const item of items) {
        // No `id`: both formats then use the link, which keeps the existing RSS guid.
        feed.addItem({
            title: text(item.title),
            description: text(item.description),
            link: item.link,
            date: item.date,
            category: item.topic ? [{ name: item.topic, term: item.topic }] : undefined,
        });
    }
    return new Response(format === 'rss' ? feed.rss2() : feed.atom1(), {
        headers: { 'Content-Type': `application/${format}+xml; charset=utf-8` },
    });
}
