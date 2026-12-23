// Serves site/ from the main branch of the public GitHub repository, so every push updates the page.
const SRC = 'https://raw.githubusercontent.com/maciekkoz-PL/strona-instagram-gabbyscreativehouse/main/site';
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8' };
export default {
  async fetch(req) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    let path = new URL(req.url).pathname;
    if (path.endsWith('/')) path += 'index.html';
    const type = TYPES[path.split('.').pop()];
    if (!type || path.includes('..')) return new Response('Not found', { status: 404 });
    const media = /\.(webp|jpg|png|woff2)$/.test(path);
    const r = await fetch(SRC + path, { cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': media ? 3600 : 60, '400-599': 0 } } });
    if (!r.ok) return new Response(r.status === 404 ? 'Not found' : 'Temporarily unavailable', { status: r.status === 404 ? 404 : 502 });
    return new Response(r.body, { headers: { 'content-type': type, 'cache-control': `public, max-age=${media ? 3600 : 60}`, 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex' } });
  }
};
