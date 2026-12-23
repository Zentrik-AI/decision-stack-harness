import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { check, findBlocks, measure, sync } from '../skills/decision-stack-setup/scripts/decision-stack.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const template = join(root, 'skills/decision-stack-setup/assets/decision-stack');
const today = '2026-12-23';
const card = `## Decision stack

**Where we're going.** A truck never waits at a dock because of paperwork.

**We choose**
- What warehouses need, not what carriers need.

**What matters now (to 30 June 2027).** Dock waits down 20%.
Detail: \`decision-stack/objectives.md\`

**When two good options compete**
1. A plain screen that is right, even over a rich one that is sometimes wrong.

**Never:** touch pricing.`;

function repo({ body = card, file = 'AGENTS.md', review = '2027-01-15', files = {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'stack-'));
  mkdirSync(join(dir, 'decision-stack/ledger'), { recursive: true });
  for (const layer of ['vision', 'strategy', 'objectives', 'opportunities', 'principles']) writeFileSync(join(dir, `decision-stack/${layer}.md`), `# ${layer}\n\nWritten.\n`);
  writeFileSync(join(dir, 'decision-stack/ledger/README.md'), `# Ledger\n\nNext review: ${review}\n`);
  if (body) writeFileSync(join(dir, file), `# Team\n\nRun the tests.\n\n<!-- decision-stack:start -->\n${body}\n<!-- decision-stack:end -->\n`);
  for (const [path, text] of Object.entries(files)) writeFileSync(join(dir, path), text);
  return dir;
}

test('a finished stack passes', () => {
  const result = check(repo(), { today });
  assert.deepEqual([result.errors, result.warnings], [[], []]);
  assert.equal(result.card.principles, 1);
});

test('the untouched template never passes as a finished stack', () => {
  const dir = repo();
  cpSync(template, join(dir, 'decision-stack'), { recursive: true });
  const { errors } = check(dir, { today });
  for (const layer of ['vision', 'strategy', 'objectives', 'opportunities', 'principles']) assert.ok(errors.some((error) => error.includes(`${layer}.md`)), layer);
  assert.ok(errors.some((error) => error.includes('date of the next review')));
});

test('a card too long for every session is an error', () => {
  assert.match(check(repo({ body: `${card}\n${'word '.repeat(200)}` }), { today }).errors.join(), /limit is 200/);
});

test('two copies of the card in one repository are an error', () => {
  const block = `<!-- decision-stack:start -->\n${card}\n<!-- decision-stack:end -->`;
  assert.match(check(repo({ files: { 'CLAUDE.md': block } }), { today }).errors.join(), /more than one place/);
});

test('a card Claude Code cannot see is reported', () => {
  assert.match(check(repo({ files: { 'CLAUDE.md': 'Be brief.\n' } }), { today }).warnings.join(), /will not see the card/);
  assert.deepEqual(check(repo({ files: { 'CLAUDE.md': '@AGENTS.md\n' } }), { today }).warnings, []);
});

test('a path that does not exist is an error', () => {
  const body = card.replace('decision-stack/objectives.md', 'docs/okrs.md');
  assert.match(check(repo({ body }), { today }).errors.join(), /docs\/okrs\.md, which does not exist/);
});

test('an overdue review is a warning, not a failure', () => {
  const result = check(repo({ review: '2026-11-01' }), { today });
  assert.deepEqual(result.errors, []);
  assert.match(result.warnings.join(), /was due on 2026-11-01/);
});

test('counting ignores headings and list markers', () => {
  assert.deepEqual(measure('## Decision stack\n\n- One, not two.\n1. A, even over B.'), { words: 8, choices: 1, principles: 1 });
});

test('sync copies one card to other repositories and notices drift', () => {
  const source = repo();
  const target = mkdtempSync(join(tmpdir(), 'app-'));
  writeFileSync(join(target, 'CLAUDE.md'), 'Run make check.\n');
  assert.equal(sync(source, [target], { write: false, name: 'company' })[0].state, 'missing');
  assert.equal(sync(source, [target], { name: 'company' })[0].state, 'added');
  const text = readFileSync(join(target, 'CLAUDE.md'), 'utf8');
  assert.ok(text.startsWith('Run make check.\n'));
  assert.match(text, /`decision-stack\/objectives\.md` in company/);
  assert.equal(sync(source, [target], { write: false, name: 'company' })[0].state, 'current');
  assert.deepEqual(check(target, { today }).errors, []);

  writeFileSync(join(target, 'CLAUDE.md'), text.replace('touch pricing', 'touch anything'));
  assert.match(check(target, { today }).errors.join(), /edited here/);
  assert.equal(sync(source, [target], { name: 'company' })[0].state, 'updated');
  assert.equal(findBlocks(target).length, 1);
});

test('a copy in a repository with no instructions reaches Claude Code too', () => {
  const target = mkdtempSync(join(tmpdir(), 'api-'));
  sync(repo(), [target], { name: 'company' });
  assert.equal(readFileSync(join(target, 'CLAUDE.md'), 'utf8'), '@AGENTS.md\n');
  assert.equal(findBlocks(target)[0].file, 'AGENTS.md');
});

test('sync leaves a repository with its own card alone', () => {
  const target = repo();
  const before = readFileSync(join(target, 'AGENTS.md'), 'utf8');
  assert.equal(sync(repo(), [target])[0].state, 'has its own card');
  assert.equal(readFileSync(join(target, 'AGENTS.md'), 'utf8'), before);
});

test('text a real team would write is not mistaken for something unfinished', () => {
  const body = card
    .replace('Dock waits down 20%.', 'Churn <5% and NRR >110%. Ask <ops@acme.com>.')
    .replace('**Never:** touch pricing.', '**Agents never:**\n- touch pricing in `/api/v2/billing`\n- email a customer\n- change a tax rate\n- close an account');
  const result = check(repo({ body }), { today });
  assert.deepEqual(result.errors, []);
  assert.equal(result.card.choices, 1);
});

test('a card in another language is checked the same way', () => {
  const body = '## Entscheidungen\n\n**Wir wählen**\n- Lager, nicht Speditionen.\n\n1. Einen Planungsfehler beheben, auch wenn eine neue Funktion wartet.';
  const dir = repo({ body });
  writeFileSync(join(dir, 'decision-stack/ledger/README.md'), '# Notizen\n\nNächste Prüfung: 2027-01-15\n');
  assert.deepEqual([check(dir, { today }).errors, check(dir, { today }).warnings], [[], []]);
  assert.ok(measure('- 倉庫が必要とするものを選び、運送会社が求めるものは選ばない。').words > 8);
});

test('an empty card settles nothing, so it does not pass', () => {
  assert.match(check(repo({ body: '## Decision stack\n\nSoon.' }), { today }).errors.join(), /cannot settle anything/);
});

test('one file behind two names is one card', () => {
  const dir = repo();
  symlinkSync('AGENTS.md', join(dir, 'CLAUDE.md'));
  assert.deepEqual([check(dir, { today }).errors, check(dir, { today }).warnings], [[], []]);
});

test('sync keeps Windows line endings and settles after one run', () => {
  const target = mkdtempSync(join(tmpdir(), 'app-'));
  writeFileSync(join(target, 'AGENTS.md'), 'Run make check.\r\n');
  const source = repo();
  sync(source, [target]);
  assert.equal(readFileSync(join(target, 'AGENTS.md'), 'utf8').replace(/\r\n/g, '').includes('\n'), false);
  assert.equal(sync(source, [target], { write: false })[0].state, 'current');
});

test('the command works through a link, and a name may match a folder', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bin-'));
  symlinkSync(join(root, 'skills/decision-stack-setup/scripts/decision-stack.mjs'), join(dir, 'decision-stack'));
  cpSync(repo(), join(dir, 'company'), { recursive: true });
  mkdirSync(join(dir, 'web'));
  const run = spawnSync('node', [join(dir, 'decision-stack'), 'sync', 'company', 'web', '--name', 'company'], { cwd: dir, encoding: 'utf8' });
  assert.equal(run.stdout, 'web/AGENTS.md: added\n');
  assert.equal(findBlocks(join(dir, 'web'))[0].source, 'company');
});

test('every skill carries everything it refers to inside its own folder', () => {
  for (const name of readdirSync(join(root, 'skills'))) {
    const text = readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8');
    const [, front] = text.match(/^---\n([\s\S]*?)\n---\n/);
    assert.equal(front.match(/^name: (.*)$/m)[1], name);
    assert.ok(front.match(/^description: (.*)$/m)[1].length <= 1024, `${name} description`);
    for (const [, path] of text.matchAll(/`(?:node )?((?:references|assets|scripts)\/[\w./-]+)/g)) {
      assert.ok(existsSync(join(root, 'skills', name, path)), `${name}: ${path}`);
    }
  }
});
