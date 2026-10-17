// Serves the static export in out/ for local previews and Playwright.
// Usage: node scripts/serve-out.mjs [--port 3000]
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const portFlag = process.argv.indexOf('--port');
const port = Number(portFlag > -1 ? process.argv[portFlag + 1] : process.env.PORT ?? 3000);
const root = path.resolve('out');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

async function resolveFile(urlPath) {
  const file = path.join(root, decodeURIComponent(urlPath));
  if (file !== root && !file.startsWith(root + path.sep)) return null;
  try {
    return (await stat(file)).isDirectory() ? path.join(file, 'index.html') : file;
  } catch {
    return path.extname(file) ? file : `${file}.html`;
  }
}

http
  .createServer(async (req, res) => {
    const file = await resolveFile(new URL(req.url ?? '/', 'http://localhost').pathname);
    try {
      if (!file) throw new Error('outside root');
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      const body = await readFile(path.join(root, '404.html')).catch(() => 'Not found');
      res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
      res.end(body);
    }
  })
  .listen(port, '127.0.0.1', () => console.log(`Serving out/ at http://127.0.0.1:${port}`));
