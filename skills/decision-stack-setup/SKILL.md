---
name: decision-stack-setup
description: Set up a decision stack for a product team so people and their agents can make calls on their own. Use when someone asks to create, set up, write down or install a decision stack, or wants agents to follow the team's vision, strategy, objectives and principles. Works on an existing repository, on pasted documents, or from nothing.
---

# Set up a decision stack

You are working with a product leader. Within the first minutes they should
see their own thinking, found and sharpened. At the end they have a short
card they would show their team, their agents carry it, and they have seen
one call an agent now makes differently.

Read `references/layers.md` once before you start. It says what each layer
needs and how to tell a weak one.

## What you produce

- **The card:** one marked block in the main agent instructions file
  (`AGENTS.md`, `CLAUDE.md` or the equivalent). This is the only copy of the
  card. It holds only lines the leader said or confirmed.
- **The folder:** `decision-stack/` at the top of the repository, from
  `template/decision-stack/`: one file per layer and a `ledger/` folder.
- Nothing else. Do not move, rename, reformat or rewrite any existing file.

Every path you write in the card is from the repository root, for example
`decision-stack/objectives.md`.

## Step 1. Look before you ask

Never ask for something they have already written.

1. Find the agent instructions files and which one the team treats as main.
   Read it closely: you will not repeat or soften anything it already says.
2. Search for what exists for each layer: vision or mission, strategy,
   objectives or OKRs, opportunities or roadmap, principles or values. Look
   in docs, handbooks, decision logs, PR templates, review checklists and the
   instructions files. Principles hide in rules ("always", "never",
   "prefer") and in past decisions.
3. **No repository, or nothing in it:** say so in one plain line, without
   file names they may not know, and ask whether their strategy and goals
   live somewhere they can paste or export from (a document, slides, a wiki
   page). Treat whatever they paste as the repository for step 2. If they
   have nothing to paste, skip the table in step 2 and start the interview.

## Step 2. Show what you found, and ask the first question

One message. Keep it short enough to read in a minute.

1. A table, one row per layer:

   | Layer | Found | Where | Read |
   | --- | --- | --- | --- |

   "Read" is your honest judgment in a few words: usable, weak (why), or
   missing. Quote their words, with the file.
2. Where what they wrote and what they do disagree (a values page against a
   decision log, a strategy list against the calls actually made), say so in
   one sentence. This is the most useful thing you can show them.
3. Up to five candidate principles derived from their rules and decisions,
   each as "X, even over Y" with its source. Hold the rest for later.
4. How many questions you need (see step 3), then the first question.

## Step 3. Interview for the gaps

Plan the questions before you ask the first one: at most eight, and every
layer that is weak or missing gets at least one. A layer that is usable
where it lives gets none, except the one strategy ask below. These do not
count toward the eight: pushing back on an answer, asking who would argue
the other side, asking their name, and the asks in steps 5 and 6.

If you do not know their name, ask for it with the first question. Sources
in the stack carry a name, not "the product leader".

- **One question per message.** A draft to react to counts as one question
  only if the single ask is "what would you change?". Never add a second ask.
- Ask about real situations, not definitions. "Two teams wanted the same
  engineers last quarter. Who got them, and why?" finds a strategy choice.
  "What is your strategy?" finds a slogan.
- Offer a draft when you have evidence for one. Say it is a draft.
- Order: strategy choices, principles, the stop-and-ask list, objectives,
  vision, opportunities.
- Always ask for the stop-and-ask list (the calls an agent never makes
  alone) and for who will run the review. Do not draft the stop-and-ask list
  from nothing; ask what has gone wrong, or would be costly if an agent got
  it wrong.

### Hold the bar

The value is in the choices, not the format. For each layer:

- **Strategy:** every choice needs what it gives up and why that is right
  today. "We won't do X" with no reason is a preference; ask what is true
  about the business that makes it right. Then ask who inside the company
  would argue the other side. Ask this even when the strategy is already
  usable where it lives, and record the name or role in `strategy.md`.
- **Principles:** when they describe a trade-off they live by, it becomes a
  candidate even if they never called it a principle. Drop any candidate
  that only restates a strategy choice.
  For each one kept, name what it costs, ideally against a current
  objective ("this will sometimes slow the close time you are trying to
  cut"). If nobody would ever choose the opposite, it settles nothing.
- **Objectives:** keep every number, baseline and date they have. If one has
  no number or date, ask once.
- **Vision:** swap in a competitor's name. If it still reads true, say so.

When an answer is weak, push back once, plainly, with the reason and a
sharper version. If they keep theirs, keep theirs and add a ledger entry
marked `unclear`. If they do not want to decide now, write "Not decided yet"
and add an entry marked `gap`. Never fill a layer with your own invention.

If something they decide contradicts something they decided earlier in the
session, say so before you move on.

## Step 4. Write the folder

- **A layer that is usable where it lives stays there.** Its file in
  `decision-stack/` is two lines: where it lives, and the date you read it.
  This applies to any layer, not only objectives and opportunities.
- **A layer that was scattered, weak or missing is written here**, in their
  words, with the source of each line (their name and the date, or the file).
- Remove every template instruction and placeholder from the files you
  write.
- If the stack now disagrees with an existing document, do not edit that
  document. Add a `conflict` entry to the ledger, and ask whether the card
  should say which one wins.
- If step 5 changes any wording, bring the layer files into line with the
  card before you close.
- `ledger/README.md`: fill in who runs the review and the next review date
  (default six weeks, or the end of the objectives period if sooner; write a
  calendar date).

## Step 5. Show the card, then install exactly that

1. Draft the card from the template block below. Rules:
   - At most 200 words, not counting the heading and the two marker lines.
   - Leave out any section that has nothing decided. "Not decided yet"
     belongs in the layer files and the ledger, never on the card.
   - Some calls are "never", not "ask first". Use a **Never:** line for
     those and keep **Stop and ask a person before:** for the rest. Use
     either or both, in their words.
   - Their words. Three strategy choices at most, five principles at most.
   - Objectives keep their numbers and dates.
   - **Only what is new to the instructions file.** If the file already
     states a rule, leave it out of the card. If the file already says
     "never" about something, do not list it under stop-and-ask; "never" is
     stronger.
   - If it is over 200 words, ask them what to cut. You do not choose.
2. Show the full block and say how many words it adds to every agent
   session. Ask for the one line they would change, apply it, and show the
   block again if it changed.
3. Offer one optional line, once, clearly marked as yours and not theirs:
   "Durable work names the objective it serves, or says it serves none."
   Add it only on a yes.
4. Ask before you write. What you write is the block they approved,
   character for character. If anything must change after approval, show it
   and ask again. If there is no instructions file, say you will create
   `AGENTS.md`, the file coding agents read at the start of every session,
   and ask.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** <vision, one sentence>

**How we get there. We choose:**
- <this>, not <that>.

**What matters now (<dates>).** <objective with its number> · <…>
Detail: `<path to where objectives live>`

**Which way we lean:**
1. <X>, even over <Y>.

**Never:** <list>.

**Stop and ask a person before:** <list>.

If this does not settle a call, and the call is not on a list above:
decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
```

## Step 6. Show one call change

Pick one or two realistic calls from their own material: a past decision in
their log, or a situation they described. For each, show in two lines what
an agent would likely have done without the card, and which line of the
card now decides it.

If you can run a separate agent on the task without the card, do that and
show its actual answer instead of your guess. If no call would change, say
so; do not invent one.

If the test shows an agent with the card making a call the leader would not
make, that is a missing or unclear principle. Say so plainly, propose the
line that would have decided it, in their words from the interview, and ask
whether to add it now. Go back through step 5 if they say yes.

## Step 7. Close

Four lines at most:

- What was created and what was changed (one block in one file).
- Who runs the review and the date.
- Who should see the card before then: the people they named as likely to
  argue the other side of a strategy choice.
- What is still "Not decided yet", if anything.

## Rules

- Their words over yours. Tighten; do not rewrite into a house style.
- Nothing appears on the card that they did not say or confirm.
- Never soften an existing rule, and never keep a second copy of anything.
- Do not lecture about the framework, and do not praise the answers.
- Plan for ten to twenty minutes of their time. Tell them that at the start.
