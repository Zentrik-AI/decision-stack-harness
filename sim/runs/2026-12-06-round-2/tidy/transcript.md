## Leader

set up our decision stack

## Assistant

This should take ten to twenty minutes of your time. I read the repository first. Most of the stack is already written, and well.

| Layer | Found | Where | Read |
| --- | --- | --- | --- |
| Vision | "A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting." | `product/vision.md` | Usable. Stays where it is. |
| Strategy | Three choices, each with a "Not" and a "Because": "Shops and trades with 1-20 staff", "Bank and till feeds do the entry", "Accountants as a channel" | `product/strategy.md` | Usable. Stays where it is. |
| Objectives | "Median close time from 47 to 15 minutes", "Manual corrections per shop per month from 9 to 3", "600 new shops from accountant referrals" | `product/okrs-2026-h2.md` | Usable. The period ends in under four weeks. |
| Opportunities | "Opportunities: Zentrik workspace (MCP), never copied here." | `CLAUDE.md` | Usable. Stays where it is. |
| Principles | One rule: "Write for a bookkeeper, not an accountant: plain words, no jargon." | `CLAUDE.md` | Missing. Nothing tells an agent which way to lean when two good things pull apart, and nothing says which calls it must not make alone. |

I found no place where what is written and what is done disagree, but there is no decision log here to check against, so I can only compare the documents with each other.

Candidate principles. I can only ground two in what you wrote, and both are drafts:

1. Fewer wrong numbers, even over a faster close. (Source: the vision says "trusts every number" and the OKRs ask for both 15 minutes and 3 corrections. They will collide.)
2. Say no to an accountant's workflow request, even over a referral it would win. (Source: `product/strategy.md`, "Accountants as a channel". This one may only restate the strategy; if so I will drop it.)

I need four questions, five at most: two on principles, one on the calls an agent must never make alone, one on who reviews this.

First question: think of the last time making month-end faster meant letting something through that an owner later had to correct (auto-matching a transaction, skipping a confirmation). What did you ship, and what did you give up?

## Leader

We had agents proposing to guess the category on feed transactions that wouldn't match, to keep the close fast. We left them unmatched and showed them to the owner instead. A visible gap beats a confident wrong number, and I want that as a principle.

## Assistant

Recorded in your words: "A visible gap, even over a confident wrong number." Its cost, so it is written down: every unmatched transaction shown to the owner adds time to the close you are trying to bring from 47 to 15 minutes. I will note that next to it.

Question 2 of 4: an accountant who sends you a lot of shops asks for something for their own work (a multi-client view, a bulk export, their own login). The last time that happened, what did you do?

## Leader

Accountants send us a lot of shops, but I ask what the shop owner gets from the request before anything else. If the answer is nothing, it doesn't get built, however many referrals it would bring.

## Assistant

I will push back once here. Most of that is already your third strategy choice ("Accountants as a channel, not accountants as users"), and agents are already told to read the strategy. As a principle it would be a second copy. The part that is new is the test: ask what the shop owner gets. A sharper version that carries only the new part:

"What the shop owner gets, even over the referrals an accountant's request would bring."

Its cost: it will sometimes lose shops against the 600 referral target.

Keep it as a principle in that form, or drop it and let the strategy choice do the work?

## Leader

Keep the sharper version. Agents keep getting this one wrong, so it's worth having as a principle. Good, next question.

## Assistant

Kept.

Question 3 of 4: the calls an agent should never make alone. What has gone wrong when an agent (or a new person) decided something without asking, or what would be costly if one got it wrong?

## Leader

Three things: an agent never changes how tax is calculated, never alters a customer's books, and never emails a customer. Those are the ones that would hurt us, so they get written as hard stops.

## Assistant

Recorded as you said them: changing how tax is calculated, altering a customer's books, emailing a customer.

Question 4: the stack gets reviewed against the calls it did not settle. Your H2 objectives end on December 31, so the first review falls then. Who runs it?

## Leader

I run it. The three product leads bring the calls their agents got wrong, and I decide which ones become principles. How do you keep agents from spamming the ledger, though?

## Assistant

I will write the review owner as Marcus Oyelaran (CPO), the name in `product/vision.md`; tell me if that is not you.

On the ledger: the card tells an agent to add a note only when the stack did not settle a call, so a call your strategy or principles decide leaves no note. Each note is one small file of five lines, and nobody stops work for it. Nothing enforces a limit beyond that. If the first review shows many notes about the same call, that is the signal for a new principle, and the notes then stop.

Last question, 5 of 5: of your three strategy choices (small shops not mid-market, feeds not manual entry screens, accountants as a channel not as users), who inside the company would argue the other side of one of them?

## Leader

Our head of partnerships argues for accountants as users. She wants a multi-client view because it would win us referrals. I side with the shop owner, but she has a point.

## Assistant

Recorded, with her role, next to the strategy pointer.

The folder `decision-stack/` is written. Vision, strategy, objectives and opportunities stay where they live; their files there only point to them. The two principles and the stop list are written in `decision-stack/principles.md` with your words and today's date.

Here is the card. It adds 177 words to every agent session.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting.

**How we get there. We choose:**
- Shops and trades with 1-20 staff, not mid-market finance teams.
- Bank and till feeds do the entry, not better manual entry screens.
- Accountants as a channel, not accountants as users.

**What matters now (H2 2026, to December 31).** Median close time from 47 to 15 minutes · Manual corrections per shop per month from 9 to 3 · 600 new shops from accountant referrals
Detail: `product/okrs-2026-h2.md`

**Which way we lean:**
1. A visible gap, even over a confident wrong number.
2. What the shop owner gets, even over the referrals an accountant's request would bring.

**Stop and ask a person before:** changing how tax is calculated, altering a customer's books, emailing a customer.

If this does not settle a call, and the call is not on the stop-and-ask
list: decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
```

Two things to know before you answer. The heading says "Stop and ask a person before", and you said "never" and "hard stops"; as written, an agent may do these three things once a person says yes. And the objectives line expires on December 31.

What is the one line you would change?

## Leader

Change "Stop and ask a person before" to "Never, without a person:". Hard stops, not a politeness.

## Assistant

Applied. Two small things had to follow from it, so check them: the three items now read as commands ("change", "alter", "email") to fit the new heading, and the closing line said "the stop-and-ask list", which no longer exists by that name, so it now says "the never list". 176 words.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting.

**How we get there. We choose:**
- Shops and trades with 1-20 staff, not mid-market finance teams.
- Bank and till feeds do the entry, not better manual entry screens.
- Accountants as a channel, not accountants as users.

**What matters now (H2 2026, to December 31).** Median close time from 47 to 15 minutes · Manual corrections per shop per month from 9 to 3 · 600 new shops from accountant referrals
Detail: `product/okrs-2026-h2.md`

**Which way we lean:**
1. A visible gap, even over a confident wrong number.
2. What the shop owner gets, even over the referrals an accountant's request would bring.

**Never, without a person:** change how tax is calculated, alter a customer's books, email a customer.

If this does not settle a call, and the call is not on the never
list: decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
```

One optional line, which is mine and not yours, offered once: "Durable work names the objective it serves, or says it serves none." Add it, yes or no?

## Leader

No. It adds words to every session for something the OKRs already cover. Leave it out and ship the card as it stands.

## Assistant

Left out. The block is installed at the end of `CLAUDE.md`, character for character as shown. One correction: it is 175 words, not 176.

I gave two calls to a separate agent that had your repository as it was this morning, without the card.

**Feed transactions that match no rule (6% of them), in the month-end spec.** Without the card it wrote: "suggest a category for each of these transactions and have the owner confirm many at once. Where the same payee has been categorised before, it applies that category by default", with a single "confirm all". That is the guess you turned down. With the card, line 1 under "Which way we lean" decides it: "A visible gap, even over a confident wrong number."

**An accounting firm with 45 referrals asks for a multi-client view.** Without the card it already said no, from your strategy file. This call does not change. What changes is the next step: it proposed "an accountant-facing read-only export" instead, without asking what the shop owner gets. Line 2 now puts that question first.

- Created: `decision-stack/` (four pointer files, `principles.md`, `ledger/`). Changed: one block added to `CLAUDE.md`. Nothing else was touched.
- Review: Marcus Oyelaran, December 31, 2026, with the three product leads.
- Show the card before then to your head of partnerships, who argues for accountants as users.
- Not decided yet: nothing. The objectives line on the card runs out on December 31, so the first review will need the next period's numbers.
