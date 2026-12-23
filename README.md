# Decision Stack Harness

Ask five agents the same product question and they will probably agree with each
other. In our tests they often didn't agree with the person in charge: they
shipped the feature before fixing the bug, added a setting instead of picking a
default, and edited a live page the founder wanted to be asked about.

This puts your team's [Decision Stack](https://www.thedecisionstack.com) where
the work happens: a card of under 200 words that every agent session starts
with, written from decisions you have already made. When a rule on the card settles a
decision, the agent makes it and names the rule. When none does, it leaves you a
note, and the questions that keep coming back become your next rule.

**[Try three decisions yourself](https://zentrik-ai.github.io/decision-stack-harness/)**.
It takes three minutes and there is nothing to install.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/how-it-works-dark.svg">
  <img src="docs/images/how-it-works-light.svg" alt="A decision meets the card. If a rule settles it, the agent decides and names the rule. If it needs a person, the agent asks. If no rule covers it and the decision is easy to undo, the agent decides and leaves a note, and you review the notes." width="920">
</picture>

## Start

**You lead product and don't code.** Sit down with one engineer for half an
hour. Bring your strategy in whatever shape it is in, slides included, and the
last three times you had to pick between two good things. You leave with a card
like the one below.

**You use a coding agent.** In Claude Code:

```
/plugin install decision-stack-harness --marketplace Zentrik-AI/decision-stack-harness
```

In Codex, Cursor or Copilot:

```bash
npx skills add Zentrik-AI/decision-stack-harness
```

Open your product repository, or an empty folder, and say *set up our decision
stack*. You get a draft in the first reply or two, not a questionnaire. Correct
what is wrong and stop whenever you need to. Only what you confirmed goes in,
and one existing file changes.

**Your team works in a chat assistant.** Paste the finished card into the
project instructions in Claude, ChatGPT or Gemini.

## What it looks like

Lantern Row is a made-up company that sells tickets for small music venues. The
assistant read its repository, and opened with this:

> The goal is fuller rooms, but three times this autumn the easy money lost to
> keeping fans' trust: no dynamic pricing, no fee on resale (90k a year, by
> Mina's count), and refunds before the promoter agrees. Nobody has written that
> down as a rule.

The founder sent four short replies. This is the whole card:

> **Where we're going.** The 1,400 independent rooms in the UK and Ireland sell
> out, and we only win when they do.
>
> **We choose**
> - Rooms of 80 to 900, not stadiums, arenas or festivals.
> - The venue's own page, not a fan app this year.
> - Resale at face value with no fee, not income from resale.
>
> **What matters now (to March 2027).** Average sell-through on a normal Tuesday
> from 41% to 55% · 300 venues live, from 212.
>
> **When two good options compete**
> 1. A fan gets their money back today, even over what is easier for the promoter.
> 2. What works in a dark basement with no signal, even over a nicer or fuller design.
> 3. One good default, shipped, even over offering a choice.
> 4. A fuller Tuesday at a venue we have, even over signing a new one.
>
> **Agents never:** move money, message fans or promoters, or change a ticket
> price themselves. What they build can.
>
> **Ask Theo before:** touching a live on-sale.

[Read the whole conversation](examples/lantern-row/conversation.md), or see
[what it left in the repository](examples/lantern-row/repository).

## Does it work?

We gave agents 20 product decisions at four made-up companies, with agents
playing the leaders. Five fresh agents answered each one, with and without the
card.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/results-dark.svg">
  <img src="docs/images/results-light.svg" alt="Dot chart. Without the card, 45 of 100 answers match the leader. With the card, 79 of 100 do. Each column of five dots is one decision, and the five agents almost always agree with each other." width="920">
</picture>

Five agents nearly always answered alike, so it is fairer to count decisions:
the majority matched the leader on 9 of 20 without the card and on 16 with it.
On the decisions the leader wanted a person to make, 4 of 20 answers chose to
ask. With the card, all 20 did.

The card also lost four decisions, mostly because the leader had never mentioned
the subject, and a vaguely worded rule failed even when agents had read it.
[What we tried, what went wrong and what this does not prove](sim/README.md).

## A month later

The card gets better by being used. In our longest run, agents met the same
open question in a receipt email, an audience list and a weekly report, and
gathered all three in one note. The person running the review read it and wrote
a new rule:

> What a venue knows about its fans belongs to that venue. We never use it to
> sell another venue's show, even when it would sell tickets.

[Read the review](examples/lantern-row/a-month-later/review.md), or
[the six tasks that led to it](examples/lantern-row/a-month-later/tasks.md).

## What you can ask for

| Say | You get |
| --- | --- |
| *set up our decision stack* | A draft from what you have already decided, then the card, installed |
| *take this to the stack* | The rule that settles a request, what it costs, and what would change the answer |
| *review our decision stack* | The questions that kept coming back, and one proposed rule for each |

Setup leaves one block in your instructions file and one folder:

```
AGENTS.md or CLAUDE.md     the card
decision-stack/
  vision.md                Where are we going?
  strategy.md              How will we get there?
  objectives.md            What is important right now?
  opportunities.md         What actions are we taking?
  principles.md            How do we choose between actions?
  ledger/                  the decisions the stack did not settle
```

A layer that already lives somewhere good stays there. The file just says where.

[Running it day to day](docs/day-to-day.md) covers reviews, the CI check,
several repositories and several teams.

## Where this comes from

The Decision Stack is [Martin Eriksson's](https://martineriksson.com). It is a
mental model that connects vision, strategy, objectives, opportunities and
principles: ask "how?" on the way down and "why?" on the way up. Read
[his book](https://www.thedecisionstack.com/book/) for how to make the choices.
He has not reviewed or endorsed this repository.

Nothing here makes a choice for you. The files hold what you decided and say so
when you haven't.

Two other tools work with the same ideas. [Lunastak](https://lunastak.io), by
Jonny Schneider, helps you think a stack through and draft it in an app.
[Dotwork](https://www.dotwork.com) records decisions with the reasons behind
them and serves them to agents. This one is plain files in your repository, and
setup can start from a stack you made anywhere else.

[Zentrik](https://zentrik.ai) maintains this repository.

## Contributing

Tell us about a decision your card got wrong; that is the most useful thing you can
send. [CONTRIBUTING.md](CONTRIBUTING.md) has the rest.

Apache 2.0. The Decision Stack, its name and its book belong to Martin Eriksson.
