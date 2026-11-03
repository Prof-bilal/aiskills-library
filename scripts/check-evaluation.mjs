import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const index = JSON.parse(await readFile(join(root, 'skills-index.json'), 'utf8'));
const available = new Set(index.skills.map((skill) => skill.name));
const suite = JSON.parse(await readFile(join(root, 'evaluation-cases.json'), 'utf8'));
const errors = [];
const seen = new Set();
const covered = new Set();

if (suite.schemaVersion !== 2) errors.push('evaluation-cases.json: schemaVersion must be 2');
if (!Array.isArray(suite.cases) || suite.cases.length < 20) {
  errors.push('evaluation-cases.json: expected at least 20 behavioral cases');
}

for (const testCase of suite.cases ?? []) {
  const label = testCase.id || '<missing-id>';
  if (!testCase.id) errors.push('case without id');
  else if (seen.has(testCase.id)) errors.push(`${label}: duplicate id`);
  seen.add(testCase.id);
  if (typeof testCase.prompt !== 'string' || testCase.prompt.length < 10) {
    errors.push(`${label}: prompt is missing or too short`);
  }
  if (!Array.isArray(testCase.expectedSkills) || testCase.expectedSkills.length === 0) {
    errors.push(`${label}: expectedSkills must be a non-empty array`);
  }
  for (const skill of testCase.expectedSkills ?? []) {
    if (!available.has(skill)) errors.push(`${label}: missing skill ${skill}`);
    covered.add(skill);
  }
  if (!Array.isArray(testCase.forbiddenSkills)) {
    errors.push(`${label}: forbiddenSkills must be an array`);
  }
  for (const skill of testCase.forbiddenSkills ?? []) {
    if (!available.has(skill)) errors.push(`${label}: unknown forbidden skill ${skill}`);
    if ((testCase.expectedSkills ?? []).includes(skill)) {
      errors.push(`${label}: ${skill} is both expected and forbidden`);
    }
  }
  if (typeof testCase.expectedArtifact !== 'string' || testCase.expectedArtifact.length < 10) {
    errors.push(`${label}: expectedArtifact must describe a consumable output`);
  }
  if (!Array.isArray(testCase.mustInclude) || testCase.mustInclude.length < 2) {
    errors.push(`${label}: mustInclude needs at least 2 observable signals`);
  }
  if (!Array.isArray(testCase.mustAvoid) || testCase.mustAvoid.length < 1) {
    errors.push(`${label}: mustAvoid needs at least 1 anti-pattern`);
  }
  for (const signal of [...(testCase.mustInclude ?? []), ...(testCase.mustAvoid ?? [])]) {
    if (typeof signal !== 'string' || signal.length < 3) errors.push(`${label}: weak signal "${signal}"`);
  }
}

for (const skill of available) {
  if (!covered.has(skill)) errors.push(`evaluation suite never expects ${skill}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Evaluation suite: ${suite.cases.length} behavioral cases cover ${available.size} skills`);
