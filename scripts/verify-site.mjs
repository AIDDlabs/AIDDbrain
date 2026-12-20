import assert from 'node:assert/strict';
import config from '../astro.config.mjs';
import { documentationGroups } from '../src/documentation-catalog.ts';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const home = new URL('/AIDDbrain/', 'https://aiddlabs.github.io');
const example = new URL('example/', home);
const documentation = new URL('documentation/', home);
const howItWorks = new URL('how-it-works/', home);
const repository = 'https://github.com/AIDDlabs/AIDDbrain';
const filePrefix = repository + '/blob/main/';
const aiddbook = 'https://aiddlabs.github.io/AIDDbook/';
const organization = 'https://github.com/AIDDlabs';
const skills = [
  'skills/ingest-source/SKILL.md',
  'skills/scan-sources/SKILL.md',
  'skills/answer-from-wiki/SKILL.md',
  'skills/review-wiki/SKILL.md',
];
const references = documentationGroups.flatMap(({ documents }) => documents.map(({ path }) => path));
const header = ['#main-content', home.pathname, organization, home.pathname, documentation.pathname, howItWorks.pathname, example.pathname];
const footer = [
  'https://albertobasalo.dev', repository, organization, 'https://www.linkedin.com/in/albertobasalo/',
  'https://x.com/albertobasalo', 'https://aicode.academy', 'https://aiddbot.com',
];

async function readPage(file) {
  const html = await Bun.file(new URL(file, dist)).text();
  const links = [];
  const active = [];
  const icons = [];
  const logos = [];
  const ids = new Set();
  const summaries = [];

  await new HTMLRewriter()
    .on('link[rel="icon"][type="image/png"]', {
      element(element) {
        icons.push(element.getAttribute('href'));
      },
    })
    .on('header .brand img', {
      element(element) {
        logos.push(element.getAttribute('src'));
      },
    })
    .on('[id]', {
      element(element) {
        ids.add(element.getAttribute('id'));
      },
    })
    .on('a[href]', {
      element(element) {
        const href = element.getAttribute('href');
        const destination = new URL(href, home);
        const isExternal = destination.origin !== home.origin || !destination.pathname.startsWith(home.pathname);
        assert.equal(element.getAttribute('target'), isExternal ? '_blank' : null, href);
        if (isExternal) {
          const rel = element.getAttribute('rel') ?? '';
          assert.ok(rel.split(/\s+/).includes('noopener'), href);
        }
        links.push(href);
      },
    })
    .on('nav a[aria-current="page"]', {
      element(element) {
        active.push(element.getAttribute('href'));
      },
    })
    .on('.directory .summary', {
      text(chunk) {
        summaries.push(chunk.text);
      },
    })
    .transform(new Response(html))
    .text();

  assert.match(html, /<html lang="en" data-theme="light">/);
  assert.match(html, /<button id="theme"[^>]*>Dark theme<\/button>/);
  assert.deepEqual(icons, [new URL('favicon.png', home).pathname]);
  assert.deepEqual(logos, icons);
  assert.ok(ids.has('main-content'), 'Missing skip link destination');
  return { html, links, active, ids, summaries };
}

assert.equal(new URL(config.base, config.site).href, home.href);
assert.ok(await Bun.file(new URL('.nojekyll', dist)).exists(), 'Missing .nojekyll');

assert.ok(await Bun.file(new URL('favicon.png', dist)).exists(), 'Missing favicon');
assert.ok(await Bun.file(new URL('llms.txt', dist)).exists(), 'Missing llms.txt');
assert.ok(references.length > 0, 'Missing documentation references');
assert.equal(new Set(references).size, references.length, 'Duplicate documentation references');

const cover = await readPage('index.html');
assert.match(cover.html, /<title>AIDDbrain · Public guide<\/title>/);
assert.match(cover.html, /Build a wiki from project documents/);
assert.ok(cover.ids.has('example'), 'Missing example on the home page');
assert.match(cover.html, /<strong>Review<\/strong>/);
assert.deepEqual(cover.active, [home.pathname]);
assert.deepEqual(cover.links, [
  ...header, example.pathname, example.pathname, howItWorks.pathname, documentation.pathname, ...footer,
]);

const walkthrough = await readPage('example/index.html');
assert.match(walkthrough.html, /<title>AIDDbrain · Example<\/title>/);
assert.match(walkthrough.html, /21 days/);
assert.match(walkthrough.html, /<code>replaces<\/code>/);
assert.deepEqual(walkthrough.active, [example.pathname]);
assert.deepEqual(walkthrough.links, [...header, ...skills.map(path => filePrefix + path), howItWorks.pathname, ...footer]);

const model = await readPage('how-it-works/index.html');
assert.match(model.html, /<title>AIDDbrain · How it works<\/title>/);
assert.deepEqual(model.active, [howItWorks.pathname]);
for (const id of ['data', 'lifecycle', 'skills', 'rules']) assert.ok(model.ids.has(id), `Missing section ${id}`);
for (const status of ['Draft', 'Active', 'Closed', 'Removed']) assert.match(model.html, new RegExp(`<strong>${status}</strong>`));
const skillOrder = ['ingest-source', 'scan-sources', 'review-wiki', 'explain-topic', 'answer-from-wiki'].map(name => filePrefix + 'skills/' + name + '/SKILL.md');
assert.deepEqual(model.links, [...header, ...skillOrder, example.pathname, documentation.pathname, ...footer]);

const documents = await readPage('documentation/index.html');
assert.match(documents.html, /<title>AIDDbrain · Documentation<\/title>/);
assert.deepEqual(documents.active, [documentation.pathname]);
assert.deepEqual(documents.links, [
  ...header, ...references.map(path => filePrefix + path), aiddbook, ...footer,
]);
assert.equal(documents.summaries.filter(text => text.trim()).length, references.length);

for (const path of [...skills, ...references]) {
  assert.ok(await Bun.file(new URL(path, root)).exists(), `Missing document ${path}`);
}

console.log('Verified the home, example, how it works, and documentation pages, navigation, summaries, links, and .nojekyll.');
