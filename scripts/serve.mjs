// Serves the built site on this computer, the way a free static host would.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const root = join(import.meta.dirname, '..', 'out');
const port = Number(process.env.PORT ?? 4173);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.png': 'image/png', '.webp': 'image/webp',
};
if (!existsSync(root)) {
  console.error('Build the site first: npm run build');
  process.exit(1);
}
createServer((req, res) => {
  let path;
  try {
    path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  } catch {
    return res.writeHead(400).end();
  }
  let file = join(root, path);
  if (!file.startsWith(root)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/') && !path.endsWith('\\')) return res.writeHead(308, { location: `${req.url.split('?')[0]}/` }).end();
    file = join(file, 'index.html');
  }
  const found = existsSync(file) && statSync(file).isFile();
  if (!found) file = join(root, '404.html');
  res.writeHead(found ? 200 : 404, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`INQUORA: http://localhost:${port}`));
