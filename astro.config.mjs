import { cp, readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const base = '/AIDDbrain/';
const root = fileURLToPath(new URL('./', import.meta.url));
// Publish the explainers and the wiki pages that they link to. Keep the source register private.
const publishedFolders = ['aiddbrain/explainers', 'aiddbrain/wiki'];
const contentTypes = { '.html': 'text/html; charset=utf-8', '.md': 'text/markdown; charset=utf-8' };
const dataPath = base + 'aiddbrain/';

function findPublishedFile(pathname) {
  let relative;
  try {
    relative = decodeURIComponent(pathname.slice(base.length));
  } catch {
    return null;
  }
  const file = resolve(root, relative);
  const isPublished = publishedFolders.some(folder => file.startsWith(resolve(root, folder) + sep));
  return isPublished && contentTypes[extname(file)] ? file : null;
}

// Serve the published files as the guide does, and nothing else from aiddbrain/.
async function serveProjectWiki(request, response, next) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (!pathname.startsWith(dataPath)) {
    next();
    return;
  }
  const file = findPublishedFile(pathname);
  const isFile = file && (await stat(file).catch(() => null))?.isFile();
  if (!isFile) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }
  response.writeHead(200, { 'Content-Type': contentTypes[extname(file)] });
  response.end(await readFile(file));
}

const projectWiki = {
  name: 'aiddbrain-project-wiki',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const folder of publishedFolders) {
        await cp(join(root, folder), join(fileURLToPath(dir), folder), { recursive: true });
      }
    },
  },
};

function redirectHome(request, response, next) {
  const url = new URL(request.url, 'http://localhost');
  const isHomeAlias = url.pathname === '/' || url.pathname === base.slice(0, -1);
  if (!isHomeAlias) {
    next();
    return;
  }
  response.writeHead(307, { Location: base + url.search });
  response.end();
}

export default defineConfig({
  site: 'https://aiddlabs.github.io',
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  server: { host: 'localhost' },
  integrations: [projectWiki],
  vite: {
    plugins: [{
      name: 'aiddbrain-dev-routes',
      enforce: 'post',
      configureServer(server) {
        return () => {
          // Handle local aliases and the published project files before Astro checks the project base path.
          server.middlewares.stack.unshift({ route: '', handle: redirectHome }, { route: '', handle: serveProjectWiki });
        };
      },
    }],
  },
});
