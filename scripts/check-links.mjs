import { readdir, readFile, access } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const required = [
  'README.md', 'AGENTS.md', 'sources.json',
  'references/skill-quality-standard.md', 'references/progressive-disclosure.md',
  'playbooks/feature-delivery.md',
];
const errors = [];
const markdown = [];

async function walk(directory) {
  for (const entry of await readdir(join(root, directory), { withFileTypes: true })) {
    const relative = `${directory}/${entry.name}`;
    if (entry.isDirectory()) await walk(relative);
    else if (entry.name.endsWith('.md')) markdown.push(relative);
  }
}

for (const file of required) {
  try { await access(join(root, file)); }
  catch { errors.push(`${file}: required file is missing`); }
}

for (const directory of ['references', 'playbooks', 'templates', 'examples']) await walk(directory);
markdown.push('README.md', 'AGENTS.md');

for (const file of markdown) {
  const source = await readFile(join(root, file), 'utf8');
  for (const match of source.matchAll(/\]\(([^)]+)\)/g)) {
    const target = match[1];
    if (target.startsWith('http') || target.startsWith('#') || target.startsWith('mailto:')) continue;
    const [path] = target.split('#');
    const resolved = resolve(root, dirname(file), path);
    if (!resolved.startsWith(root)) errors.push(`${file}: link escapes repository ${target}`);
    else await access(resolved).catch(() => errors.push(`${file}: broken link ${target}`));
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Checked ${markdown.length} markdown files and ${required.length} required project files`);
