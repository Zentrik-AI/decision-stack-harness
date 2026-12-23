## Leader

set up our decision stack

## Assistant

The repository is empty, so there is nothing for me to draft from yet. One question gets us a first draft:

Tell me about the last three times you had to pick between two good things. A line each is enough: what won, what lost, and why. If your strategy is written down anywhere, paste that too, however rough.

## Leader

Last quarter the yard view beat the carrier mobile app for the same engineers, because warehouses pay us and carriers don't. We also turned down a big retailer that wanted on-prem, since we're not doing on-prem for one logo. And sales keeps asking for ports and ocean freight, and the answer's still no, we do warehouses.

## Assistant

You said no to ports and ocean freight flat out. You said no to on-prem "for one logo", which leaves the door open if three logos ask. An agent, or a salesperson, would read those two very differently.

Here is the card as a draft:

> **We choose**
> - Warehouses, who pay us, not carriers, ports or ocean freight. *(the yard view call, and your answer to sales)*
> - One hosted product, not on-prem. *(the retailer; that it holds for everyone is **my reading**)*
>
> **When two good options compete**
> 1. What many warehouses need, even over what one big customer asks for. *(**my reading** of the retailer call)*

Missing: where you're going, what matters this quarter with its number, what an agent must never do alone, and who reviews this.

What is wrong with this?

## Leader

Good catch on on-prem, it's a no for everyone, not just that one. The "two good options" part is thin though. The real first rule is we fix a scheduling bug before we ship any new feature, then the many-warehouses-over-one-big-customer thing, which is right.

## Assistant

Changed. On-prem is now a flat no, and that section reads:

> 1. Fixing a scheduling bug, even over shipping a new feature.
> 2. What many warehouses need, even over what one big customer asks for.

Now the calls nobody should hand to an agent. What change to the product has hurt a warehouse, or would hurt one most if an agent got it wrong on its own?

## Leader

Touching a customer's live schedule. If an agent gets that wrong, trucks are sitting at the dock and it's our fault, so never, no exceptions. Same goes for promising a customer a delivery date or touching pricing.

## Assistant

That line now reads:

> **Never:** touch a customer's live schedule, promise a customer a delivery date, or touch pricing.

Think of the last time you checked whether this quarter was going well. What number did you look at, and where does it need to be by when?

## Leader

Average dock wait time across our customers, that's the one I actually check. Day to day, the half is ship rescheduling v2 and the yard view.

## Assistant

Dock wait is the outcome; rescheduling v2 and the yard view are how you get there. You could ship both and trucks could still wait just as long, so the card should carry the wait, like this:

> **What matters now (this half).** Average dock wait across customers from __ to __ minutes.

What goes in the blanks?

## Leader

Fair, the wait is the point. We set it as a 20% cut by the end of the half, not in minutes, and I don't have the baseline in front of me, so just write 20%. The other two are 30 warehouses using automated rescheduling every week and net revenue retention above 110%.

## Assistant

All three are in, with 20% as you set it. I'll list the missing baseline as open.

When the card doesn't settle a call, the agent makes it, keeps working and leaves a short note. Somebody has to read those notes about once a month and decide which ones become a line on the card. Who is that?

## Leader

Me. The CEO put this on my plate, so I'll read them once a month, as long as it's a short list and not a wall of text. And that's only for the small stuff, the never list stays never.

## Assistant

You it is. An agent leaves at most one note per task, four lines long, and the never list isn't up for a note.

Last one before I show you the final card. You gave me the reason for warehouses: they pay you. You haven't given me one for on-prem. What do you tell whoever at the company still argues for it?

## Leader

That every on-prem install turns into its own version we have to babysit. When there's a scheduling bug I want it fixed once, for everyone, that day, not stuck waiting on some customer's IT team to take the update. One big logo doesn't pay for that.

## Assistant

Two of your lines collide. Rule 1 sends an agent straight at scheduling bugs, and the never list keeps it away from live schedules, but a scheduling fix changes live schedules. **My reading:** an agent can write the fix, and a person releases it. I added that line. I also took the end of the half to be 30 June 2027.

This is the card exactly as it will be written:

```markdown
<!-- decision-stack:start -->
## Decision stack

**We choose**
- Warehouses, who pay us, not carriers, ports or ocean freight.
- One version, fixed once for everyone, not on-prem for any customer.

**What matters now (to 30 June 2027).** Average dock wait across our customers down 20% · 30 warehouses using automated rescheduling every week · Net revenue retention above 110%.
Detail: `decision-stack/objectives.md`

**When two good options compete**
1. Fixing a scheduling bug, even over shipping a new feature.
2. What many warehouses need, even over what one big customer asks for.

**Never:** touch a customer's live schedule, promise a customer a delivery date, or touch pricing.

**Ask a person before:** releasing a scheduling fix. You can write one.

When a line above settles a call, make it and name the line. When none does and
the call is small, make it, keep going, and leave a note as
`decision-stack/ledger/README.md` describes. When it isn't small, ask a person.
More detail: `decision-stack/`.
<!-- decision-stack:end -->
```

Every agent session will carry these 150 words. You said notes are only for the small stuff, so the last paragraph sends bigger calls to a person.

There is no instructions file in this repository, so I would create `AGENTS.md`, which coding agents read at the start of a session, and put only this in it. Shall I install it as it stands?

## Leader

Yes, install it. Good catch on the scheduling fix, that's exactly right: an agent can write it, a person ships it. June 30 is right too, and it's short enough that people might actually read it.

## Assistant

Installed, word for word. Then I tried it on a call I made up, but one you could face this half: two free engineers, and either rescheduling v2, nearly done with six warehouses waiting, or a bug that sometimes gives two trucks the same door. One fresh agent had the card, one didn't.

| | With the card | Without it |
| --- | --- | --- |
| The call | Fix the bug | Fix the bug |
| Why | Named your first rule | A door booking has to mean one truck, one door |
| The six waiting warehouses | A draft reply with no date in it | Tell them now, "with a date once the fix is tested" |
| Releasing the fix | A person | A person |

Both made the same call, so this doesn't show the card changing it. The date is the one place they parted, on one try each.

- **Created:** `decision-stack/` and `AGENTS.md`, which holds only the card. Nothing else changed.
- **Still open:** where you're going, today's dock wait, who owns each number, and four smaller things in `decision-stack/ledger/2026-12-23-open-after-setup.md`.
- **Review:** you, on 25 January 2027. The file says "the product lead", so put your name there.
- **Show it first to:** sales, who will argue for ports and ocean freight. You didn't name anyone for on-prem.
