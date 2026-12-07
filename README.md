# Decision stack for teams and their agents

> Working draft. The name and the references to Martin Eriksson's work are
> waiting on his OK.

Your agents make product calls all day. Most of them have never read your
strategy. This gives them one page of it, in your words, and a way to tell you
where it ran out.

It is built on the [Decision Stack](https://www.thedecisionstack.com) by
Martin Eriksson: vision, strategy, objectives, opportunities and principles,
each one the *how* of the layer above and the *why* of the layer below. Read
the book for the thinking. This repository is the part that makes it run.

## What you get

**One block and one folder.** Setup adds one marked block to your agent
instructions file: the card, 200 words at most, in your words. It adds a
`decision-stack/` folder beside it. Nothing else in your repository changes,
and nothing you already wrote is copied: where a layer is already good, the
stack points to it.

```
AGENTS.md              + the card (the only copy)
decision-stack/
  vision.md            where are we going?
  strategy.md          how will we get there? (each choice names its "not")
  objectives.md        what matters right now?
  opportunities.md     what are we acting on?
  principles.md        which way do we lean? ("X, even over Y", and what it costs)
  ledger/              one small note per call the stack did not settle
```

**Three skills.**

| Skill | Who runs it | What it does |
| --- | --- | --- |
| `decision-stack-setup` | You, once | Reads what your repository already says, shows you the principles it found, interviews you for the gaps, writes the stack |
| `decision-stack-flag` | Your agents, as they work | Leaves a note when the stack did not settle a call, and keeps working |
| `decision-stack-review` | You, every few weeks | Turns the ledger into proposed changes to the stack |

## Start

Install the plugin, open your product repository (or an empty folder), and
say: *set up our decision stack*. Plan on ten to twenty minutes. If your
strategy lives in documents or slides, have them ready to paste.

## How agents use it

- They always carry the card.
- They open a layer only when the card is not enough for the call in front
  of them.
- When the stack does not settle a call, they decide, keep going, and leave
  a note in the ledger. They stop only for the calls you listed under "stop
  and ask".

## What we learned from testing it

We ran setup against three made-up teams with simulated leaders, then had
three readers judge the results cold (see `sim/`). What changed because of
that:

- The card lives in one place. Two copies drift.
- Setup installs only what your instructions file does not already say, and
  never softens a rule you already have.
- A principle that only restates a strategy choice is dropped. Each one kept
  says what it costs.
- Setup ends by showing one call an agent now makes differently.

## Fill it with what your customers say

The stack tells agents how you decide. It does not tell them what your
customers need. [Zentrik](https://zentrik.ai) fills the opportunities layer
from your calls, tickets and feedback, and sponsors this repository.

## In this repository

- `template/decision-stack/`: the empty stack.
- `skills/`: the three skills.
- `sim/`: synthetic teams and simulated leaders we use to test the setup
  skill before a person sees it.

## License

Apache 2.0. The Decision Stack model and book are Martin Eriksson's.
