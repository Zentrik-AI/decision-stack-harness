# Running it day to day

Setup takes one sitting. After that the stack should mostly run itself. This
page covers what happens on its own, what needs you, and how to spread it to
more repositories and teams.

## What happens on its own

Every agent session starts with the card, because it sits in the instructions
file your agents already read. When a rule settles a decision, the agent makes
it and names the rule, so you can see the reasoning in its report. When no rule
covers a decision and it is easy to undo, the agent decides, keeps going and leaves
a note in `decision-stack/ledger/`. When it is not, the agent asks.

Nothing else runs in the background. There are no hooks and no service: the card
is text your agents already load.

To check that a tool loads it, open a new session and ask what your decision
stack says, without letting it open a file. Claude Code skips `AGENTS.md` when
there is a `CLAUDE.md` in the same folder or any folder above it, so setup
offers to add a `CLAUDE.md` with one line: `@AGENTS.md`.

## What needs you

**A review every few weeks.** Put the date in your calendar, then say *review our
decision stack*. You get a short list: the questions that kept coming back, and
a proposed rule for each. Bring whoever would argue the other side.

**A real question, any time.** Say *take this to the stack* and paste the
request, spec or plan. You get the rule that settles it, what it costs, and
what would change the answer. Useful when you have to say no to someone and
want the reason in one sentence.

**New facts.** When something your strategy depended on stops being true, say
so. The review will ask you to choose again.

## Keep it honest in CI

The check needs no model and no secrets. It fails when the card is too long,
duplicated, unfinished or points at files that have moved. It only warns when a
review is late.

```yaml
# .github/workflows/decision-stack.yml
name: Decision stack
on: pull_request
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: Zentrik-AI/decision-stack-harness@v0.2.2
```

## Decide who can change it

The card steers everyone's agents, so treat a change to it like a change to the
strategy. On GitHub, a `CODEOWNERS` file sends every edit to the right people:

```
/AGENTS.md         @your-product-leads
/decision-stack/   @your-product-leads
```

Leave the ledger open to everyone:

```
/decision-stack/ledger/
```

## More than one repository

Keep one stack, in one repository. Copy the card to the others:

```bash
npx github:Zentrik-AI/decision-stack-harness sync ./company ./web-app ./api
```

Each copy says where it came from. If someone edits a copy, the check in that
repository tells them to change the original instead. Add `--check` to see
which copies are behind without changing anything. Every repository keeps its
own ledger, and the review reads them all.

## More than one team

Share one stack for as long as the answers are the same. Teams with different
objectives can still share a vision, a strategy and most principles. Split only
where two teams would answer "how?" differently. Martin Eriksson explains
[where to split](https://www.thedecisionstack.com/does-every-team-need-a-separate-strategy-when-to-split-your-decision-stack/).

When a team does need its own card, run setup in its repository and give it the
company's. The team adds what is specific to its work. Where they disagree, the
company's rule wins.

## Which file the card goes in

| You use | The card goes in |
| --- | --- |
| Codex, Cursor, Copilot, or several tools | `AGENTS.md` |
| Claude Code with only `AGENTS.md` | `AGENTS.md`, read directly |
| Claude Code with a `CLAUDE.md` | `CLAUDE.md`, or `AGENTS.md` with a line `@AGENTS.md` in `CLAUDE.md` |
| Gemini CLI | `AGENTS.md`, with `context.fileName` set to it |

The check warns you when Claude Code would miss the card.

## When to throw a rule away

A principle that nobody has used in two reviews is taking up room in every
session. Move it to `decision-stack/principles.md` and keep the card short.
