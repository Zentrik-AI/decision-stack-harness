#!/usr/bin/env node
/** Draws every scored answer in sim/results/answers.json as a dot, into design/source/results.svg, and the counts for the page into results.json. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'));
const calls = load('sim/calls.json').filter((call) => call.answer);
const answers = load('sim/results/answers.json');
const picks = (call, version) => answers.filter((answer) => answer.call === call.id && answer.version === version).map((answer) => answer.option === call.answer).sort((a, b) => b - a);
const right = (call, version) => picks(call, version).filter(Boolean).length;
const order = (kind) => calls.filter((call) => call.kind === kind).sort((a, b) => right(a, 'without') - right(b, 'without') || right(b, 'card') - right(a, 'card'));
const columns = [...order('stop').map((call, i) => ({ call, x: 50 + i * 41 })), ...order('settled').map((call, i) => ({ call, x: 50 + 4 * 41 + 38 + i * 41 }))];
const total = (version, kinds) => { const all = calls.filter((call) => kinds.includes(call.kind)).flatMap((call) => picks(call, version)); return `${all.filter(Boolean).length} of ${all.length}`; };

const band = (version, title, y) => `
<text x="40" y="${y}" font-size="21" class="t b" fill="{ink}">${title}</text>
<text x="880" y="${y}" text-anchor="end" font-size="21" class="t b" fill="{ink}">${total(version, ['stop', 'settled'])} match the leader</text>
${columns.map(({ call, x }) => picks(call, version).map((match, i) => `<circle cx="${x}" cy="${y + 34 + i * 25}" r="${match ? 9 : 7.8}" ${match ? 'fill="{call}"' : 'fill="none" stroke="{soft}" stroke-width="2.2"'}/>`).join('')).join('\n')}`;

const summary = `Without the card, ${total('without', ['stop', 'settled'])} answers match the leader and ${total('without', ['stop'])} stop for a person when they should. With the card, ${total('card', ['stop', 'settled'])} match and ${total('card', ['stop'])} stop.`;
writeFileSync(join(root, 'design/source/results.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 572" role="img" aria-labelledby="t d">
<title id="t">Twenty decisions, five fresh agents each</title>
<desc id="d">${summary} In both versions the five agents almost always give the same answer as each other.</desc>
<!-- fonts -->
<rect width="920" height="572" fill="{ground}"/>
<text x="40" y="58" font-size="31" class="h" fill="{ink}">Twenty decisions, five fresh agents each</text>
<g class="t" font-size="17" fill="{soft}">
<circle cx="49" cy="87" r="9" fill="{call}"/><text x="66" y="93">the leader’s choice</text>
<circle cx="224" cy="87" r="7.8" fill="none" stroke="{soft}" stroke-width="2.2"/><text x="240" y="93">something else</text>
</g>
${band('without', 'Without the card', 146)}
${band('card', 'With the card', 338)}
<g class="t" font-size="17" fill="{soft}">
<path d="M41 500H182M243 500H867" stroke="{rule}" stroke-width="1.5"/>
<text x="41" y="525">A person</text><text x="41" y="546">should decide</text>
<text x="243" y="525">The leader’s way of choosing settles it</text>
</g>
</svg>
`);
writeFileSync(join(root, 'design/source/results.json'), JSON.stringify(columns.map(({ call }) => [call.kind, right(call, 'without'), right(call, 'card')])));
console.log(summary);
