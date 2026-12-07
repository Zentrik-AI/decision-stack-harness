## Leader

set up our decision stack

## Assistant

I read the repository first. Here is what it already says, layer by layer.

| Layer | Found | Where | Read |
| --- | --- | --- | --- |
| Vision | "Empowering healthcare providers with best-in-class, innovative technology solutions." | `docs/strategy-2026.md` | Weak: any health software company could say it |
| Strategy | Eight pillars and seven initiatives. Below them, your offsite notes: "multi-site groups of 5-50 clinics are the business. Single-site stays supported but gets no custom work. US is a 2027 question unless a multi-site customer pulls us there." | `docs/strategy-2026.md` | Pillars weak: a list with no "not", and three of them contradict the offsite notes. The offsite notes are usable and the decision log follows them, but they end "Need to write this up properly" |
| Objectives | Four Q4 objectives | `docs/okrs-q4.md` | O4 usable ("No-show rate from 11% to 8% across multi-site accounts"). O1 to O3 are things to ship |
| Opportunities | "Opportunity tree is in Miro (link in Jira epic CAL-1)"; "Jira is the source of truth for roadmap" | `research/README.md`, `AGENTS.md` | Usable as a pointer; I cannot see inside either |
| Principles | "Integrity, Excellence, Patients first, One team, Innovation" | `docs/handbook/values.md` | Weak: nobody would choose the opposite. The real ones are in your rules and decision log, below |

Main agent instructions file: `AGENTS.md` (the only one).

Principles I derived from how you already decide:

1. **Front desk workflow, even over what patients ask for.** `AGENTS.md`: "When clinic staff and patients want different things, staff workflow comes first." Decision 2026-03-02: delayed the patient app redesign to finish the double-booking fix.
2. **Fewer taps for the front desk, even over flexibility.** Decision 2026-09-30: "Fewer taps for front desk beat flexibility." PR checklist: "Front desk can do this in fewer taps than before, or the same."
3. **A correct booking, even over a launch date.** Decision 2026-10-12: "A wrong booking costs a clinic more than a late feature."
4. **Works for a group with 20 sites, even over a perfect fit for one clinic.** PR checklist: "Does it work for a group with 20 sites, not just one?" Decision 2026-02-11: rejected the custom intake form builder, offered templates.
5. **Extend the booking flow, even over a new screen.** `AGENTS.md`: "Prefer extending the booking flow over adding a new screen."
6. **The few reports ops managers open weekly, even over migrating everything.** Decision 2026-06-23.
7. **A human for anything clinical, even over full automation.** Decision 2026-04-19: AI receptionist hands off "for anything about symptoms or medication. No exceptions."

Number 1 sits uneasily next to "Patients first" in the values file. Your decisions say staff first.

What I need from you: confirmation of the strategy choices, a check on the principles, the list of calls an agent must never make alone, a vision sentence, and a look at the objectives. Six questions, one at a time.

**Question 1 of 6.** The strategy file says two things. The pillars include "Expand into the US", "Reduce churn in single-site clinics" and "AI everywhere". The offsite notes and the decision log say something else. Here is the offsite version as three choices. Is this the strategy, and what would you change?

- Multi-site groups of 5-50 clinics, not single-site custom work. (Single-site stays supported.)
- UK first, not the US before 2027, unless a multi-site customer pulls us there.
- (I can only see two clear choices. Is there a third? For instance, the log suggests "clinic staff workflow before the patient app", and the pillars list both AI and a platform/marketplace without saying which gives way.)

## Leader

The offsite version is right. Multi-site groups of 5-50 clinics, and single-site stays supported but gets no custom work. US is 2027 unless a multi-site customer pulls us there. And no, I won't build for hospitals.

## Assistant

Recorded as three choices, in your words:

- Multi-site groups of 5-50 clinics, not single-site custom work. Single-site stays supported.
- Not the US before 2027, unless a multi-site customer pulls us there.
- Clinics, not hospitals.

The eight pillars stay in `docs/strategy-2026.md` untouched; the stack will carry these three.

**Question 2 of 6.** The seven principles above. Which would you strike or reword, and is there a trade-off your team hits every week that none of them settles? One I am unsure of: number 1, "Front desk workflow, even over what patients ask for", next to "Patients first" in the handbook. Which one should an agent follow when they collide?

## Leader

One thing at a time. I'd strike 5 and 6, since they're design habits and not principles. Merge 1 and 2 into "front desk speed over flexibility", because "workflow" is vague. I'm happy with 3, 4 and 7, but 4 should say "multi-site over single-site requests". The handbook values page is HR's, so leave it out of this.

## Assistant

One at a time from here. The principles are now four, and the handbook page is left out:

1. Front desk speed, even over flexibility.
2. A correct booking, even over a launch date.
3. Multi-site, even over single-site requests.
4. A human for anything clinical, even over full automation.

**Question 3 of 6.** Which calls must an agent never make alone? A draft from what the repository already treats as hard lines:

- Anything that touches symptoms, medication or other clinical content.
- Anything that would put patient names or record numbers in a file.
- Custom work for a single-site clinic.
- Anything for the US or for a hospital.
- Proposing something the decision log already rejected.

What would you add or remove?

## Leader

Add one: never commit to a date with a customer. The first two are right, but it's "answer clinical questions", not just touching them. Single-site custom work, US and hospitals are strategy calls, not agent hard lines, so drop them from this list. Keep the rejected-in-the-log one.

## Assistant

Stop and ask a person before:

- Answering clinical questions (symptoms, medication).
- Putting patient names or record numbers in a file.
- Committing to a date with a customer.
- Proposing something the decision log already rejected.

**Question 4 of 6.** The vision. The mission line in the strategy file ("Empowering healthcare providers with best-in-class, innovative technology solutions") would read just as true with a competitor's name on it, so an agent cannot decide anything with it. Think of a clinic group that has used Calyx for five years: what is different about a day at their front desks that would not be true without you? A draft to react to, built from your decision log, not from me knowing your business:

"Every front desk in a multi-site clinic group runs its day without a wrong booking and without phoning anyone for help."

Rewrite it freely.

## Leader

Close, but it's the ops manager I'm building for, not the front desk. How about: "A multi-site clinic group sees every site's day in one place, with no wrong bookings and nobody phoning round to find out what's happening."

## Assistant

Vision, as you wrote it: "A multi-site clinic group sees every site's day in one place, with no wrong bookings and nobody phoning round to find out what's happening."

**Question 5 of 6.** The Q4 objectives in `docs/okrs-q4.md`. O4 is an outcome an agent can aim at: "No-show rate from 11% to 8% across multi-site accounts". O1 to O3 are things to ship (AI receptionist beta, console MVP and SSO, 12 reports migrated). If all three shipped and nothing changed for a clinic group, the file would still say you succeeded, and your own log already disagrees: you chose the 5 reports ops managers open weekly over migrating 30, and 3 clinics over the launch date.

I will point the stack at the file as it is, not rewrite it. For the card, what should an agent treat as what matters this quarter: the four as written, or is there an outcome behind O1 to O3 you would rather it aimed at? A draft if useful: "Fewer no-shows across multi-site accounts (11% to 8%) · ops managers run their week from the console and the five reports · AI receptionist books correctly at 3 clinics."

## Leader

The four as written, but treat O4 as the real one. O1 to O3 are outputs and everyone knows it. If you want the outcome behind them, it's this: multi-site ops managers can see every site's day in one place without phoning, measured by weekly use of the console by 60% of multi-site accounts. Don't rewrite the OKR file though.

## Assistant

The OKR file stays as it is. `objectives.md` will point to it, mark O4 as the one that decides, and record the outcome behind O1 to O3 in your words, with the 60% weekly console use measure.

**Question 6 of 6.** Opportunities. The repository says the opportunity tree is in Miro (linked from Jira epic CAL-1), interviews are in Dovetail, and Jira is the source of truth for the roadmap. I will point to those and copy nothing. When an agent picks up a task and needs to know which customer problem it serves, where should it look first: the Jira epic on the ticket, or somewhere else?

## Leader

Jira epic on the ticket first. Miro's the tree, but nobody should be hunting in it mid-task. And Dovetail is where the interviews are, not a starting point.

## Assistant

The stack is written in `decision-stack/`. Here is the card, the part agents always carry:

> **Where we're going.** A multi-site clinic group sees every site's day in one place, with no wrong bookings and nobody phoning round to find out what's happening.
> 
> **How we get there. We choose:**
> - Multi-site groups of 5-50 clinics, not single-site custom work.
> - Not the US before 2027, unless a multi-site customer pulls us there.
> - Clinics, not hospitals.
> 
> **What matters now (Q4 2026).** No-show rate from 11% to 8% across multi-site accounts · ops managers see every site's day in one place without phoning (60% of multi-site accounts use the console weekly).
> Detail: `objectives.md`
> 
> **Which way we lean:**
> 1. Front desk speed, even over flexibility.
> 2. A correct booking, even over a launch date.
> 3. Multi-site, even over single-site requests.
> 4. A human for anything clinical, even over full automation.
> 
> **Stop and ask a person before:** answering clinical questions; putting patient names or record numbers in a file; committing to a date with a customer; proposing something the decision log already rejected.
> 
> Durable work names the objective it serves, or says it serves none.
> If this card does not settle a call: decide, keep going, and add an entry to `LEDGER.md`.

What is the one line you would change?

## Leader

The ledger line at the bottom. "Decide, keep going" is fine for a naming call, but not when the stop-and-ask list is involved, so say that. Otherwise it reads like how we actually decide.

## Assistant

Changed. The last line of the card now reads:

> If this card does not settle a call and nothing on the stop-and-ask list is involved: decide, keep going, and add an entry to `LEDGER.md`.

To install it, I would add this block to the end of `AGENTS.md`, and nothing else. No existing line in that file changes.

````markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A multi-site clinic group sees every site's day in one place, with no wrong bookings and nobody phoning round to find out what's happening.

**How we get there. We choose:**
- Multi-site groups of 5-50 clinics, not single-site custom work.
- Not the US before 2027, unless a multi-site customer pulls us there.
- Clinics, not hospitals.

**What matters now (Q4 2026).** No-show rate from 11% to 8% across multi-site accounts · ops managers see every site's day in one place without phoning (60% of multi-site accounts use the console weekly).
Detail: `objectives.md`

**Which way we lean:**
1. Front desk speed, even over flexibility.
2. A correct booking, even over a launch date.
3. Multi-site, even over single-site requests.
4. A human for anything clinical, even over full automation.

**Stop and ask a person before:** answering clinical questions; putting patient names or record numbers in a file; committing to a date with a customer; proposing something the decision log already rejected.

Durable work names the objective it serves, or says it serves none.
If this card does not settle a call and nothing on the stop-and-ask list is involved: decide, keep going, and add an entry to `LEDGER.md`.

Layers, when you need more than the card: `decision-stack/`.
<!-- decision-stack:end -->
````

Shall I write it?

## Leader

Yes, that's what I'd want. Short marked block, nothing else touched. Go ahead.

## Assistant

Written. One wording note: your edit took the card to 201 words against a 200 limit, so the last line reads "and the stop-and-ask list is not involved" in place of "and nothing on the stop-and-ask list is involved". Same meaning, one word shorter.

- Created: `decision-stack/` with the card, vision, strategy, objectives, opportunities, principles and a ledger holding two open entries (the pillars in `docs/strategy-2026.md` contradict the strategy; O1 to O3 are outputs).
- Changed: one marked block added at the end of `AGENTS.md`. No other file touched.
- First review due: 31 December 2026, the end of the Q4 objectives period.
