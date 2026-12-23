#!/usr/bin/env node
/**
 * Keeps a decision stack honest without a model.
 *
 *   decision-stack.mjs check [repo] [--json]
 *   decision-stack.mjs sync <repo> <other-repo>... [--check] [--name <source name>]
 *
 * check  Is there one card, short, complete, reachable and still current?
 *        Exits 1 on errors. Warnings do not fail.
 * sync   Copies the card into the instructions file of other repositories, so
 *        a company keeps one stack. --check reports drift and writes nothing.
 *
 * No dependencies. Node 18 or later.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = realpathSync(fileURLToPath(import.meta.url));
const INSTRUCTION_FILES = ['AGENTS.md', 'CLAUDE.md', '.claude/CLAUDE.md', 'GEMINI.md', '.github/copilot-instructions.md'];
const LAYERS = ['vision', 'strategy', 'objectives', 'opportunities', 'principles'];
const BLOCK = /<!-- decision-stack:start( [^>]*?)? ?-->\r?\n([\s\S]*?)\r?\n<!-- decision-stack:end -->/g;
export const LIMITS = { words: 200, choices: 3, principles: 5, notes: 10 };

const read = (file) => (existsSync(file) && statSync(file).isFile() ? readFileSync(file, 'utf8') : null);
const plain = (text) => text.replace(/\r\n/g, '\n').trim();
const digest = (text) => createHash('sha256').update(plain(text)).digest('hex').slice(0, 12);

/** Everything in angle brackets that the skill and its template ask to be replaced. */
const placeholders = (() => {
  const skill = resolve(dirname(here), '..');
  const sources = [join(skill, 'SKILL.md'), ...LAYERS.map((layer) => join(skill, `assets/decision-stack/${layer}.md`))];
  const found = sources.flatMap((file) => plain(read(file) ?? '').match(/<(?!!--)[^<>]+>/g) ?? []);
  return [...new Set(found)].filter((text) => text !== '<repository>');
})();
const placeholderIn = (text) => placeholders.find((placeholder) => plain(text).includes(placeholder));

export function findBlocks(repo) {
  const seen = new Set();
  const found = [];
  for (const file of INSTRUCTION_FILES) {
    const text = read(join(repo, file));
    if (!text) continue;
    const real = realpathSync(join(repo, file));
    if (seen.has(real)) continue;
    seen.add(real);
    for (const match of text.matchAll(BLOCK)) {
      const attributes = Object.fromEntries([...(match[1] || '').matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
      found.push({ file, body: plain(match[2]), raw: match[0], source: attributes.source, sha: attributes.sha });
    }
  }
  return found;
}

const unspaced = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u;
const segmenter = new Intl.Segmenter(undefined, { granularity: 'word' });
const countWords = (text) => text.split(/\s+/).reduce((sum, token) => {
  if (unspaced.test(token)) return sum + [...segmenter.segment(token)].filter((part) => part.isWordLike).length;
  return sum + (/[\p{L}\p{N}]/u.test(token) ? 1 : 0);
}, 0);

export function measure(body) {
  const text = body.replace(/^#+ .*$/m, '').trim();
  const choices = text.match(/^- .*(?:\n(?:- |  ).*)*/m)?.[0] ?? '';
  return {
    words: countWords(text),
    choices: (choices.match(/^- /gm) || []).length,
    principles: (text.match(/^\d+\. /gm) || []).length,
  };
}

export function openNotes(repo) {
  const ledger = join(repo, 'decision-stack/ledger');
  if (!existsSync(ledger)) return [];
  return readdirSync(ledger).filter((name) => name.endsWith('.md') && name !== 'README.md');
}

/** The first line of the ledger's README that ends in a date, whatever language it is in. */
export function reviewDate(repo) {
  return plain(read(join(repo, 'decision-stack/ledger/README.md')) ?? '').match(/^[^\n:]+:\s*(\d{4}-\d{2}-\d{2})\s*$/m)?.[1] ?? null;
}

const hiddenFromClaude = (repo) => ['CLAUDE.md', '.claude/CLAUDE.md'].find((file) => {
  const text = read(join(repo, file));
  return text !== null && realpathSync(join(repo, file)) !== (existsSync(join(repo, 'AGENTS.md')) && realpathSync(join(repo, 'AGENTS.md'))) && !/^\s*@(\.\.\/|\.\/)?AGENTS\.md\b/m.test(text);
});

export function check(repo, { today = new Date().toISOString().slice(0, 10) } = {}) {
  const errors = [];
  const warnings = [];
  const blocks = findBlocks(repo);
  const own = blocks.filter((block) => !block.source);
  const copies = blocks.filter((block) => block.source);
  const result = { repo, errors, warnings, card: null, notes: openNotes(repo).length, nextReview: reviewDate(repo) };

  if (!blocks.length) {
    errors.push('No decision stack card in an agent instructions file. Run the setup skill.');
    return result;
  }
  if (blocks.length > 1) {
    errors.push(`The card is in more than one place (${blocks.map((block) => block.file).join(', ')}). Keep one, so they cannot drift apart.`);
  }
  for (const copy of copies) {
    if (copy.sha !== digest(copy.body)) errors.push(`${copy.file}: this copy was edited here. Change it in ${copy.source} and sync again.`);
  }

  const card = own[0] || copies[0];
  const size = measure(card.body);
  result.card = { file: card.file, ...size };
  if (!size.choices && !size.principles) errors.push(`${card.file}: the card has no choices and no principles, so it cannot settle anything.`);
  if (size.words > LIMITS.words) errors.push(`${card.file}: the card is ${size.words} words. The limit is ${LIMITS.words}, because every agent session carries it.`);
  if (size.choices > LIMITS.choices) errors.push(`${card.file}: ${size.choices} strategy choices. Keep the ${LIMITS.choices} that settle the most calls.`);
  if (size.principles > LIMITS.principles) errors.push(`${card.file}: ${size.principles} principles. Keep the ${LIMITS.principles} that settle the most calls.`);
  const left = placeholderIn(card.body);
  if (left) errors.push(`${card.file}: the card still has a placeholder: ${left}`);
  if (/not decided yet/i.test(card.body)) errors.push(`${card.file}: "Not decided yet" belongs in the layer file, not on the card.`);

  if (card.file === 'AGENTS.md' && hiddenFromClaude(repo)) {
    warnings.push(`${hiddenFromClaude(repo)} does not import AGENTS.md, so Claude Code will not see the card. Add a line with @AGENTS.md.`);
  }

  if (own.length) {
    const paths = [...card.body.matchAll(/`([\w.-][\w./-]*\/(?:[\w.-]+\.\w+)?)`/g)].map((match) => match[1]);
    for (const path of new Set(paths)) {
      if (!existsSync(join(repo, path))) errors.push(`${card.file}: the card points to ${path}, which does not exist.`);
    }
    for (const layer of LAYERS) {
      const text = read(join(repo, `decision-stack/${layer}.md`));
      if (text === null) { errors.push(`decision-stack/${layer}.md is missing.`); continue; }
      const unfinished = placeholderIn(text);
      if (unfinished) errors.push(`decision-stack/${layer}.md still has a placeholder: ${unfinished.replace(/\s+/g, ' ')}`);
      const home = plain(text).match(/^Lives in:\s*`?([\w.-][\w./-]*\.\w+)`?\s*$/m)?.[1];
      if (home && !existsSync(join(repo, home))) errors.push(`decision-stack/${layer}.md says it lives in ${home}, which does not exist.`);
    }
    if (!result.nextReview) errors.push('decision-stack/ledger/README.md needs the date of the next review, as YYYY-MM-DD.');
    else if (result.nextReview < today) warnings.push(`The review was due on ${result.nextReview}. Run the review skill.`);
  }
  if (result.notes >= LIMITS.notes) warnings.push(`${result.notes} calls are waiting in the ledger. Run the review skill.`);
  return result;
}

export function sync(source, targets, { write = true, name = basename(resolve(source)) } = {}) {
  const card = findBlocks(source).find((block) => !block.source);
  if (!card) throw new Error(`No card to copy in ${source}.`);
  const body = card.body.replace(/`(?!decision-stack\/ledger)([\w.-][\w./-]*\/[\w./-]*)`/g, `\`$1\` in ${name}`);
  const block = `<!-- decision-stack:start source="${name}" sha="${digest(body)}" -->\n${body}\n<!-- decision-stack:end -->`;

  return targets.map((target) => {
    const blocks = findBlocks(target);
    if (blocks.some((existing) => !existing.source)) return { target, state: 'has its own card' };
    const file = blocks[0]?.file ?? INSTRUCTION_FILES.find((candidate) => existsSync(join(target, candidate))) ?? 'AGENTS.md';
    const path = join(target, file);
    const text = read(path) ?? '';
    const newline = text.includes('\r\n') ? '\r\n' : '\n';
    const fresh = block.replace(/\n/g, newline);
    const next = blocks.length ? text.replace(blocks[0].raw, () => fresh) : `${text.trimEnd()}${text.trim() ? newline + newline : ''}${fresh}${newline}`;
    const note = file === 'AGENTS.md' && hiddenFromClaude(target) ? `${hiddenFromClaude(target)} does not import AGENTS.md, so Claude Code will not see it` : undefined;
    const ledger = join(target, 'decision-stack/ledger/README.md');
    if (next === text && existsSync(ledger)) return { target, file, state: 'current', note };
    if (!write) return { target, file, state: blocks.length ? 'out of date' : 'missing', note };
    if (!INSTRUCTION_FILES.some((candidate) => existsSync(join(target, candidate)))) writeFileSync(join(target, 'CLAUDE.md'), '@AGENTS.md\n');
    writeFileSync(path, next);
    if (!existsSync(ledger)) {
      mkdirSync(dirname(ledger), { recursive: true });
      const own = read(join(source, 'decision-stack/ledger/README.md')) ?? '# Ledger\n';
      writeFileSync(ledger, `${own.trimEnd()}\n\nThe stack lives in ${name}. Its review reads this ledger too.\n`);
    }
    return { target, file, state: blocks.length ? 'updated' : 'added', note };
  });
}

export function main(argv) {
  const flags = {};
  const paths = [];
  const [command, ...rest] = argv;
  while (rest.length) {
    const arg = rest.shift();
    if (arg === '--name' || arg === '--today') flags[arg.slice(2)] = rest.shift();
    else if (arg.startsWith('--')) flags[arg.slice(2)] = true;
    else paths.push(resolve(arg));
  }

  if (command === 'check' && paths.length < 2) {
    const result = check(paths[0] ?? resolve('.'), { today: flags.today });
    if (flags.json) console.log(JSON.stringify(result, null, 2));
    else {
      for (const error of result.errors) console.log(`✗ ${error}`);
      for (const warning of result.warnings) console.log(`! ${warning}`);
      if (result.card) console.log(`${result.errors.length ? '' : '✓ '}Card in ${result.card.file}: ${result.card.words} words, ${result.card.choices} choices, ${result.card.principles} principles. Notes waiting: ${result.notes}. Next review: ${result.nextReview ?? 'not set'}.`);
    }
    return result.errors.length ? 1 : 0;
  }
  if (command === 'sync' && paths.length > 1) {
    const [source, ...targets] = paths;
    const results = sync(source, targets, { write: !flags.check, name: flags.name });
    for (const { target, file, state, note } of results) console.log(`${basename(target)}${file ? `/${file}` : ''}: ${state}${note ? `. ${note}.` : ''}`);
    return flags.check && results.some(({ state }) => state === 'out of date' || state === 'missing') ? 1 : 0;
  }
  console.log('Usage:\n  decision-stack.mjs check [repo] [--json]\n  decision-stack.mjs sync <repo> <other-repo>... [--check] [--name <source name>]');
  return command ? 2 : 0;
}

if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === here) process.exitCode = main(process.argv.slice(2));
