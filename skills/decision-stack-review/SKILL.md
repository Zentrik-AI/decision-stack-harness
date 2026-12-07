---
name: decision-stack-review
description: Review and update a team's decision stack from what its ledger collected. Use when the review date in decision-stack/ledger/README.md has passed, when someone asks to review, revisit or update the decision stack, when the objectives period ends, or when the ledger holds ten or more notes.
---

# Review the decision stack

A stack that is never revisited becomes the strategy document nobody opens.
This review takes ten to twenty minutes of a person's time and ends with a
changed card or a decision to leave it alone.

## Step 1. Read before you ask

1. Read the decision stack block in the instructions file, the layer files,
   and every note in `decision-stack/ledger/` (not `reviewed/`).
2. Group the notes by the call they describe. Count the `Again:` lines.
3. Check each layer that points elsewhere ("Lives in"): has that file
   changed since the "Read on" date? Has the objectives period ended?
4. For each principle on the card, look for signs it was used: work that
   names it, notes that mention it. List the ones with none.
5. Count the notes. If there are none after weeks of work, the ledger is
   not being used; say so first, because the review has nothing to stand on.

## Step 2. Bring proposals, not a report

One short list, most repeated first. One proposal per item:

- **Add** a principle, written as "X, even over Y" with what it costs, for a
  gap that repeated.
- **Sharpen** a line that notes called unclear. Show before and after.
- **Choose** between two lines that conflicted. Say which past calls each
  option would have changed.
- **Retire** a principle with no sign of use. Ask first whether it settled
  calls that left no trace.
- **Refresh** the objectives line when the period ended or the source
  changed.

A gap that appeared once is usually not a principle. Say so and propose
leaving it.

## Step 3. Decide with the person

One proposal per message. They accept, edit or reject. Their words win.

Hold the same bar as setup: a new principle that only restates a strategy
choice, or that costs nothing, does not go on the card.

If the card would pass 200 words or five principles, ask which line decides
the fewest calls. It moves to `decision-stack/principles.md`, marked as not
on the card.

## Step 4. Write it down

1. Apply accepted changes to the layer files and to the block in the
   instructions file. Show the new block and get a yes before writing it.
2. Move every note you covered to `decision-stack/ledger/reviewed/`, with
   one added line: `Outcome: added #5 | sharpened #2 | left as is | …`.
3. Set the next review date in `decision-stack/ledger/README.md`.
4. Close with what changed, in three lines or fewer.

If nothing should change, say that, move the notes, set the date, and stop.
