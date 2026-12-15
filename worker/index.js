const REPORT_URL = 'https://csp.gander.tools/';

export default {
    async fetch(request, env) {
        const response = await env.ASSETS.fetch(request);

        if (response.headers.get("Content-Type")?.includes("text/html")) {
            return await handleNonceResponse(response, new URL(request.url).hostname);
        }

        return response;
    },
};

const OWN_HOSTS = new Set(['gander.pl', 'www.gander.pl']);

// Opens every external link in a new tab: Markdown content, raw HTML,
// components and Starlight's own UI. It runs on each HTML response, so it
// needs no build step and covers new pages automatically. Absolute links back
// to gander.pl are left alone, an existing target attribute wins, and
// noopener is added to any rel value already present (such as rel="me").
class ExternalLinkHandler {
    element(element) {
        if (element.hasAttribute('target')) return;
        try {
            if (OWN_HOSTS.has(new URL(element.getAttribute('href')).hostname)) return;
        } catch {
            return;
        }
        element.setAttribute('target', '_blank');
        const rel = element.getAttribute('rel')?.trim() ?? '';
        if (!rel.split(/\s+/).includes('noopener')) {
            element.setAttribute('rel', rel ? `${rel} noopener` : 'noopener');
        }
    }
}

class NonceHandler {
    constructor(nonce) {
        this.nonce = nonce;
    }

    element(element) {
        element.setAttribute('nonce', this.nonce);
    }
}

async function handleNonceResponse(response, hostname) {
    const nonce = generateNonce();

    let newHeaders = new Headers(response.headers);
    newHeaders.set('Reporting-Endpoints', `csp-endpoint="${REPORT_URL}"`)
    newHeaders.set('Content-Security-Policy-Report-Only', `default-src 'self'; script-src 'self' 'unsafe-inline' 'nonce-${nonce}' 'strict-dynamic' 'wasm-unsafe-eval' http: https:; img-src 'self' data: https://raw.githubusercontent.com; frame-src https://suno.com; object-src 'none'; base-uri 'none'; connect-src 'self' https://mws03-53341.wykr.es/ https://medama.gander.tools/ https://gateway.umami.is/; style-src 'self' 'unsafe-inline' 'nonce-${nonce}'; style-src-attr 'unsafe-inline'; require-trusted-types-for 'script'; report-to csp-endpoint; report-uri ${REPORT_URL}`);

    const rewriter = new HTMLRewriter();

    // The Medama tracker and the session recorder have no domain filter, so previews and other hosts do not get them at all.
    if (!OWN_HOSTS.has(hostname)) {
        rewriter.on('script[src^="https://medama.gander.tools/"], script[src^="https://mws03-53341.wykr.es/"]', { element: (element) => element.remove() });
    }

    return rewriter
        .on('script, style, link[rel="stylesheet"], link[rel="manifest"]', new NonceHandler(nonce))
        .on('a[href^="http://"], a[href^="https://"]', new ExternalLinkHandler())
        .transform(new Response(response.body, {
            headers: newHeaders,
            status: response.status,
            statusText: response.statusText,
        }));
}

function generateNonce() {
    return crypto.randomUUID();
}
