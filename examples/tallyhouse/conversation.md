## Leader

set up our decision stack

## Assistant

Your `CLAUDE.md` tells agents to write for a bookkeeper. Your strategy says these shops don't have one, so an agent that follows both writes for someone who isn't there.

Here is the card I'd put in `CLAUDE.md`, drafted from your three product files:

> **Where we're going.** A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting.
> *(vision.md, word for word)*
>
> **We choose**
> - Shops and trades with 1-20 staff, not mid-market finance teams. *(strategy.md)*
> - Bank and till feeds do the entry, not better manual entry screens. *(strategy.md)*
> - Accountants as a channel, not accountants as users. *(strategy.md)*
>
> **What matters now (July to December 2026).** Median close time from 47 to 15 minutes · manual corrections per shop per month from 9 to 3 · 600 new shops from accountant referrals.
> *(okrs-2026-h2.md. The dates are my reading of "H2", and they run out in eight days.)*

Missing: nothing you've written says what wins when two of these pull apart, what an agent must never do alone, or who reviews this.

What is wrong with this?

## Leader

Good catch on the bookkeeper line, fix it. The card is ok only if it says the product/ files are the source and win when they differ, I am not maintaining two copies, and I want to know how many words it adds to every session. The real gap is the first one you listed: my agents keep asking the same trade-off questions and different agents answer them differently.

## Assistant

Agreed on all three.

- **The bookkeeper line** will read: "Write for a shop owner, not an accountant: plain words, no jargon." I'll change it when we install the card.
- **The card** will open with: "A summary of `product/`. If they differ, `product/` wins." The new `decision-stack/` files will point to yours instead of repeating them.
- **Length:** 123 words in every session as it stands. The trade-off lines will add to that, and 200 is the limit. You'll see the final count before anything is written.

Now the trade-offs. Think of the last one an agent brought you, or that two agents answered differently: what was it, and which way did you go?

## Leader

A bank feed transaction that couldn't be matched. One agent specced guessing the category, another left it blank, and I went with leaving it unmatched and showing it to the owner. I'd rather have a visible gap than a confident wrong number.

## Assistant

That goes on the card as:

> 1. A visible gap, even over a month that looks complete.

I changed the second half because nobody argues for a wrong number. What you gave up is a finished-looking month, and some of the 15-minute close, since the owner now has a gap to deal with.

What is the next trade-off your agents keep bringing you?

## Leader

Good. Next one is settings: a spec hits a choice it can't settle, so the agent adds a toggle, and another agent on the same kind of spec just picks a default. I almost always want the default fixed, one right default over a setting.

## Assistant

> 2. One right default, even over a setting.

It costs you the shops that work differently and would have used the setting. For the times "almost always" doesn't hold, an agent can leave a note and you'll see it at the review.

Now the calls an agent shouldn't make alone. What has one done, or nearly done, that would have been costly if nobody had caught it?

## Leader

Good. I'm not waiting for an incident to write these down: an agent never changes how tax is calculated, never alters a customer's books, and never emails a customer. And you said an agent can "leave a note" for the review, so how do I keep them from spamming it?

## Assistant

Those three go on the card as written.

What keeps the notes down:

- An agent leaves one only when it had to choose between two reasonable options and no line on the card settled it. Facts, wording and formatting don't count.
- One new note per task at most.
- If the same call already has a note, the agent adds a line to that note instead of writing another. You see one note with a count.

Agents can still ignore those rules, so if the folder fills up with trivia, that's the first thing to fix at the review.

I'd set the first review for Friday 15 January. Your H2 objectives will have ended, and your half-yearly strategy review is due then anyway. Ten notes before that date would bring it forward.

Who runs it?

## Leader

Good. I run it, 15 January works. Show me the final card with the word count before you write anything.

## Assistant

165 words in every session. Nothing is written yet. This goes at the end of `CLAUDE.md`, exactly like this:

```markdown
<!-- decision-stack:start -->
## Decision stack

The vision, choices and objectives here summarise `product/`. If they differ,
`product/` wins.

**Where we're going.** A shop owner closes the month in ten minutes and trusts
every number, without ever learning accounting.

**We choose**
- Shops and trades with 1-20 staff, not mid-market finance teams.
- Bank and till feeds do the entry, not better manual entry screens.
- Accountants as a channel, not accountants as users.

**What matters now (July to December 2026).** Median close time from 47 to 15
minutes · manual corrections per shop per month from 9 to 3 · 600 new shops
from accountant referrals.

**When two good options compete**
1. A visible gap, even over a month that looks complete.
2. One right default, even over a setting.

**Never:** change how tax is calculated, alter a customer's books, or email a
customer.

When a line above settles a call, make it and name the line. When none does,
make the call, keep going, and leave a note as `decision-stack/ledger/README.md`
describes. More detail: `decision-stack/`.
<!-- decision-stack:end -->
```

- **Changed since you saw it:** the opening line now says which parts come from `product/`. The two trade-offs and the never list aren't in those files, so the card is their only home.
- **Also in `CLAUDE.md`:** "Write for a bookkeeper, not an accountant" becomes "Write for a shop owner, not an accountant". The rest of that line stays.
- **New:** a `decision-stack/` folder. It points to your `product/` files, keeps where each trade-off came from and what it costs, and holds the notes. Your `product/` files don't change.
- **Goes stale first:** the objectives line, on 31 December. It needs the new half's numbers when you have them, or at the review on the 15th.
- **Review owner:** I don't have your name, so it will say "Product lead".

Shall I install it?

## Leader

Good. 165 is fine, install it. Review owner is Marcus Oyelaran, CPO, not "Product lead".

## Assistant

It's installed: 165 words, and the check passes. You're down as the review owner.

Then I tried it on your unmatched transaction. Two fresh agents wrote the month-end spec, one with the card and one with your original files.

| | Without the card | With the card |
| --- | --- | --- |
| Can't match it | Leaves it unsorted, never guesses, shows the owner | The same |
| Why | Worked it out from "trusts every number" | Named line 1 |
| Can the month close with gaps? | Yes, own judgement | Yes, own judgement, and left you a note |
| Settings | Doesn't come up | None, named line 2 |
| Emails to the owner | Doesn't come up | Ruled out, because of the never list |

**The card did not change the main call.** Both made yours. What it added was a named reason and a note about the one thing it doesn't settle: whether a gap should stop the month from closing. This was one run of each, so it doesn't show that your agents will now agree every time.

**It also got something wrong.** The agent read the never list as limits on the product. It ruled out emailing owners, and ruled out ever matching those transactions after the month closes. You said "an agent never", and I had shortened it to "Never". This version puts your words back and adds one sentence:

```markdown
**An agent never** changes how tax is calculated, alters a customer's books, or
emails a customer. This limits what agents do, not what the product can do.
```

I ran the same task once with it, and the misreading went away. Nothing else on the card changes, and it goes from 165 to 178 words.

Shall I swap that line in?

## Leader

Good, swap it in. 178 is fine, and yes, I meant the agents, not the product. Leave the note about gaps and closing the month where it is, I'll settle it on the 15th.

## Assistant

Done: 178 words, and the check passes. The note was only in my test copy, so I've put it in your ledger.

- **Changed:** `CLAUDE.md`, with the card and the shop owner line. **Added:** `decision-stack/`. Nothing in `product/` changed.
- **Still open:** whether a gap stops the month from closing, and the objectives for after 31 December.
- **Review:** you, on Friday 15 January. I didn't ask who would argue against your three strategy choices. If someone comes to mind, show them the card first.
