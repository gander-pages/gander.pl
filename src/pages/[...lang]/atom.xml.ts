import type { APIContext } from 'astro';
import { xmlFeed } from '../../feeds';

export { getStaticPaths } from '../../feeds';

export const GET = ({ params, site }: APIContext) => xmlFeed('atom', params.lang, site!);
