/**
 * Sätteri hast plugin that opens every external Markdown link in a new tab.
 *
 * It runs on each Markdown page at build time and in `astro dev`, so new
 * articles need no manual `target` attributes. It handles both forms of links:
 * - `[text](https://…)` links, which Sätteri turns into `<a>` elements,
 * - inline raw HTML anchors (`<a href="https://…">`), which stay raw nodes
 *   holding only the opening tag; an existing `target` there is kept.
 *
 * Absolute links back to gander.pl are left alone.
 */
const EXTERNAL_HREF = /^https?:\/\/(?!(?:www\.)?gander\.pl(?:[/:?#]|$))/i;
const RAW_ANCHOR = /^<a\s([^>]*)>$/i;
const RAW_HREF = /\bhref\s*=\s*["']([^"']*)["']/i;
const RAW_TARGET = /\btarget\s*=/i;
const RAW_REL = /\brel\s*=/i;

export function externalLinks() {
	return {
		name: 'external-links',
		element: {
			filter: ['a'],
			visit(node, ctx) {
				const href = node.properties?.href;
				if (typeof href !== 'string' || !EXTERNAL_HREF.test(href)) return;
				ctx.setProperty(node, 'target', '_blank');
				ctx.setProperty(node, 'rel', ['noopener']);
			},
		},
		raw(node, ctx) {
			const attributes = RAW_ANCHOR.exec(node.value.trim())?.[1];
			const href = attributes && RAW_HREF.exec(attributes)?.[1];
			if (!href || !EXTERNAL_HREF.test(href) || RAW_TARGET.test(attributes)) return;
			const rel = RAW_REL.test(attributes) ? '' : ' rel="noopener"';
			ctx.replaceNode(node, { type: 'raw', value: `<a ${attributes.trim()} target="_blank"${rel}>` });
		},
	};
}
