import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';

// Starlight does not localize external links, so send Polish pages to the Polish version of the OSM site.
function localizeOsmLinks(items: StarlightRouteData['sidebar']) {
    for (const item of items) {
        if (item.type === 'group') localizeOsmLinks(item.entries);
        else item.href = item.href.replace('https://openstreetmap.gander.pl/', '$&pl/');
    }
}

export const onRequest = defineRouteMiddleware(({ locals }) => {
    const { entry, locale, sidebar } = locals.starlightRoute;
    if (locale === 'pl') localizeOsmLinks(sidebar);
    // Pages with an `archived` reason in their frontmatter get a banner that says why.
    if (!entry.data.archived) return;
    const href = locale ? `/${locale}/archived` : '/archived';
    entry.data.banner = {
        content: `${locals.t('archived.banner')} ${entry.data.archived} <a href="${href}">${locals.t('archived.link')}</a>`,
    };
});
