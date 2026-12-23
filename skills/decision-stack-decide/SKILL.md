---
name: decision-stack-decide
description: Take one decision to the team's decision stack and get a clear answer. Use when someone asks "should we do this?", wants a proposal, request, spec or plan checked against the strategy, needs to say no with a reason, or is stuck between two good options, in a repository that has a decision-stack folder.
---

# Take a decision to the stack

Someone has a call to make. Tell them what the stack settles, what it leaves
open, and who has to close it. Keep it short enough to paste into the thread
where the question came up.

## How

1. Put the call in one line, with the real options. Some facts in the request
   are only claims ("the only gap", "about a month"). Keep the ones that would
   change the answer.
2. Read the decision stack block in the instructions file. Then look for this
   call in `decision-stack/`, the current objectives and past decisions: it may
   be planned already, or already turned down.
3. Walk it up. Which customer need does this serve, which objective would that
   move, which strategy choice does that fit? A missing rung goes in the answer
   only if it could change it. If a rung lives somewhere you cannot open, say so
   and carry on.
4. Walk it across. Does a principle settle the choice? Does part of it sit with
   the things agents never do, or ask about first?

A line covers a call only if the person who wrote it would agree that it does.
"Groups of 5 to 50 clinics" says nothing about hospitals, even at nine sites.
When you have to argue that a line applies, it does not settle the call. A
number does settle it: "rooms of 80 to 900" turns down a 2,400-seat theatre.

## What to say

Lead with the answer in one line. Then only what applies:

    Settled: <the part a line settles, with the line quoted>
    Open: <what no line covers, what you would do and why, and who decides>
    It costs us: <what this gives up>
    It would change if: <what would flip it, including any claim to check>

- A clear no stays clear. Do not soften it.
- If something is open, that line goes first: "Open: no line covers paying for a
  place in search. I'd say no, because it favours the room with money. Theo
  decides."
- Leave a note for what is open, as `decision-stack/ledger/README.md` describes,
  unless one already covers it.
- If nobody is named for an open question, it goes to whoever made the strategy
  choices. `decision-stack/strategy.md` says who. If it does not, it goes to
  whoever runs the review.
- If the stack settles it and you think the stack is wrong, say both. Follow the
  stack, and leave a note.
