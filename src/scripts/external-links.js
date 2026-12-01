// Opens every external link on the page in a new tab: Markdown content, raw
// HTML, components and Starlight's own UI. It runs in the browser once the
// document is parsed, so links get their target only when JavaScript runs.
// Absolute links back to gander.pl are left alone, and an existing target wins.
document.addEventListener('DOMContentLoaded', () => {
	for (const link of document.querySelectorAll('a[href^="http://"], a[href^="https://"]')) {
		if (link.hostname === 'gander.pl' || link.hostname === 'www.gander.pl' || link.hasAttribute('target')) continue;
		link.target = '_blank';
		if (!link.rel) link.rel = 'noopener';
	}
});
