---
name: decision-stack-flag
description: Record a call the decision stack did not settle. Use during any work in a repository that has a decision-stack folder, at the moment you were about to ask a person to choose between two valid options, or when you chose between them and the decision stack block gave no answer, gave two opposite answers, or was too vague to apply.
---

# Flag a call the stack did not settle

The stack improves only if the calls it missed are written down. You write
them down; a person decides what changes at the next review.

## The moment to notice

The clearest signal is this: **you were about to ask a person which option
to take**, or you picked one of two reasonable options and could not point
to a line that told you to. That is the moment. Do not wait for a failure.

Then one of these is true:

- **gap:** nothing in the stack covered the call.
- **conflict:** two lines, or the stack and another document, pointed in
  opposite directions.
- **unclear:** a line applied, but was too vague to tell you which way to go.

Do not add a note when a line settled the call. Do not add one for
questions of fact, wording taste, or anything a linter decides.

## How

1. If the call is on the never list, do not do it. If it is on the
   stop-and-ask list, stop and ask. Otherwise make
   the call yourself, using the closest line and the current objectives, and
   keep working.
2. Look in `decision-stack/ledger/` for a note about the same call. If
   there is one, add a line to it: `Again: <date>, <one-line context>`.
   Repeats are the strongest signal the review gets.
3. If there is none, add one file: `decision-stack/ledger/<date>-<three-or-
   four-words>.md`, in the form shown in `decision-stack/ledger/README.md`.
4. At most one new note per task. If you met several, write the one that
   cost you the most thought.
5. Mention the note in one line where you report your work.

Never edit the decision stack block, the layer files, or someone else's
note beyond adding an `Again:` line. Those change only in a review, with a
person.
