<?xml version="1.0" encoding="UTF-8"?>
<!--
  Browser view of /rss.xml. Feed readers ignore this file; browsers that support
  XSLT render the feed as a page instead of raw XML.
  Colors follow Starlight's default palette (src/styles/custom.css only adds the
  external link icon), in both light and dark mode. No scripts, no external assets.
-->
<xsl:stylesheet version="1.0"
	xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
	xmlns:atom="http://www.w3.org/2005/Atom"
	exclude-result-prefixes="atom">

	<xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat"/>

	<xsl:template match="/">
		<html lang="en">
			<head>
				<meta charset="utf-8"/>
				<meta name="viewport" content="width=device-width, initial-scale=1"/>
				<meta name="robots" content="noindex, follow"/>
				<title><xsl:value-of select="/rss/channel/title"/> · RSS feed</title>
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"/>
				<style>
					:root {
						color-scheme: light dark;
						--bg: hsl(0, 0%, 100%);
						--bg-card: hsl(224, 19%, 97%);
						--text: hsl(224, 10%, 23%);
						--text-strong: hsl(224, 10%, 10%);
						--text-muted: hsl(224, 7%, 36%);
						--accent: hsl(234, 90%, 60%);
						--accent-text: hsl(234, 80%, 30%);
						--accent-low: hsl(234, 88%, 90%);
						--hairline: hsl(224, 20%, 94%);
						--font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans',
							Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
						--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono',
							'Courier New', monospace;
					}
					@media (prefers-color-scheme: dark) {
						:root {
							--bg: hsl(224, 10%, 10%);
							--bg-card: hsl(224, 14%, 16%);
							--text: hsl(224, 6%, 77%);
							--text-strong: hsl(0, 0%, 100%);
							--text-muted: hsl(224, 6%, 56%);
							--accent: hsl(224, 100%, 60%);
							--accent-text: hsl(224, 100%, 85%);
							--accent-low: hsl(224, 54%, 20%);
							--hairline: hsl(224, 10%, 23%);
						}
					}
					* { box-sizing: border-box; }
					body {
						margin: 0;
						background: var(--bg);
						color: var(--text);
						font-family: var(--font);
						font-size: 1rem;
						line-height: 1.75;
					}
					a { color: var(--accent-text); }
					a:hover { color: var(--text-strong); }
					.wrap { max-width: 45rem; margin: 0 auto; padding: 0 1rem 3rem; }
					header.site {
						border-bottom: 1px solid var(--hairline);
						margin-bottom: 2rem;
					}
					header.site .wrap {
						display: flex;
						align-items: center;
						gap: 0.75rem;
						padding-top: 0.75rem;
						padding-bottom: 0.75rem;
					}
					header.site a {
						display: flex;
						align-items: center;
						gap: 0.5rem;
						color: var(--text-strong);
						font-weight: 600;
						font-size: 1.25rem;
						text-decoration: none;
					}
					header.site img { width: 2rem; height: 2rem; }
					.notice {
						background: var(--accent-low);
						border-inline-start: 0.25rem solid var(--accent);
						color: var(--text-strong);
						padding: 1rem 1.25rem;
						margin-bottom: 2rem;
					}
					.notice p { margin: 0; }
					.notice p + p { margin-top: 0.5rem; }
					.notice code {
						font-family: var(--font-mono);
						font-size: 0.875rem;
						word-break: break-all;
					}
					h1 {
						color: var(--text-strong);
						font-size: 2.1875rem;
						line-height: 1.2;
						margin: 0 0 0.5rem;
					}
					.lead { color: var(--text-muted); font-size: 1.125rem; margin: 0 0 2rem; }
					ol.items { list-style: none; margin: 0; padding: 0; }
					ol.items li {
						background: var(--bg-card);
						border: 1px solid var(--hairline);
						padding: 1rem 1.25rem;
						margin-bottom: 1rem;
					}
					ol.items h2 {
						font-size: 1.25rem;
						line-height: 1.2;
						margin: 0 0 0.25rem;
					}
					ol.items h2 a { color: var(--text-strong); text-decoration: none; }
					ol.items h2 a:hover { color: var(--accent-text); text-decoration: underline; }
					.meta { color: var(--text-muted); font-size: 0.8125rem; margin: 0 0 0.5rem; }
					.tag {
						display: inline-block;
						margin-inline-start: 0.5rem;
						padding: 0 0.5rem;
						border: 1px solid var(--accent);
						border-radius: 1rem;
						color: var(--accent-text);
					}
					ol.items p.desc { margin: 0; }
					footer { color: var(--text-muted); font-size: 0.8125rem; margin-top: 2rem; }
				</style>
			</head>
			<body>
				<header class="site">
					<div class="wrap">
						<a href="{/rss/channel/link}">
							<img src="/android-chrome-192x192.png" alt="" width="32" height="32"/>
							<xsl:value-of select="/rss/channel/title"/>
						</a>
					</div>
				</header>
				<main class="wrap">
					<div class="notice">
						<p><strong>This is an RSS feed.</strong> Copy the address below into your feed reader to get new articles as they are published.</p>
						<p><code><xsl:value-of select="/rss/channel/atom:link[@rel='self']/@href"/></code></p>
					</div>
					<h1><xsl:value-of select="/rss/channel/title"/></h1>
					<p class="lead"><xsl:value-of select="/rss/channel/description"/></p>
					<ol class="items">
						<xsl:apply-templates select="/rss/channel/item"/>
					</ol>
					<footer>
						<p><a href="{/rss/channel/link}">Back to the site</a></p>
					</footer>
				</main>
			</body>
		</html>
	</xsl:template>

	<xsl:template match="item">
		<li>
			<h2><a href="{link}"><xsl:value-of select="title"/></a></h2>
			<p class="meta">
				<!-- RFC 822 date, e.g. "Tue, 01 Dec 2026 10:00:00 GMT": show "01 Dec 2026". -->
				<time><xsl:value-of select="substring(pubDate, 6, 11)"/></time>
				<xsl:for-each select="category">
					<span class="tag"><xsl:value-of select="."/></span>
				</xsl:for-each>
			</p>
			<xsl:if test="description">
				<p class="desc"><xsl:value-of select="description"/></p>
			</xsl:if>
		</li>
	</xsl:template>
</xsl:stylesheet>
