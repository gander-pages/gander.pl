import type { APIContext } from 'astro';
import { getFeed } from '../../feeds';

export { getStaticPaths } from '../../feeds';

// JSON Feed 1.1 by hand: `feed` only emits version 1.0.
export async function GET({ params, site }: APIContext) {
    const { title, description, language, home, urls, items } = await getFeed(params.lang, site!);
    return Response.json({
        version: 'https://jsonfeed.org/version/1.1',
        title,
        description,
        language,
        home_page_url: home,
        feed_url: urls.json,
        authors: [{ name: 'Gander', url: site!.href }],
        items: items.map((item) => ({
            id: item.link,
            url: item.link,
            title: item.title,
            content_text: item.description,
            summary: item.description,
            date_published: item.date.toISOString(),
            tags: item.topic ? [item.topic] : undefined,
        })),
    });
}
