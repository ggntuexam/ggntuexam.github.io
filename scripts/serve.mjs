import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { replaceAppAssets } from './build.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const portArgument = process.argv.indexOf('--port');
const port = Number(
  portArgument === -1 ? process.env.PORT || 4173 : process.argv[portArgument + 1],
);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const file = resolve(root, '.' + pathname);
    const isPrivate = pathname
      .split('/')
      .some((part) => part.startsWith('.') || part === 'node_modules');
    if ((file !== root && !file.startsWith(root + sep)) || isPrivate) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    const target = (await stat(file)).isDirectory() ? resolve(file, 'index.html') : file;
    let content = await readFile(target);
    if (target === resolve(root, 'index.html')) {
      content = replaceAppAssets(content.toString(), {
        script: 'src/main.js',
        stylesheet: 'styles/main.css',
      });
    }
    response.writeHead(200, {
      'Content-Type': types[extname(target)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch (error) {
    response.writeHead(error.code === 'ENOENT' ? 404 : 400).end('Not found');
  }
});

server.on('error', (error) => {
  console.error(
    error.code === 'EADDRINUSE'
      ? `Port ${port} is busy. Use npm run dev -- --port 4174.`
      : error.message,
  );
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log(`GGNTU Exam: http://127.0.0.1:${port}`));

process.on('SIGINT', () => server.close());
process.on('SIGTERM', () => server.close());
