import assert from 'node:assert/strict';
import config from '../astro.config.mjs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const home = new URL('/AIDDbrain/', 'https://aiddlabs.github.io');
const repository = 'https://github.com/AIDDlabs/AIDDbrain';
const filePrefix = repository + '/blob/main/';
const aiddbook = 'https://aiddlabs.github.io/AIDDbook/';
const organization = 'https://github.com/AIDDlabs';
const references = [
  'skills/ingest-source/SKILL.md',
  'skills/scan-sources/SKILL.md',
  'skills/answer-from-wiki/SKILL.md',
  'docs/product.brief.md',
  'docs/tech.blueprint.md',
  'docs/glossary.md',
  'docs/data-model.md',
  'docs/process.playbook.md',
  'ROADMAP.md',
];

assert.equal(new URL(config.base, config.site).href, home.href);
assert.ok(await Bun.file(new URL('.nojekyll', dist)).exists(), 'Missing .nojekyll');

const html = await Bun.file(new URL('index.html', dist)).text();
const links = [];
const ids = new Set();

await new HTMLRewriter()
  .on('[id]', {
    element(element) {
      ids.add(element.getAttribute('id'));
    },
  })
  .on('a[href]', {
    element(element) {
      links.push(element.getAttribute('href'));
    },
  })
  .transform(new Response(html))
  .text();

assert.match(html, /<title>AIDDbrain · Public guide<\/title>/);
assert.match(html, /Build a wiki from project documents/);
assert.match(html, /21 days/);
assert.deepEqual(links, [
  home.pathname, '#example', '#documentation', repository, '#example',
  ...references.map(path => filePrefix + path), aiddbook, organization,
]);

for (const link of links.filter(link => link.startsWith('#'))) {
  assert.ok(ids.has(link.slice(1)), `Missing target for ${link}`);
}

for (const path of references) {
  assert.ok(await Bun.file(new URL(path, root)).exists(), `Missing document ${path}`);
}

console.log('Verified the public guide, base path, document links, and .nojekyll.');
