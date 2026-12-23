---
name: decision-stack-review
description: Review a team's decision stack and turn the calls it did not settle into principles. Use when the review date in decision-stack/ledger/README.md has passed, when the ledger has ten or more notes, when an objectives period ends, when something the strategy depended on has changed, or when someone asks to update or revisit the decision stack.
---

# Review the decision stack

The ledger holds the calls people and agents had to make without help. Settle
the ones that keep coming back, once, so nobody argues them again. Plan for ten
to twenty minutes. Someone who would argue the other side should be there, or
see the proposals before they go in.

## 1. Read first

1. The block in the instructions file, the layer files, and every note in
   `decision-stack/ledger/` that is not in `reviewed/`.
2. Group the notes by the call they describe and count how often each came up,
   including `Again:` lines.
3. For each strategy choice, look at the reason it was right. Is that still
   true, going by the repository and their recent decisions?
4. For each "Lives in" file, has it changed since the date it was read? Has
   the objectives period ended?
5. For each line on the card, look for a call it settled: a spec, a change or a
   message that names it. Nothing records these for you, so finding none does
   not mean a line is unused.

An empty ledger after weeks of work means it is not being used, not that the
stack is complete. Say that first.

## 2. Bring proposals

Your first message says what the stack settled since last time, or that you
can't tell, lists what needs them in a line each, and starts on the first. The
most repeated call goes first. If the card is close to 200 words or five
principles, say now that a new line will push one off.

Say whether an agent or a person made each call, or that the note does not say.
Agents tend to agree with each other whether or not they agree with the team, so
three matching notes from agents are one question, not three votes. Ask what the
person would have done before you show the line an agent suggested. Then propose
the change:

- **Add** a principle for a call that kept coming back.
- **Sharpen** a line that people read in different ways. Show before and after.
- **Choose** between two lines that pulled apart. Say which past calls each
  choice would have changed.
- **Reopen** a strategy choice whose reason no longer holds. Say what changed.
  Do not rewrite the choice for them.
- **Retire** a line that settled nothing. Ask first whether it did so quietly.
- **Refresh** the objectives when the period or the source changed.

A call that came up once is usually not a principle. Say so and leave it.

## 3. Decide

One proposal per message. They accept, edit or reject, and their words win. A
new principle has to cost something and must not repeat a strategy choice.

If the card would go over its limits, suggest which line goes: first one whose
calls something else already settles, such as a rule in the instructions file.
It moves to `decision-stack/principles.md`, marked as not on the card. If taking
out one line is not enough, say so and offer a shorter wording too.

Some calls belong to someone who is not there, and so does removing a line
someone else confirmed. Do not settle those for them. Leave the note where it is,
add `Decided: <what was agreed today>` if part of it is settled, and
`Waiting: <who, and what to ask them>`. A new line that has no room until then
waits in `principles.md`, marked as not on the card yet. If they want to remove
the old line without asking, say who has to be told.

## 4. Write it down

1. Show the new block, or say the card stays as it is, and say which other files
   will change and how. Get a yes, then write them all. When Node is available, check the result with
   `node ../decision-stack-setup/scripts/decision-stack.mjs check <repository>`.
2. Move each note you covered to `decision-stack/ledger/reviewed/` with one
   added line: `Outcome: <what changed, or left as is>`.
3. Look for work a new line now contradicts, such as a spec written last week.
   Show the change it needs and ask.
4. Set the next review: in about a month, or the day the objectives end if that
   is sooner.
5. If the card changed, give one of the repeated calls to two fresh agents, one
   with the old card and one with the new. If they answer the same, say so.
6. Close in a few lines: what changed, when the next review is, and anything the
   notes show that nobody picked up.

If nothing should change, say so, move the notes, set the date and stop.
