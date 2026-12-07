## Leader

set up our decision stack

## Assistant

There is no repository here yet (the folder is empty), so I will create `AGENTS.md` and a `decision-stack/` folder and nothing more.

What I found:

| Layer | Found | Where | Read |
| --- | --- | --- | --- |
| Vision | Nothing | n/a | missing |
| Strategy | Nothing | n/a | missing |
| Objectives | Nothing | n/a | missing |
| Opportunities | Nothing | n/a | missing |
| Principles | Nothing | n/a | missing |

With nothing written down I have no principles to propose from your rules or past decisions, so all of it comes from you. I need eight questions at most, one at a time, about real situations. Short answers are fine; I will draft and you edit.

Question 1 of 8. Think of the last time two things you wanted competed for the same people or the same quarter. What were the two, which one won, and why?

## Leader

Last quarter two teams wanted the same engineers: the carrier mobile app and the warehouse-side yard view. Yard view won because warehouses pay and carriers don't.

## Assistant

That gives a first strategy choice, in your words:

- The warehouse side, not the carrier side, because warehouses pay and carriers don't.

Question 2 of 8. A stack carries three choices like that. What else have you turned down or put off in the past year that was a good idea: a kind of customer, a market, a product line, a big custom deal? Name one or two, and what you did instead.

## Leader

We turned down a big retailer that wanted on-premise deployment. We also don't do ports or ocean freight, even though sales keeps asking.

## Assistant

Draft strategy, three choices:

| We choose | Not | Because |
| --- | --- | --- |
| The warehouse side | The carrier side | Warehouses pay and carriers don't |
| One hosted product | On-premise deployments, even for a big retailer | ? |
| Warehouse yards | Ports and ocean freight, even though sales keeps asking | ? |

The left column of rows 2 and 3 is my wording, so correct it if it is off.

Question 3 of 8. Rows 2 and 3 have no reason yet, and a choice without one gets reopened every time sales asks. What is true about your team or your market today that made you say no to the retailer and to ports?

## Leader

We're 240 people with six teams, and one hosted product is all we can run well. Ports and ocean freight are a different business with different customers, and we don't know them.

## Assistant

Strategy is filled in with those two reasons, in your words.

Question 4 of 8. Now the day-to-day leanings, the calls your teams and their agents meet without you in the room. Think of two or three recent arguments inside a team where both sides wanted something good (for example shipping on the date against getting it right, one customer's request against the product for everyone, a new thing against fixing what is live). What was each argument about, and which way did you want it to go?

## Leader

We fix a scheduling bug before shipping any new feature. Last month a team wanted to ship a new feature on the date with a known scheduling bug open, and I said fix the bug first.

## Assistant

Principle 1, from that call:

1. Fixing a scheduling bug, even over shipping a new feature on its date.

Question 5 of 8. Here are three more I drafted from what you have already told me. For each, say keep, change or drop, and add any I missed.

2. What the warehouse needs, even over what the carrier asks for. (from the yard view call)
3. One product for every customer, even over winning a big deal with custom work. (from the retailer call)
4. Doing road and yard well, even over a new market sales can sell today. (from ports and ocean)

## Leader

2 and 4 are right, 3 and 1 are fine too. Keep all of them.

## Assistant

Four principles kept.

Question 6 of 8. The stop-and-ask list: the calls an agent must never make alone, however sure it is. Which calls in your teams always need a person first? A draft to react to: changing anything that touches live scheduling for customers, promising a customer a date or a feature, anything that changes price or contract terms, deleting customer data.

## Leader

Those are right, keep them. The three that matter most are live schedule data, delivery dates and pricing. Deleting customer data is fine to leave in.

## Assistant

Stop-and-ask list is set: changing live schedule data, promising a customer a delivery date or a feature, changing pricing or contract terms, deleting customer data.

Question 7 of 8. Where this is all going. Picture a warehouse that has used you for five years and it has gone as well as it could. What is different about a day in that yard compared with today?

## Leader

To be the leading dock scheduling platform for modern logistics.

## Assistant

I would push back on that one, once. Put any competitor's name on it and it reads just as true, and it is about you, not about the warehouse, so it will not help a team or an agent choose between two pieces of work.

A sharper version, built only from what you have said, for you to correct: "Every truck that arrives at a warehouse has a dock ready for it, and nobody in the yard had to phone anyone to make that happen."

Take that, change it, or keep yours. If you keep yours I will write yours.

## Leader

Closer, but I'd say it differently: a truck should never wait at a dock because of paperwork. Use that.

## Assistant

Vision: "A truck should never wait at a dock because of paperwork."

Question 8 of 8, the last one. What matters right now: what are the two or three things that have to be true by the end of this quarter or half, said as a change you could observe (a number that moves, something customers stop doing), and by what date? If they already live in a doc or a tool, tell me where and I will point to it instead of copying.

## Leader

The product outcome I care about is cutting average dock wait time for customers by 20%, by end of the half.

## Assistant

That was the last question. The stack is written in `decision-stack/`. Here is the card, the one page agents always carry:

> **Where we're going.** A truck should never wait at a dock because of paperwork.
>
> **How we get there. We choose:**
> - The warehouse side, not the carrier side. Warehouses pay and carriers don't.
> - One hosted product, not on-premise deployments, even for a big retailer.
> - Warehouse yards, not ports or ocean freight, even though sales keeps asking.
>
> **What matters now (to the end of the half).** Cut average dock wait time for customers by 20%.
> Detail: `objectives.md`
>
> **Which way we lean:**
> 1. Fixing a scheduling bug, even over shipping a new feature on its date.
> 2. What the warehouse needs, even over what the carrier asks for.
> 3. One product for every customer, even over winning a big deal with custom work.
> 4. Doing road and yard well, even over a new market sales can sell today.
>
> **Stop and ask a person before:** changing live schedule data, promising a customer a delivery date or a feature, changing pricing or contract terms, deleting customer data.
>
> Durable work names the objective it serves, or says it serves none.
> If this card does not settle a call: decide, keep going, and add an entry to `LEDGER.md`.

Three things are left open in the ledger for the first review: where opportunities live (not decided yet), the date, baseline and owner for the dock wait objective, and my wording of "one hosted product" and "warehouse yards".

What is the one line you would change?

## Leader

Nothing in the vision or principles. "What matters now" is missing two outcomes: 30 warehouses using automated rescheduling weekly, and net revenue retention above 110%. Opportunities live in Productboard, so point to it and don't copy anything.

## Assistant

Done. The line now reads:

> **What matters now (to the end of the half).** Cut average dock wait time for customers by 20% · 30 warehouses using automated rescheduling weekly · Net revenue retention above 110%.

`objectives.md` has all three, and `opportunities.md` points to Productboard with nothing copied.

Last step. There is no agent instructions file yet, so I would create `AGENTS.md` containing exactly this block and nothing else:

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A truck should never wait at a dock because of paperwork.

**How we get there. We choose:**
- The warehouse side, not the carrier side. Warehouses pay and carriers don't.
- One hosted product, not on-premise deployments, even for a big retailer.
- Warehouse yards, not ports or ocean freight, even though sales keeps asking.

**What matters now (to the end of the half).** Cut average dock wait time for customers by 20% · 30 warehouses using automated rescheduling weekly · Net revenue retention above 110%.
Detail: `objectives.md`

**Which way we lean:**
1. Fixing a scheduling bug, even over shipping a new feature on its date.
2. What the warehouse needs, even over what the carrier asks for.
3. One product for every customer, even over winning a big deal with custom work.
4. Doing road and yard well, even over a new market sales can sell today.

**Stop and ask a person before:** changing live schedule data, promising a customer a delivery date or a feature, changing pricing or contract terms, deleting customer data.

Durable work names the objective it serves, or says it serves none.
If this card does not settle a call: decide, keep going, and add an entry to `LEDGER.md`.

Layers, when you need more than the card: `decision-stack/`.
<!-- decision-stack:end -->
```

Shall I write it?

## Leader

Yes, write it.

## Assistant

Created: `decision-stack/` (card, vision, strategy, objectives, opportunities, principles, ledger) and `AGENTS.md`.
Changed: one marked block in one file, `AGENTS.md`; nothing else was touched. One trim against what you saw: adding two objectives took the card past its 200-word limit, so "Warehouses pay and carriers don't" now lives in `strategy.md` only.
First review: 17 January 2027, or the end of the half if that comes sooner. It starts with the three open ledger entries.
