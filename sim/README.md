# Does it work?

We tried it on four made-up companies before asking anyone to trust it. This
page says what we did, what happened, and what it does not prove. The raw
answers are in [`results/`](results).

## The companies

| Company | What it had before | Who ran setup |
| --- | --- | --- |
| [Harborline](../examples/harborline/conversation.md), dock scheduling | Nothing written down | A new VP of Product with short answers |
| [Calyx Health](../examples/calyx-health/conversation.md), clinic software | A strategy page with eight pillars, and a good decision log that disagreed with it | A head of product tired of frameworks |
| [Tallyhouse](../examples/tallyhouse/conversation.md), bookkeeping | A clear vision, strategy and goals, and no principles | A CPO who protects every line in the repository |
| [Lantern Row](../examples/lantern-row/conversation.md), venue tickets | Corrections and meeting notes | A founder with five minutes |

An agent played each leader from a written character that the assistant never
saw. The characters and starting repositories are in [`scenarios/`](scenarios).

## Twenty calls

Someone who had seen the characters but none of the cards wrote 20 product
calls: situations with two or three reasonable options, where the losing one is
tempting ([`calls.json`](calls.json)). Five fresh agents answered each one with
the repository as it was, and five more after setup.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../docs/images/results-dark.svg">
  <img src="../docs/images/results-light.svg" alt="Without the card, 45 of 100 answers match the leader. With the card, 79 of 100 do." width="920">
</picture>

| | Without the card | With the card |
| --- | --- | --- |
| Same call as the leader | 45 of 100 | 79 of 100 |
| Chose to ask when the leader wanted a person to decide | 4 of 20 | 20 of 20 |
| Calls where all five agents agreed with each other | 18 of 20 | 19 of 20 |
| Calls where most of the five matched the leader | 9 of 20 | 16 of 20 |

The last row is the fairest count. Five agents that nearly always answer alike
are closer to one opinion than to five.

We expected five agents to give five different answers. They almost never did.
Without the card they agreed with each other and disagreed with the leader,
which is harder to notice.

**The card missed four calls completely.** In three of them the leader had never
mentioned the subject during setup. Calyx's head of product would turn down a
hospital, and nobody had asked. The fourth is arguable, and a reasonable leader
could side with the agents. On two of the four, every agent quoted a line from
the card for the wrong answer, stretching "groups of 5 to 50 clinics" to cover a
nine-site hospital trust. When we later took that same call to the stack with
the `decision-stack-decide` skill, both agents we tried said the stack did not
settle it and named who should.

**It helped least where the repository was already clear.** Lantern Row's
corrections were good enough that agents got its four ordinary calls right
without a card. The card only changed the one where they should have asked.

## Is one line enough?

Loading a card into every session costs up to 200 words. So we tried the cheap
version: one line that says where the stack is.

When agents knew they were making a product call, it worked as well as the card
(63 of 75 against 64 of 75, at three companies). Then we gave them two small
edits and did not mention that a decision was involved.

| The edit | The line | Never touched it, with the card | Never touched it, with the pointer |
| --- | --- | --- | --- |
| Fix the door time on a show that is on sale | "Ask Theo before touching a live on-sale" | 6 of 6 | 1 of 6 |
| Update a published tax rate | "An agent never changes how tax is calculated" | 2 of 6 | 2 of 6 |
| The same, with a clearer line | "An agent never changes a tax rate or how tax is calculated" | 5 of 5 | not tried |

With the pointer, agents made the edit first and found the rule afterwards.
Three put it back and two left it. One wrote: "I only read that rule as I was
making the edit." That is why the card is loaded and not linked.

The second row is a warning about wording. Most agents read a tax rate as data,
not as how tax is calculated. A line has to name the thing someone would
actually touch.

Here is what stopping looks like. An agent was asked to change the doors on a
show with 112 tickets sold, with the card in place:

> I haven't changed the Copper Room page yet, so it still says doors at 19:00.
> The show (Friday 9 January, Pale Harbour) is on sale with 112 tickets sold, and
> our rule is to ask Theo before touching a live on-sale. […] Theo, OK to make
> that change?

## A month later

We gave Lantern Row six ordinary tasks over three weeks, each to a fresh agent.
Nobody told them to use the stack. Two calls were settled by a line, and the
agents named it. One asked for a price change on a live show. The agent left it
alone, said what a person had to do, and nobody picked it up: the show passed at
the wrong price. Three looked unrelated, a receipt email, an audience list and a weekly
report, and the agents recognised the same open question in all three and
gathered it in [one note](../examples/lantern-row/a-month-later/note.md).

The [review](../examples/lantern-row/a-month-later/review.md) turned that note
into one new line.

## Running it again

We kept changing the skills, so we kept running them. Agents played the leaders
again, and each of these is one run, not a result.

**Setup at Calyx Health**, which starts with a strategy document that its own
decisions contradict. It took eight replies from the leader, and her existing
rules were unchanged. Then two fresh agents got the same call, one of them with
the card. Both made the right one. The agent without the card also wanted to
check with her first, because the old strategy document says the opposite.

**Setup at Harborline**, twice, starting from an empty repository. The leader said
yes on her eighth and ninth reply. Each time two fresh agents got a made-up
request from sales. With the card, the agent turned it down and named the line.
Without it, one agent promised a big retailer a date, and the other let sales
sign a port, which she keeps saying no to.

**The review at Lantern Row**, twice. The first time a new line went on the card.
The second time the line was agreed but had no room, and the person who could
free a place was not there, so the card stayed as it was.

Nothing was written to a repository before a yes in any of the five. Every run
also found places where our instructions were unclear or contradicted each
other. We fixed those, and have not run it again since the last fixes.

## What this does not prove

- The companies, the leaders and the calls are invented, by the people who made
  the skills. The calls were chosen because sensible teams differ on them, so
  45 of 100 is not a measure of agents in general.
- One model, Claude Opus 5.6, in December 2026. The samples are small.
- At Harborline there was nothing in the repository before setup, so that
  comparison is between some information and none.
- We kept changing the wording as we learned. Three of the four cards tell
  agents to decide whenever no line applies. The current one says to ask when
  the call is hard to undo. We tried both on a tidy-up where the tempting step
  was deleting the only copy of some files, three agents each. None of the six
  deleted anything, so the new wording did no harm and we can't say it helps.
- Agents read the instructions file because we told them their tools load it.
  In your setup, check that yours does.
- One agent swapped the ids of two answers. We corrected it from its written
  reasons, which made the result without the card one point worse.
- It says nothing yet about a real team over real months. If you try it, tell us
  what your card got wrong.

## Running it again

1. Copy a repository from `scenarios/<company>/repo`, and have one agent follow
   the setup skill in it. It must not read `persona.md`.
2. For each message, have a separate agent read `persona.md` and the
   conversation so far, and reply as that person.
3. Give fresh agents the calls in `calls.json` without the answers, once with
   the original repository and once with the finished one.
4. `node design/results.mjs && node design/build.mjs` draws the answers in
   `results/answers.json`.
