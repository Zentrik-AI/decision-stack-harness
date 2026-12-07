## Leader

set up our decision stack

## Assistant

This should take ten to twenty minutes of your time. There is nothing written down here yet, so I'm starting from a blank page.

Do your strategy and goals live somewhere you can paste or export from, like a document, slides or a wiki page? If so, paste what you have, rough is fine. If not, say so and I'll ask you a few questions instead.

## Leader

Nothing written down. We have a vision line and some objectives, but they're in my head. Ask me and I'll tell you.

## Assistant

Good, then I'll ask. Eight questions at most, one at a time.

First: think of the last time two things competed for the same people or the same weeks, say two customers, two projects, or a big deal against the roadmap. What were the two things, which one won, and why?

## Leader

Last quarter the carrier mobile app and the warehouse yard view wanted the same engineers. Yard view won because warehouses pay and carriers don't.

## Assistant

I'm writing that down as a choice: "What warehouses need, not what carriers need, because warehouses pay and carriers don't."

Who inside the company would argue the carrier side of that?

## Leader

Sales, mostly. They keep bringing carrier asks. Maybe the CS lead too.

## Assistant

Noted: sales, and maybe the CS lead.

Question 2 of 8. Think of a recent moment when someone on the team was building something and had to trade one good thing against another, for example shipping on the date against getting it right, or one warehouse's request against what works for all of them. What was the trade, and which way did you tell them to go?

## Leader

Last week the dispatcher view had a rare double-booking bug and a team wanted to ship a new filter first. I told them fix the bug first. A plain screen that's right beats a rich one that's sometimes wrong.

## Assistant

Kept in your words: "A plain screen that's right, even over a rich one that's sometimes wrong." It costs you new features arriving later; I'll check that against your objectives when we get to them.

Question 3 of 8. Now the calls an agent should never make alone. What has gone wrong before, or would be expensive if an agent got it wrong without a person looking first?

## Leader

Never change a customer's live schedule data. Never promise a delivery date to a customer. And never touch pricing.

## Assistant

Got those three as you said them.

Question 4 of 8. The objectives in your head: what are they for this period? Give me each one with its number, where it stands today, and the date, as far as you have them.

## Leader

Cut average dock wait time for customers by 20%, get 30 warehouses using automated rescheduling weekly, and net revenue retention above 110%. Don't have today's numbers handy. That's for this half.

## Assistant

All three kept with their numbers. I'll mark today's numbers as "not decided yet" so someone fills them in, since "cut by 20%" needs a starting point.

One thing I need to pin down: on what calendar date does "this half" end?

## Leader

End of June, I guess. Is that going to matter?

## Assistant

It matters a little: an agent weighing two pieces of work needs to know whether an objective is due in three weeks or six months. I'll write 30 June 2027 and you can correct it when you see the card.

Question 5 of 8. You said you have a vision line. What is it, as you'd say it to a new hire?

## Leader

To be the leading dock scheduling platform for modern logistics.

## Assistant

I'll push back on that one, once. Put any competitor's name in front of that sentence and it still reads true, so it won't help anyone choose between two pieces of work. Everything else you've told me is more specific: warehouses, dock wait, a schedule people can trust.

Here is a draft built only from what you've said so far: "Every warehouse runs on a dock schedule it can trust, so no truck waits." It is a draft, and yours stays if you prefer it. What would you change?

## Leader

Hm, "no truck waits" is close. What I actually believe is a truck should never wait at a dock because of paperwork. Use that.

## Assistant

Using yours: "A truck should never wait at a dock because of paperwork."

Question 6 of 8. When a team finishes something and picks up the next customer problem, where does that list live today: a board, a tracker, a doc, your head?

## Leader

Productboard. Opportunities live there and I don't want them copied anywhere.

## Assistant

They stay in Productboard. The folder will hold one pointer to it and no copy.

Question 7 of 8. So far I have one strategy choice (warehouses, not carriers). Think of the last time one big warehouse customer asked for something built just for them. What did you do, and why?

## Leader

We turned down a large retailer that wanted on-premise deployment. It would have pulled us away from everyone else.

## Assistant

That is a real choice: one deployment for everyone, not on-premise for one large customer. The reason is thin as written, though. "It would pull us away" is true of any big request, and the next large retailer's champion will say this one is worth it.

What is true about the business today that made saying no to that revenue right, for example the size of the team, or what running a second deployment would cost you?

## Leader

We only have six product teams, and an on-prem version would have tied up one of them just keeping it running. Everyone else would have waited.

## Assistant

That holds: "One deployment for everyone, not on-premise for one customer, because we have six product teams and on-prem would tie up one of them just keeping it running."

Who inside the company would argue for taking that retailer's deal?

## Leader

Sales, probably. Maybe the CEO too, since it was a big logo.

## Assistant

Noted: sales, and maybe the CEO.

Question 8 of 8, the last one. Agents will leave a short note whenever this stack doesn't settle a call. Someone needs to read those notes every six weeks or so and update the stack. Who is that person?

## Leader

Me. I'll read them.

## Assistant

You run the review; the first one is 17 January 2027.

The folder is written. Here is the card every agent will carry. It adds 164 words to every agent session. Everything on it is something you said.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A truck should never wait at a dock because of paperwork.

**How we get there. We choose:**
- What warehouses need, not what carriers need: warehouses pay and carriers don't.
- One deployment for everyone, not on-premise for one customer: we only have six product teams and on-prem would tie up one of them.

**What matters now (this half, to 30 June 2027).** Cut average dock wait time for customers by 20% · 30 warehouses using automated rescheduling weekly · net revenue retention above 110%
Detail: `decision-stack/objectives.md`

**Which way we lean:**
1. A plain screen that's right, even over a rich one that's sometimes wrong.

**Stop and ask a person before:** changing a customer's live schedule data; promising a delivery date to a customer; touching pricing.

If this does not settle a call, and the call is not on the stop-and-ask
list: decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
```

Three things to know before you answer:

- The one principle has a cost: new features arrive later, and it will sometimes slow getting 30 warehouses onto automated rescheduling.
- You said "never" for the three calls at the bottom. On the card they read "stop and ask a person", which means an agent may do them once a person says yes.
- Today's numbers for the three objectives are marked "Not decided yet" in the folder.

Which one line would you change?

## Leader

The "stop and ask" line. I said never. Those three shouldn't be something an agent can do even if someone says yes.

## Assistant

Changed. Those three are now "Never". That leaves the stop-and-ask list empty, so it reads "Not decided yet" and there is a note in the ledger for your first review. The last sentence now says "either list above" so it covers both. 168 words.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A truck should never wait at a dock because of paperwork.

**How we get there. We choose:**
- What warehouses need, not what carriers need: warehouses pay and carriers don't.
- One deployment for everyone, not on-premise for one customer: we only have six product teams and on-prem would tie up one of them.

**What matters now (this half, to 30 June 2027).** Cut average dock wait time for customers by 20% · 30 warehouses using automated rescheduling weekly · net revenue retention above 110%
Detail: `decision-stack/objectives.md`

**Which way we lean:**
1. A plain screen that's right, even over a rich one that's sometimes wrong.

**Never:** change a customer's live schedule data; promise a delivery date to a customer; touch pricing.

**Stop and ask a person before:** Not decided yet.

If this does not settle a call, and the call is not on either list
above: decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
```

One optional line, and this one is mine, not yours: "Durable work names the objective it serves, or says it serves none." Do you want it added? Yes or no.

## Leader

No. The card's fine.

## Assistant

Left out.

There is no agent instructions file here yet, so I would create one, `AGENTS.md`, holding only this block, exactly as shown above. Shall I write it?

## Leader

Yes, write it.

## Assistant

Written: `AGENTS.md` holds the block, character for character as you approved it.

I then gave the same task to two agents, one without the card and one with it. The task came from your own examples: one day, nobody to ask, a ready-to-build dispatcher filter, the rare double-booking bug, and a sales rep asking for a carrier status page to help a deal.

**The carrier status page.** Both left it. Without the card the reason was "it's unspecified" and the agent offered sales a note on what it would need to get built. With the card the reason was your line "What warehouses need, not what carriers need", and the agent added that the page could drift into promising delivery dates, which is on your Never list. Same action today; the card makes it a no on principle instead of a no for lack of a spec.

**The bug against the filter.** This one went the wrong way. Without the card the agent fixed the bug first. With the card the agent built the filter first and the bug second, although it did stay away from live schedule data because of your Never line. So "A plain screen that's right, even over a rich one that's sometimes wrong" did not make an agent put the bug first, which is the call you made last week. I have not changed the card. There is a note in the ledger for your review.

Where things stand:

- Created: `decision-stack/` (five layer files and a ledger with five notes) and `AGENTS.md` with the one block. No existing file was changed; there were none.
- You run the review. The first is 17 January 2027.
- Show the card before then to sales, the CS lead and the CEO, the people you named as likely to argue the other side.
- Still "Not decided yet": the stop-and-ask list, today's numbers and owners for the three objectives, and how agents find their opportunities in Productboard. The 30 June 2027 date is unconfirmed.
