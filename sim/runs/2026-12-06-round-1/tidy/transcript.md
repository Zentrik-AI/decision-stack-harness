## Leader

set up our decision stack

## Assistant

I read the repository first. Most of your stack is already written down, so this will be short.

| Layer | Found | Where | Read |
| --- | --- | --- | --- |
| Vision | "A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting." | `product/vision.md` | Usable. Nobody else's name fits in it. |
| Strategy | Three choices, each with a "not": "Shops and trades with 1-20 staff" not mid-market; "Bank and till feeds do the entry" not better manual entry screens; "Accountants as a channel" not accountants as users | `product/strategy.md` | Usable. Each one names what you give up and why. |
| Objectives | "Median close time from 47 to 15 minutes", "Manual corrections per shop per month from 9 to 3", "600 new shops from accountant referrals" | `product/okrs-2026-h2.md` | Usable. Outcomes, three of them. No owners named. |
| Opportunities | "Opportunities: Zentrik workspace (MCP), never copied here." | `CLAUDE.md` | Usable as a pointer. It does not say how an agent finds the ones for its task. |
| Principles | One rule: "Write for a bookkeeper, not an accountant: plain words, no jargon." | `CLAUDE.md` | Missing as a layer. Nothing tells an agent which way to lean when two good things collide. |

There is also no list of calls an agent must never make alone.

Principle candidates, derived from what you already wrote:

1. **Plain words a shop owner would use, even over accounting precision.** From `CLAUDE.md`: "Write for a bookkeeper, not an accountant".
2. **Fewer manual entries, even over giving owners more control of each entry.** From `product/strategy.md`: "Every manual entry is a place to be wrong."
3. **What the shop owner needs, even over what an accountant asks us to build.** From `product/strategy.md`: "building their workflows would pull us toward practice software."
4. **Saying no to a larger customer, even over the revenue.** From `product/strategy.md`: "Mid-market wants controls we would have to build for years."

I will leave vision, strategy and OKRs where they are and point to them. What I need from you is the principles and the stop-and-ask list: four questions at most.

First one. Of those four candidates, which would you actually use to settle an argument on your team, and which are wrong or just restating the strategy? Edit freely.

## Leader

Number 3 is the one I'd use: owner over accountant. 1 is already in CLAUDE.md, 2 and 4 just restate strategy, so cut them.

I'd add the trade-offs my agents keep answering differently:
- Unmatched feed transaction: leave it unmatched and show it to the owner, never guess the category.
- A spec could add a setting: fix one right default instead.

That's four, so cut it down to five at most.

## Assistant

Cut 2 and 4. I read "that's four" as keeping the plain-words rule alongside your three, so the list is:

1. What the shop owner needs, even over what an accountant asks us to build.
2. Leave an unmatched feed transaction unmatched and show it to the owner, even over a faster close.
3. One right default, even over a setting that lets each shop choose.
4. Plain words a shop owner would use, even over accounting precision.

Your two additions named what to do but not what it costs, so I supplied the "even over" half of 2 and 3 myself. I picked "a faster close" for 2 because guessing the category is what would move your 47-to-15-minute number fastest, and that is where an agent will be tempted.

Second question: are the "even over" halves of 2 and 3 the right cost, in your words? Fix whichever is off.

## Leader

Number 2 is right, "even over a faster close" works. For 3, make it "even over a setting that lets each shop choose" and keep it. That's four, good. Last two things: how many words does the CLAUDE.md block add to every session, and how do you keep agents from spamming the ledger?

## Assistant

Four principles, locked as written.

Words: the card is capped at 200, and the block adds a heading and one pointer line on top, about 12 more. Yours will come in under the cap; I will give you the exact count when I show the block, before anything is written to `CLAUDE.md`.

Ledger: there is no hard limit. What holds it down is the entry rule on the card and in the file: an agent writes one only when the card did not settle a call, two lines pulled in opposite directions, or a line was too vague to use. Routine calls the card does settle get no entry. The review reads the file and clears it. If it turns out noisy, that is something the first review should tighten; I would rather tell you that than promise a guard that is not there.

Third question, the stop-and-ask list: the calls an agent must never make alone. Nothing in the repository says, so here is a draft to react to, guessed from your strategy and OKRs:

- Building anything for accountants as users.
- Adding a new manual entry screen or a new setting.
- Changing an OKR, a key result target, or `product/strategy.md`.
- Anything that changes a number an owner has already seen in a closed month.

Which of these are real, which are wrong, and what is missing?

## Leader

First and fourth are real. Never change how tax is calculated, never alter a customer's books, never email a customer. The accountant one and the closed-month one are covered by those, so cut them. Drop the new-setting item too, principle 3 already handles it.

## Assistant

Stop-and-ask list, in your words: changing how tax is calculated, altering a customer's books, emailing a customer. I cut the accountant, closed-month and new-setting items as you said. You did not mention the one about changing an OKR or `product/strategy.md`, so I have left it out; say so when you see the card if it belongs.

Last question. `CLAUDE.md` says opportunities live in the Zentrik workspace. When an agent starts a spec, how should it find the opportunity it serves there: search by the OKR it is working toward, by a tag, or does a person hand it the opportunity?

## Leader

Opportunities are handed to the agent by a person. A PM names the opportunity when they start the spec, and the agent doesn't search for it. If none is named, the agent asks.

## Assistant

Written into `decision-stack/opportunities.md` in those words. That was the last question. Here is the card, 188 words:

---
**Where we're going.** A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting.

**How we get there. We choose:**
- Shops and trades with 1-20 staff, not mid-market finance teams.
- Bank and till feeds do the entry, not better manual entry screens.
- Accountants as a channel, not accountants as users.

**What matters now (H2 2026).** Month-end takes minutes · Owners trust the numbers · Accountants send us shops.
Detail: `objectives.md`

**Which way we lean:**
1. What the shop owner needs, even over what an accountant asks us to build.
2. Leave an unmatched feed transaction unmatched and show it to the owner, even over a faster close.
3. One right default, even over a setting that lets each shop choose.
4. Plain words a shop owner would use, even over accounting precision.

**Stop and ask a person before:** changing how tax is calculated, altering a customer's books, emailing a customer.

Durable work names the objective it serves, or says it serves none.
If this card does not settle a call: decide, keep going, and add an entry to `LEDGER.md`.
---

The rest is in `decision-stack/`: vision and strategy with their sources, pointers to your OKR file and the Zentrik workspace, the four principles with the call each settles, and a ledger with two open entries (no owners on the objectives; whether an agent may change an OKR or the strategy file alone).

What is the one line on this card you would change?

## Leader

Good. The 188 is fine. The one line I'd change is "Durable work names the objective it serves, or says it serves none." Cut it, nobody asked for that rule.

## Assistant

Cut. That line came from the template, not from you. The card is now 176 words.

Here is exactly what I would add to the end of `CLAUDE.md`. Nothing else in that file changes, and no other file outside `decision-stack/` is touched. The block is 190 words, loaded every session.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting.

**How we get there. We choose:**
- Shops and trades with 1-20 staff, not mid-market finance teams.
- Bank and till feeds do the entry, not better manual entry screens.
- Accountants as a channel, not accountants as users.

**What matters now (H2 2026).** Month-end takes minutes · Owners trust the numbers · Accountants send us shops.
Detail: `objectives.md`

**Which way we lean:**
1. What the shop owner needs, even over what an accountant asks us to build.
2. Leave an unmatched feed transaction unmatched and show it to the owner, even over a faster close.
3. One right default, even over a setting that lets each shop choose.
4. Plain words a shop owner would use, even over accounting precision.

**Stop and ask a person before:** changing how tax is calculated, altering a customer's books, emailing a customer.

If this card does not settle a call: decide, keep going, and add an entry to `LEDGER.md`.

Layers, when you need more than the card: `decision-stack/`.
<!-- decision-stack:end -->
```

Shall I write it?

## Leader

Good, write it.

## Assistant

Done.

- Created: `decision-stack/` with `CARD.md`, `vision.md`, `strategy.md`, `objectives.md`, `opportunities.md`, `principles.md` and `LEDGER.md`.
- Changed: one marked block added at the end of `CLAUDE.md`. No other file was touched.
- First review: 31 December 2026, the end of the H2 objectives period. Two ledger entries are waiting for it.
