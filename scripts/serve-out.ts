// Tiny static server for out/ that mimics a Workers static-assets Worker with assets.base_path "/blog/ai",
// html_handling "auto-trailing-slash" and not_found_handling "404-page".
// Used by Playwright and local preview (wrangler dev needs workerd, which does not run on every host).
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const BASE_PATH = '/blog/ai';
const root = resolve(process.cwd(), process.argv[2] ?? 'out');
const port = Number(process.env.PORT ?? 4324);

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
  '.woff2': 'font/woff2',
  '.map': 'application/json',
};

function isFile(path: string): boolean {
  return existsSync(path) && statSync(path).isFile();
}

function send(res: import('node:http').ServerResponse, path: string, status = 200): void {
  res.writeHead(status, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
}

if (!existsSync(root)) {
  console.error(`Missing ${root}. Run pnpm build first.`);
  process.exit(1);
}

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const full = decodeURIComponent(url.pathname);
  if (full === BASE_PATH) {
    res.writeHead(307, { location: `${BASE_PATH}/${url.search}` }).end();
    return;
  }
  if (!full.startsWith(`${BASE_PATH}/`)) {
    res.writeHead(404, { 'content-type': 'text/plain' }).end('Outside /blog/ai/');
    return;
  }
  const pathname = full.slice(BASE_PATH.length);
  const target = normalize(join(root, pathname));
  if (!target.startsWith(root)) {
    res.writeHead(400).end('Bad path');
    return;
  }
  if (pathname.endsWith('/') && isFile(join(target, 'index.html'))) {
    send(res, join(target, 'index.html'));
    return;
  }
  if (isFile(target)) {
    send(res, target);
    return;
  }
  if (!pathname.endsWith('/') && isFile(join(target, 'index.html'))) {
    res.writeHead(307, { location: `${full}/${url.search}` }).end();
    return;
  }
  if (isFile(`${target}.html`)) {
    send(res, `${target}.html`);
    return;
  }
  send(res, join(root, '404.html'), 404);
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving ${root} at http://127.0.0.1:${port}${BASE_PATH}/`);
});
