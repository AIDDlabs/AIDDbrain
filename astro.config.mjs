import { defineConfig } from 'astro/config';

const base = '/AIDDbrain/';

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
  vite: {
    plugins: [{
      name: 'aiddbrain-home-redirect',
      enforce: 'post',
      configureServer(server) {
        return () => {
          // Handle local aliases before Astro checks the project base path.
          server.middlewares.stack.unshift({ route: '', handle: redirectHome });
        };
      },
    }],
  },
});
