// Check that public/llms.txt follows the llms.txt format and that each link has a target.
// Run it after the build. It also checks that the file lists each skill and each skill script.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const raw = 'https://raw.githubusercontent.com/AIDDlabs/AIDDbrain/main/';
const site = 'https://aiddlabs.github.io/AIDDbrain/';
const lines = readFileSync('public/llms.txt', 'utf8').split(/\r?\n/);
const tracked = new Set(execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n'));
const errors = [];

const hasHeading = lines[0].startsWith('# ');
if (!hasHeading) errors.push('The first line must be a level 1 heading.');
const summary = lines.slice(1).find(line => line.trim());
const hasSummary = summary?.startsWith('> ');
if (!hasSummary) errors.push('A "> " summary must follow the heading.');

const links = [...lines.join('\n').matchAll(/\]\((https?:[^)]+)\)/g)].map(match => match[1]);
for (const link of links) {
  if (link.startsWith(raw)) {
    const isTracked = tracked.has(link.slice(raw.length));
    if (!isTracked) errors.push('No repository file for ' + link);
  } else if (link.startsWith(site)) {
    const page = link.slice(site.length);
    const built = existsSync('dist/' + page + (page === '' || page.endsWith('/') ? 'index.html' : ''));
    if (!built) errors.push('No built page for ' + link);
  } else {
    errors.push('Unknown link target: ' + link);
  }
}

for (const skill of readdirSync('skills')) {
  const scripts = readdirSync('skills/' + skill + '/scripts').filter(name => name.endsWith('.ts') && !name.endsWith('.test.ts'));
  for (const path of ['skills/' + skill + '/SKILL.md', ...scripts.map(name => 'skills/' + skill + '/scripts/' + name)]) {
    const listed = links.includes(raw + path);
    if (!listed) errors.push('Missing link for ' + path);
  }
}

if (errors.length) {
  console.error('public/llms.txt:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`Verified llms.txt: ${links.length} links with targets, and each skill and script.`);
