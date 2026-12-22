// Local preview server for `_site`, mounted at the production base path.
// With `--watch` (npm run dev) it rebuilds on source changes and reloads
// connected browsers through a tiny server-sent-events endpoint.
import { createServer } from 'node:http';
import { createReadStream, watch } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { spawn, spawnSync } from 'node:child_process';
import { join, resolve, extname, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(scriptDir, '..');
const outDir = join(root, '_site');
const prefix = '/less-is-more-ui';
const port = Number(process.env.PORT) || 8080;
const liveReload = process.argv.includes('--watch');
const reloadPath = `${prefix}/__reload`;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const RELOAD_SNIPPET = `<script>if (window.EventSource) { new EventSource('${reloadPath}').onmessage = function () { window.location.reload(); }; }</script>`;

const clients = new Set();

function notifyReload() {
  for (const client of clients) {
    try {
      client.write('data: reload\n\n');
    } catch (error) {
      clients.delete(client);
    }
  }
}

async function send404(response) {
  if (response.headersSent) {
    response.end();
    return;
  }
  try {
    const html = await readFile(join(outDir, '404.html'), 'utf8');
    response.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    response.end(html);
  } catch (error) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}

function runBuild() {
  return spawnSync(process.execPath, [join(scriptDir, 'build.mjs')], { cwd: root, stdio: 'inherit' });
}

if (liveReload) {
  const initial = runBuild();
  if (initial.status !== 0) process.exit(initial.status ?? 1);
}

createServer(async (request, response) => {
  const url = decodeURIComponent((request.url || '/').split('?')[0]);

  if (liveReload && url === reloadPath) {
    response.writeHead(200, {
      'content-type': 'text/event-stream',
      'cache-control': 'no-cache',
      connection: 'keep-alive',
    });
    response.write(': connected\n\n');
    clients.add(response);
    request.on('close', () => clients.delete(response));
    return;
  }

  if (url !== prefix && !url.startsWith(`${prefix}/`)) {
    response.writeHead(302, { location: `${prefix}/` });
    response.end();
    return;
  }

  const relative = url.slice(prefix.length) || '/';
  let file = resolve(outDir, `.${relative}`);

  if (file !== outDir && !file.startsWith(outDir + sep)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  try {
    const info = await stat(file);
    if (info.isDirectory()) file = join(file, 'index.html');
    await stat(file);

    if (liveReload && extname(file) === '.html') {
      const html = await readFile(file, 'utf8');
      response.writeHead(200, { 'content-type': types['.html'], 'cache-control': 'no-cache' });
      response.end(html.includes('</body>') ? html.replace('</body>', `${RELOAD_SNIPPET}\n</body>`) : html + RELOAD_SNIPPET);
      return;
    }

    const stream = createReadStream(file);
    stream.on('error', () => send404(response));
    response.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    stream.pipe(response);
  } catch (error) {
    await send404(response);
  }
}).listen(port, () => {
  console.log(`Serving _site at http://localhost:${port}${prefix}/${liveReload ? ' (live reload)' : ''}`);
});

if (liveReload) {
  const ignored = [sep + '_site' + sep, sep + '.git' + sep, sep + 'node_modules' + sep];
  const watched = new Set(['.html', '.css', '.js', '.mjs', '.md', '.json', '.jpg', '.jpeg', '.png', '.svg']);
  let timer;
  let building = false;
  let pending = false;

  const rebuild = () => {
    if (building) {
      pending = true;
      return;
    }
    building = true;
    const child = spawn(process.execPath, [join(scriptDir, 'build.mjs')], { cwd: root, stdio: 'inherit' });
    child.on('close', (code) => {
      building = false;
      if (code === 0) notifyReload();
      if (pending) {
        pending = false;
        rebuild();
      }
    });
  };

  watch(root, { recursive: true }, (event, filename) => {
    if (!filename) return;
    const full = sep + filename;
    if (ignored.some((part) => full.includes(part))) return;
    if (!watched.has(extname(filename).toLowerCase())) return;
    clearTimeout(timer);
    timer = setTimeout(rebuild, 120);
  });

  console.log('Watching for changes...');
}
