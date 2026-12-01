/**
 * Sätteri hast plugin that opens every external Markdown link in a new tab.
 *
 * It runs on each Markdown page at build time and in `astro dev`, so new
 * articles need no manual `target` attributes. It handles both forms of links:
 * - `[text](https://…)` links, which Sätteri turns into `<a>` elements,
 * - raw HTML anchors (`<a href="https://…">`), inline or inside an HTML block,
 *   which stay raw nodes; an existing `target` there is kept.
 *
 * Absolute links back to gander.pl are left alone.
 */
const EXTERNAL_HREF = /^https?:\/\/(?!(?:www\.)?gander\.pl(?:[/:?#]|$))/i;
const RAW_ANCHOR_TAG = /<a\s([^>]*)>/gi;
const RAW_HREF = /\bhref\s*=\s*["']([^"']*)["']/i;
const RAW_TARGET = /\btarget\s*=/i;
const RAW_REL = /\brel\s*=/i;

/** Adds target and rel to every external `<a …>` opening tag in a raw HTML string. */
function addTargetToRawAnchors(html) {
	return html.replace(RAW_ANCHOR_TAG, (tag, attributes) => {
		const href = RAW_HREF.exec(attributes)?.[1];
		if (!href || !EXTERNAL_HREF.test(href) || RAW_TARGET.test(attributes)) return tag;
		const rel = RAW_REL.test(attributes) ? '' : ' rel="noopener"';
		return `<a ${attributes.trim()} target="_blank"${rel}>`;
	});
}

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
			const html = addTargetToRawAnchors(node.value);
			if (html !== node.value) ctx.replaceNode(node, { type: 'raw', value: html });
		},
	};
}
