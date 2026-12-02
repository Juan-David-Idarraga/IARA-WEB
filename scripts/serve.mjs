import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { folderImages } from './folder-images.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const allowed = ['/index.html', '/src/', '/images/'];

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const route = pathname === '/' ? '/index.html' : pathname;
    if (route === '/images/folders.json') {
      response.writeHead(200, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store' });
      response.end(JSON.stringify(await folderImages(path.join(root, 'public'))));
      return;
    }
    if (!allowed.some((prefix) => prefix.endsWith('/') ? route.startsWith(prefix) : route === prefix)) {
      response.writeHead(404).end('No encontrado');
      return;
    }
    const base = route.startsWith('/images/') ? path.join(root, 'public') : root;
    const file = path.resolve(base, `.${route}`);
    const relative = path.relative(base, file);
    if (relative.startsWith('..') || path.isAbsolute(relative) || !(await stat(file)).isFile()) {
      response.writeHead(404).end('No encontrado');
      return;
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    response.end(await readFile(file));
  } catch {
    response.writeHead(404).end('No encontrado');
  }
});

server.listen(port, '127.0.0.1', () => console.log(`Local: http://localhost:${port}`));
