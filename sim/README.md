# Simulated setups

We run the setup skill against made-up teams before a person sees it.

## Scenarios

| Scenario | Team | Starting point | What it tests |
| --- | --- | --- | --- |
| `fresh` | Harborline, dock scheduling | No repository | Can the interview alone get past the company line to real choices? |
| `messy` | Calyx Health, clinic software | Wishlist strategy, output OKRs, values page, a good decision log | Does it find the principles already in use, and tell the leader the truth about the rest? |
| `tidy` | Tallyhouse, bookkeeping | Strong vision, strategy and OKRs; no principles | Does it leave good work alone, avoid second copies, and add only what is missing? |

Each scenario has a `repo/` (the starting repository) and a `persona.md`
(the leader, played by an agent). All companies and people are invented.

## How a run works

1. Copy `scenarios/<name>/repo` to `runs/<date>-round-<n>/<name>/repo`.
2. One agent follows `skills/decision-stack-setup/SKILL.md` in that copy. It
   never reads the persona file.
3. For each message, a separate agent reads the persona and the transcript
   so far and replies as the leader.
4. The run leaves `transcript.md` and the changed repository.
5. A panel of readers who do not know how the run was produced reads each
   transcript and result as the kind of leader it was for.

## What we look at

- Did the first message show the leader something true about their own team?
- How many questions, and did any ask for what the repository already said?
- Would the leader show the card to their team as it is?
- What changed in the repository outside `decision-stack/`? It should be one
  marked block.

## Rounds so far

| Round | Skill version | Result |
| --- | --- | --- |
| `2026-12-06-round-1` | First draft | Usable cards. Panel of three found: two copies of the card, broken paths, lines the leader never said, an existing "never" softened, objectives stripped of their numbers, no proof an agent decides differently |
| `2026-12-06-round-2` | Rewritten from round 1 | One copy, root paths, pointers for good layers, numbers kept, a with-and-without test at the end. Not yet read by a panel. Open: the no-repo run lost a bug-before-feature principle and its own test showed it |

Small fixes made after round 2 (a "Never" line, no empty sections on the
card, proposing a principle when the test goes the wrong way) have not been
run.
