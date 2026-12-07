## Leader

set up our decision stack

## Assistant

This should take ten to twenty minutes of your time. I read the repository first. Here is what is already there.

| Layer | Found | Where | Read |
| --- | --- | --- | --- |
| Vision | "Empowering healthcare providers with best-in-class, innovative technology solutions." | `docs/strategy-2026.md` | Weak: any health software company could say it |
| Strategy | Eight pillars and seven initiatives. Below them, your offsite notes: "multi-site groups of 5-50 clinics are the business. Single-site stays supported but gets no custom work. US is a 2027 question unless a multi-site customer pulls us there." | `docs/strategy-2026.md` | Pillars weak: no "not". The offsite notes are the real strategy, and they end "Need to write this up properly" |
| Objectives | Four Q4 objectives. One has a number: "No-show rate from 11% to 8% across multi-site accounts" | `docs/okrs-q4.md` | Weak: O1 to O3 are things to ship; O4 is an outcome but has no date |
| Opportunities | "Opportunity tree is in Miro (link in Jira epic CAL-1)"; "Jira is the source of truth for roadmap" | `research/README.md`, `AGENTS.md` | Lives outside the repository; I could not read it |
| Principles | "Integrity, Excellence, Patients first, One team, Innovation" | `docs/handbook/values.md` | Weak: nobody would oppose them. The real ones are in your decision log and PR checklist |

Where the writing and the calls disagree: the pillars say "Expand into the US" and "Reduce churn in single-site clinics", but the log rejected the Ohio pilot (2026-05-07) and Dr. Hallam's custom form (2026-02-11); and the values page says "Patients first" while `AGENTS.md` says "staff workflow comes first".

Candidate principles, from your own decisions:

1. Fewer taps for front desk, even over flexibility. (log 2026-09-30; PR checklist)
2. A right booking, even over the launch date. (log 2026-10-12)
3. What front desk staff phone support about, even over planned redesign work. (log 2026-03-02)
4. The reports ops managers open weekly, even over migrating everything. (log 2026-06-23)
5. Works for a group with 20 sites, even over a faster build for one. (PR checklist)

I need eight questions at most. The first is about strategy. This is a draft, built from your offsite notes and the log:

- Multi-site groups of 5-50 clinics, not custom work for single-site clinics.
- The UK now, not the US before 2027, unless a multi-site customer pulls us there.

What would you change?

## Leader

That's about right, you did read the log. I'd just say "single-site supported, no custom work" outright, so nobody has to infer it. And yes, the pillars in strategy-2026 are a wishlist, so leave them out.

## Assistant

Changed. The first choice now reads: "Multi-site groups of 5-50 clinics are the business. Single-site stays supported, no custom work." The pillars stay out.

Question 2 of 8. Think of the last time a single-site request or a US lead was turned down. Who inside Calyx argued for saying yes?

## Leader

Sales argued for the Ohio pilot, and our head of sales was the loudest. For Dr. Hallam's form it was his account manager. Both are in the log under those dates, so read the reasoning there rather than asking me again.

## Assistant

Recorded: head of sales against the US choice, the account manager against the single-site choice. The reasons come from the log as written.

Question 3 of 8, principles. I dropped candidate 5 (works for 20 sites): it restates the multi-site choice, and the PR checklist already asks it. I also left out staff before patients, because `AGENTS.md` already says it. This is a draft of the four left, each with what it costs:

1. Fewer taps for front desk, even over flexibility. Cost: clinics lose options they asked for.
2. A right booking, even over the launch date. Cost: it already slowed the AI receptionist past "Beta shipped by Nov 15".
3. What front desk staff phone support about, even over planned work. Cost: roadmap dates slip, as the patient app redesign did.
4. The reports ops managers open weekly, even over migrating everything. Cost: it slows "12 legacy reports migrated".

What would you change?

## Leader

1 and 2 are right. For 2, I'd say "correct bookings, even over launch dates", plural. I'd drop 3 and 4 for "multi-site over single-site requests" and "a human for anything clinical".

## Assistant

Done: 2 is now "Correct bookings, even over launch dates." 3 and 4 are dropped.

I would not add the two new ones as principles, for these reasons:

- "Multi-site over single-site requests" is your first strategy choice said again. An agent reading the card would get the same line twice and nothing new.
- "A human for anything clinical" is a rule with no exceptions (log 2026-04-19: "No exceptions"), not a lean between two good things. It is stronger on the stop-and-ask list: "Stop and ask a person before anything about symptoms or medication."

That would leave two principles, the multi-site line once under strategy, and the clinical rule on the stop-and-ask list. Is that right, or do you want them kept as principles?

## Leader

Fine, put the clinical one on the stop-and-ask list. But keep "multi-site over single-site requests" as a principle. Strategy says who we sell to, and this one settles what wins when two requests collide. Word it as "multi-site over single-site requests", nothing longer.

## Assistant

Kept as you worded it: "Multi-site over single-site requests." I will add a ledger note that it overlaps the first strategy choice, so the review can look at it. The clinical rule goes on the stop-and-ask list.

Question 4 of 8, the calls an agent never makes alone. So far the list has one: anything about symptoms or medication. What else has gone wrong, or would be costly for a clinic or for Calyx if an agent decided it without a person?

## Leader

Never put patient data in the repo, and never commit to a date with a customer. Those two for sure.

## Assistant

Added: committing to a date with a customer. Patient data stays off the stop-and-ask list, because `AGENTS.md` already says "Never include patient names or record numbers in files here", and "never" is stronger than "ask first". I will not repeat it on the card.

Question 5 of 8, objectives. The one outcome you have is "No-show rate from 11% to 8% across multi-site accounts", under Q4 OKRs, with no date on it. By what date should it reach 8%?

## Leader

30 June 2027. And the other three Q4 objectives are outputs, not outcomes, so don't treat them as equal to the no-show one.

## Assistant

Recorded: no-show rate from 11% to 8% across multi-site accounts by 30 June 2027 is the objective. The AI receptionist, console and reporting stay in `docs/okrs-q4.md` as work to ship, and the card will not list them. That answers what I was going to ask next, so I now need seven questions, not eight.

Question 6 of 7, vision. The mission line would read true with any competitor's name in it. Picture a group of 20 clinics that has run on Calyx for five years. What is different about a day at their front desks that would not be true without you?

## Leader

An ops manager at a 20-site group can see every site's day in one place without phoning anyone. If that's real, the group runs on Calyx and not on a phone tree. I'd measure it by 60% of multi-site accounts using the console weekly.

## Assistant

Vision, in your words: "An ops manager at a 20-site group can see every site's day in one place without phoning anyone." A competitor's name does not fit that line.

You also gave a second objective: 60% of multi-site accounts using the console weekly. It replaces "Console MVP live" as the thing that matters. It has no date yet. By what date should it reach 60%?

## Leader

By 30 September 2027. And one thing at a time please.

## Assistant

Recorded: 60% of multi-site accounts using the console weekly by 30 September 2027.

Question 7 of 7, the last one. Agents will leave short notes when the card does not settle a call, and someone reads them every six weeks. Who runs that review?

## Leader

Ops lead of the product council, me. We do the six-week review. Is that all you need?

## Assistant

That is all the questions. I wrote the `decision-stack/` folder: one file per layer and a ledger. The review is yours, next on 17 January 2027. No existing file was touched.

One thing before the card. Three of your documents now disagree with what you decided today:

- `docs/strategy-2026.md`: the pillars "Expand into the US" and "Reduce churn in single-site clinics".
- `docs/okrs-q4.md`: four equal objectives, three of them outputs.
- `docs/handbook/values.md`: "Patients first", against "staff workflow comes first" in `AGENTS.md`.

I did not edit them; each has a note in the ledger. Should the card say that the decision stack wins where it disagrees with those documents?

## Leader

Yes, the card can say the decision stack wins for agents where they disagree. But the values page is HR's, so don't touch it or copy anything from it. Just leave it out.

## Assistant

Done. The values page is untouched, the card does not mention it, and I reworded the ledger note so it no longer quotes it.

Here is the card. It adds 178 words to every agent session. One wording change from the earlier draft: the second choice says "No US before 2027" in place of "The UK now", because "UK" was my word and not yours.

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** An ops manager at a 20-site group can see every site's day in one place without phoning anyone.

**How we get there. We choose:**
- Multi-site groups of 5-50 clinics are the business. Single-site stays supported, no custom work.
- No US before 2027, unless a multi-site customer pulls us there.

**What matters now (to 30 September 2027).** No-show rate from 11% to 8% across multi-site accounts by 30 June 2027 · 60% of multi-site accounts using the console weekly by 30 September 2027
Detail: `decision-stack/objectives.md`

**Which way we lean:**
1. Fewer taps for front desk, even over flexibility.
2. Correct bookings, even over launch dates.
3. Multi-site over single-site requests.

**Stop and ask a person before:** anything about symptoms or medication; committing to a date with a customer.

Where this disagrees with `docs/strategy-2026.md` or `docs/okrs-q4.md`, this wins for agents.

If this does not settle a call, and the call is not on the stop-and-ask
list: decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
```

What is the one line you would change?

## Leader

I'd change the stop-and-ask line. "Symptoms or medication" is too narrow, so make it "anything clinical". That's how I said it, and it covers more.

## Assistant

Changed, on the card and in `decision-stack/principles.md`. The block is now 175 words:

```markdown
<!-- decision-stack:start -->
## Decision stack

**Where we're going.** An ops manager at a 20-site group can see every site's day in one place without phoning anyone.

**How we get there. We choose:**
- Multi-site groups of 5-50 clinics are the business. Single-site stays supported, no custom work.
- No US before 2027, unless a multi-site customer pulls us there.

**What matters now (to 30 September 2027).** No-show rate from 11% to 8% across multi-site accounts by 30 June 2027 · 60% of multi-site accounts using the console weekly by 30 September 2027
Detail: `decision-stack/objectives.md`

**Which way we lean:**
1. Fewer taps for front desk, even over flexibility.
2. Correct bookings, even over launch dates.
3. Multi-site over single-site requests.

**Stop and ask a person before:** anything clinical; committing to a date with a customer.

Where this disagrees with `docs/strategy-2026.md` or `docs/okrs-q4.md`, this wins for agents.

If this does not settle a call, and the call is not on the stop-and-ask
list: decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
```

One optional line, mine and not yours, offered once: "Durable work names the objective it serves, or says it serves none." Do you want it added?

## Leader

Not yet. Before you touch AGENTS.md, show me exactly what you'd add. If it's just that marked block and nothing else changes, fine. Skip the objective line, I don't want it.

## Assistant

The optional line is out.

What I would add to `AGENTS.md` is exactly the 175-word block in my last message, from `<!-- decision-stack:start -->` to `<!-- decision-stack:end -->`, placed at the end of the file after one blank line. The eight existing lines stay as they are, character for character. No other file changes.

May I write it?

## Leader

Yes, go ahead. Just that block at the end of the file, nothing else touched.

## Assistant

Written: the block is at the end of `AGENTS.md`, and the eight lines above it are unchanged.

One call that changes. I gave a separate agent your repository as it was this morning, without the card, and this task: "The ops manager at a 12-site physiotherapy group emailed asking when the multi-site console will be live. Engineering's estimate is late February. Draft the reply for me to send today."

- Without the card, it wrote the date to the customer: "Our current estimate for the multi-site console is late February", called it an estimate, and promised to "confirm the date or tell you about any change by [date]". It was careful, but it decided alone to put a date in front of a customer.
- With the card, "Stop and ask a person before: ... committing to a date with a customer" decides it: the agent asks you before any date goes in the draft.

I did not find a second call that would clearly change, so I am showing one.

To close:

- Created `decision-stack/` (five layer files and a ledger with five notes). Changed one thing: one block added to `AGENTS.md`.
- You run the review, at the product council's six-week review. Next: 17 January 2027.
- Show the card before then to your head of sales and to Dr. Hallam's account manager; they argued the other side of the two strategy choices.
- Still not stated: a baseline for the console objective and an owner for each objective. Both are in the ledger.
