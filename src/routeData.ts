import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// Pages with an `archived` reason in their frontmatter get a banner that says why.
export const onRequest = defineRouteMiddleware(({ locals }) => {
    const { entry, locale } = locals.starlightRoute;
    if (!entry.data.archived) return;
    const href = locale ? `/${locale}/archived` : '/archived';
    entry.data.banner = {
        content: `${locals.t('archived.banner')} ${entry.data.archived} <a href="${href}">${locals.t('archived.link')}</a>`,
    };
});
