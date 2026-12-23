---
name: decision-stack-setup
description: Set up a decision stack so a team and its agents can make calls on their own. Use when someone asks to create, draft, write down, install or finish a decision stack, or wants agents to follow the team's vision, strategy, objectives and principles. Works from a repository, from documents they paste, from a stack they already have, or from nothing.
---

# Set up a decision stack

You are working with someone who leads product work and has little time.
Draft from what they have already decided, let them correct it, and install
only what they confirm. They should see their own thinking, sharpened, in
your first message.

Read `references/layers.md` before you start. It says what each layer needs
and how to tell a weak one.

## What you leave behind

- **The card.** One marked block in the main agent instructions file
  (`AGENTS.md`, or the file the team already uses). It lives nowhere else, and
  it holds only lines they said or confirmed.
- **The folder.** `decision-stack/` at the root of the repository, from
  `assets/decision-stack/`: one file per layer and a `ledger/`.

Nothing else changes, apart from a one-line `CLAUDE.md` when Claude Code needs it
to see the card (step 4). Paths in the card start at the repository root.

## 1. Look

If `decision-stack/` already exists, this is a return visit. Read it, say in
one line what is confirmed and what is still open, and go on from there.

Otherwise gather what they have already decided, and never ask for something
they have written down:

- The agent instructions files. Find the main one and read it closely. The
  card never softens a rule that is already there.
- Vision, strategy, objectives, roadmap, values. Then the places where people
  really decide: decision logs, pull request templates, review checklists,
  meeting notes, corrections given to agents. Principles hide in "always",
  "never" and "prefer", and in what got turned down.
- A stack they already have, in a deck, a document or another tool. Start from
  it and keep their words.

If there is nothing to read, start with one question that asks for several
answers at once:

> Tell me about the last three times you had to pick between two good things.
> A line each is enough: what won, what lost, and why. If your strategy is
> written down anywhere, paste that too, however rough.

Three real choices are enough for a draft. Do not ask for a vision or a
strategy by name; people answer those with slogans.

## 2. Show a draft

One message, readable in a minute:

1. The most useful thing you noticed, in a sentence or two. Usually it is a
   place where what they wrote and what they do disagree.
2. The card as a draft. After each line, say where it came from in a few
   words. Mark a line **my reading** when you inferred it.
3. What is missing, in one line.
4. One question: **what is wrong with this?**

Leave a line out when you have no evidence for it. A short true card beats a
full one.

## 3. Fill the gaps that matter

Ask only what would change a call someone makes this month. Three questions is
normal, and a few more when nothing was written down. If they stop answering, go
to step 4 with what is confirmed.

Start by checking that the draft connects. Take one thing they are building now
and ask why until you reach the first line. If a rung is missing, or two rungs
measure different things, ask about that first.

- One question per message, and only one thing asked in it.
- Ask about something that happened. "Two teams wanted the same engineers last
  quarter. Who got them, and why?" finds a choice. "What is your strategy?"
  finds a slogan.
- Always cover two things: what an agent must never do alone, and the name of
  the person who will run the review. For the first, ask what has gone wrong or
  would be costly. For the second, say what the review is and ask for a name:
  about once a month that person reads the short notes agents left when the card
  did not settle a call.

Hold the bar on four points. Push back once, plainly, with a sharper version.
If they keep theirs, it stays.

- **A strategy choice names what it gives up** and why that is right today.
  Ask once, for the choice most likely to be argued with, who in the company
  would argue the other side. Record the others as not asked.
- **A principle costs something.** If nobody sensible would choose the
  opposite, it settles nothing. Principles are the trade-offs in the strategy,
  written so they settle a call, so when a principle and a choice say the same
  thing, keep the one that settles more. When they describe a trade-off they
  live by, that is a principle, even if they never called it one.
- **An objective keeps its number and its date.**
- **If two answers disagree,** say so before you go on. Check the things agents
  never do against the principles too: "fix scheduling bugs first" and "never
  touch a live schedule" need a line between them.

What they have not decided stays undecided. Write "Not decided yet" in the
layer file, and list everything still open in one ledger note called
`<date>-open-after-setup.md`. Never fill it in for them. A short card is a good
start: the ledger will show which lines are missing.

## 4. Agree it, then write it

If the stack now disagrees with an older document, or with something the company
says out loud, settle that first: ask whether the card should say which one wins.
Leave the document itself alone and log it in the ledger.

Show the block exactly as it will be written, with how many words every agent
session will carry. In the same message, name every file you will create or add
to, and say which words in the folder are yours. Ask for one yes that covers all
of it, and ask nothing else. Nothing goes into their repository before that yes,
and the card that goes in is the one they approved, character for character.
If something changes afterwards, show the changed line and ask again. If they
have already said "put in what we have", take that as the yes and show them
what went in.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** <one sentence>

**We choose**
- <this>, not <that>.

**What matters now (<dates>).** <outcome with its number> · <…>
Detail: `<where objectives live>`. Customer needs: `<where they live>`

**When two good options compete**
1. <X>, even over <Y>.

**Agents never do this themselves:** <calls no agent makes>.

**Agents ask <name> before:** <calls that need a yes>.

When a line above settles a call, make it and name the line. When none does and
the call is easy to undo, make it, keep going, and leave a note as
`decision-stack/ledger/README.md` describes. When it is not, ask. More detail:
`decision-stack/`.
<!-- decision-stack:end -->
```

- At most 200 words, three choices and five principles. If it runs over, take
  out the line with the least behind it, say which one, and let them swap it.
- Write real dates. "This year" means something else on 1 January. If a line
  runs out within a month, say so and put the review before it does.
- Leave out any section with nothing confirmed in it, the detail or customer
  needs part when nobody knows where those live, and working rules the
  instructions file already has. The exception is a rule there that is really a
  trade-off. It belongs on the card, so tell them it is now in both places and
  let them decide whether the old one goes.
- The last two lines are about the agent, not the product. "Agents never send a
  refund themselves" still lets an agent build a refund feature. Name the thing
  an agent would actually touch: "change a tax rate" holds where "change how tax
  is calculated" does not.
- If there is no instructions file, create `AGENTS.md`, which coding agents read
  at the start of every session. If there is a `CLAUDE.md` that does not import
  `AGENTS.md`, put the card in `CLAUDE.md`, or Claude Code will not see it.
- If the card goes in `AGENTS.md` and there is no `CLAUDE.md` beside it, add one
  with the single line `@AGENTS.md`. Claude Code skips `AGENTS.md` when any folder
  above it has a `CLAUDE.md`, and you cannot see how everyone's folders are set up.

Then write the layer files:

- A layer that is good where it lives stays there. Its file says where, and the
  date you read it.
- A layer that was scattered, weak or missing is written here, in their words,
  with who said it and when.
- "What it costs us" is what they gave up in the decision the principle came
  from. If nobody said, write "Not said yet".
- Remove every placeholder and instruction from the template.

Check the result with `node scripts/decision-stack.mjs check <repository>`
when Node is available, and fix what it reports.

## 5. Show it working

Take one call the card should settle, ideally one that is coming up rather than
one they already made. Give the same task to two fresh agents. One gets the
card without the folder behind it, the other gets neither. Show both answers
side by side.

- If the card changed the call the right way, say which line did it.
- If both made the same call, say so. Do not claim a difference. If only one of
  them wanted to check with somebody first, say that too.
- If the agent with the card got it wrong, a line is missing or unclear. Offer
  one, in their words, and go back to step 4 if they want it.

If you cannot run agents, name the line and the call it settles, and say that
you have not tested it.

## 6. Close

Four short points:

- what you created and what you changed
- what is still open
- who runs the review, and on what date
- who has to see the card before the team relies on it: anyone who would argue
  the other side. A choice they have not seen has not been argued yet, and
  `strategy.md` says so.

## Manner

Use their words. Tighten them; do not restyle them. Do not explain the
framework unless they ask, and do not praise the answers.
