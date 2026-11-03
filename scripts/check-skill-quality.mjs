import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const categories = ['core', 'orchestration', 'grind'];
const required = [
  'Activation', 'Required context', 'Workflow', 'Decision rules',
  'Failure modes', 'Verification', 'Output contract', 'Escalation', 'References',
];
const banned = [
  /the relevant reference/i,
  /\bTBD\b/,
  /\bTODO\b/,
  /lorem ipsum/i,
  /run the (relevant|narrowest) checks/i,
  /various/i,
];
const errors = [];
const skills = [];

for (const category of categories) {
  for (const entry of await readdir(join(root, 'skills', category), { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    const relative = `skills/${category}/${name}/SKILL.md`;
    const source = await readFile(join(root, relative), 'utf8');
    const fm = source.match(/^---\n([\s\S]*?)\n---/);
    if (!fm) { errors.push(`${relative}: missing frontmatter`); continue; }
    const description = fm[1].match(/^description:\s*(.+)$/m)?.[1]?.trim() ?? '';
    const sections = new Map();
    for (const match of source.matchAll(/^## (.+)$/gm)) sections.set(match[1].trim(), match.index);
    const bodyOf = (heading) => {
      const start = sections.get(heading);
      if (start === undefined) return '';
      const next = [...sections.values()].filter((value) => value > start).sort((a, b) => a - b)[0];
      return source.slice(start, next ?? source.length);
    };

    for (const heading of required) {
      if (!sections.has(heading)) errors.push(`${relative}: missing "## ${heading}"`);
    }
    if (description.length < 80 || description.length > 500) {
      errors.push(`${relative}: description must be 80-500 characters (got ${description.length})`);
    }
    if (!/use (when|for|before|after|during)/i.test(description)) {
      errors.push(`${relative}: description needs a positive "Use when/for" trigger`);
    }
    if (!/(do not use|don't use|not for|avoid using)/i.test(description)) {
      errors.push(`${relative}: description needs a negative trigger or exclusion`);
    }

    const activation = bodyOf('Activation');
    if (activation.split('\n').filter((line) => line.trim()).length < 3) {
      errors.push(`${relative}: Activation is too thin; add symptoms and exclusions`);
    }
    const workflowSteps = bodyOf('Workflow').match(/^\d+\.\s/gm)?.length ?? 0;
    if (workflowSteps < 4) errors.push(`${relative}: Workflow needs at least 4 numbered steps`);
    const ruleBullets = bodyOf('Decision rules').match(/^[-*]\s/gm)?.length ?? 0;
    if (ruleBullets < 4) errors.push(`${relative}: Decision rules need at least 4 bullets`);
    const failureBullets = bodyOf('Failure modes').match(/^[-*]\s/gm)?.length ?? 0;
    if (failureBullets < 3) errors.push(`${relative}: Failure modes need at least 3 bullets`);
    const verificationBullets = bodyOf('Verification').match(/^[-*]\s/gm)?.length ?? 0;
    if (verificationBullets < 3) errors.push(`${relative}: Verification needs at least 3 bullets`);
    const escalationBullets = bodyOf('Escalation').match(/^[-*]\s/gm)?.length ?? 0;
    if (escalationBullets < 2) errors.push(`${relative}: Escalation needs at least 2 bullets`);
    const outputLines = bodyOf('Output contract').split('\n').filter((line) => line.trim()).length;
    if (outputLines < 3) errors.push(`${relative}: Output contract needs named output sections`);

    const references = bodyOf('References');
    const links = [...references.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
    if (links.length === 0) errors.push(`${relative}: References needs at least one direct link`);
    for (const link of links) {
      if (link.startsWith('http')) continue;
      const target = join(root, 'skills', category, name, link);
      try {
        const text = await readFile(target, 'utf8');
        if (text.split('\n').length < 40) errors.push(`${relative}: reference ${link} is a stub`);
      } catch {
        errors.push(`${relative}: broken reference ${link}`);
      }
    }

    for (const pattern of banned) {
      if (pattern.test(source)) errors.push(`${relative}: banned filler ${pattern}`);
    }

    skills.push({
      name,
      relative,
      lines: source.split('\n'),
      description,
      decisionRules: bodyOf('Decision rules').replace(/\s+/g, ' ').trim(),
    });
  }
}

for (const a of skills) {
  for (const b of skills) {
    if (a.name >= b.name) continue;
    if (a.description === b.description) errors.push(`${a.name}/${b.name}: identical descriptions`);
    if (a.decisionRules === b.decisionRules) errors.push(`${a.name}/${b.name}: identical Decision rules`);
  }
}

const shingles = new Map();
for (const skill of skills) {
  const lines = skill.lines
    .slice(skill.lines.findIndex((line) => line.startsWith('## ')))
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && !line.startsWith('|'));
  for (let index = 0; index + 2 < lines.length; index += 1) {
    const shingle = lines.slice(index, index + 3).join(' ');
    if (shingle.length < 120) continue;
    if (!shingles.has(shingle)) shingles.set(shingle, new Set());
    shingles.get(shingle).add(skill.name);
  }
}
for (const [shingle, owners] of shingles) {
  if (owners.size > 1) errors.push(`duplicated 3-line block in ${[...owners].join(', ')}: ${shingle.slice(0, 90)}...`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Quality-checked ${skills.length} skills`);
