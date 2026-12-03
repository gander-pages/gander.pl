import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

// Low-cardinality topic sent to Medama as a page event property.
const topics = [
    'database',
    'devops',
    'docker',
    'frontend',
    'games',
    'git',
    'home',
    'javascript',
    'jetbrains',
    'linux',
    'misc',
    'osm',
    'php',
    'pimcore',
    'self-hosted',
    'services',
    'symfony',
    'windows',
] as const;

export const collections = {
    docs: defineCollection({
        loader: docsLoader(),
        // `archived` holds the reason; it drives the banner (src/routeData.ts) and the /archived list.
        schema: docsSchema({ extend: z.object({ topic: z.enum(topics).optional(), archived: z.string().optional() }) }),
    }),
    // UI strings per locale (src/content/i18n/<lang>.json), including our own component keys.
    i18n: defineCollection({
        loader: i18nLoader(),
        schema: i18nSchema({
            extend: z
                .object({
                    'privacyNotice.label': z.string(),
                    'privacyNotice.text': z.string(),
                    'archived.banner': z.string(),
                    'archived.link': z.string(),
                    'blueskyQr.follow': z.string(),
                    'blueskyQr.alt': z.string(),
                })
                .partial(),
        }),
    }),
};
