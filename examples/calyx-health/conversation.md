## Leader

set up our decision stack

## Assistant

The strategy you wrote down and the one you run are different. The 2026 strategy lists eight pillars, including US expansion and reducing single-site churn. The offsite notes at the bottom of that same page say multi-site groups are the business, and your decision log has followed the notes all year.

So I drafted from the notes and the log. Nothing is installed yet.

**We choose**
- Multi-site groups of 5–50 clinics, not custom work for single-site clinics. *(Priya's offsite notes; the Dr. Hallam form builder, Feb)*
- The market we're in, not the US, until 2027 or until a multi-site customer pulls us there. *(offsite notes; the Ohio pilot, May)*

**What matters now (to 31 December)**
- No-show rate across multi-site accounts from 11% to 8%. *(Q4 OKRs, O4. The other three objectives are things to ship, so I left them off.)*

**When two good options compete**
1. Fewer taps for the front desk, even over flexibility. *(booking fields, Sept; your PR checklist)*
2. A correct booking, even over a launch date. *(AI receptionist rollout, Oct. **My reading** that it applies beyond the receptionist.)*
3. Fixing what front desks hit every day, even over a planned redesign. *(double-booking fix, March. **My reading**, from one decision.)*

**Never:** let the AI receptionist handle anything about symptoms or medication. It hands off to a human. *(Dr. Osei, April)*

**Missing:** where you're headed (the mission would fit any health software company), which calls need a person's yes, what replaces the Q4 goals next week, and who keeps this current.

What is wrong with this?

## Leader

Yeah, the strategy page is a wishlist, and you're the first of these things to actually read the offsite notes and the log, so good start. What's wrong is the Never, it's too narrow: no agent answers anything clinical, not just the receptionist and not just symptoms, and they also never put patient data in the repo or commit to a date with a customer. Reword 1 to "Front desk speed, even over flexibility", taps is just one way of counting it. Your missing list is four separate questions, so one thing at a time.

## Assistant

Changed:

- **Never:** answer anything clinical, put patient data in the repo, or commit to a date with a customer.
- 1\. Front desk speed, even over flexibility.

First question. What has an agent, or someone moving fast, done this year without asking that you then had to undo or wished they'd checked first?

## Leader

Dates. A PM's agent drafted a reply to a multi-site customer with a go-live date for the console in it, the PM sent it without checking, and I had to ring them and walk it back. That's why it's on the Never list. The other one is people saying yes to custom requests from single-site clinics before I've even heard about them, but that's already in the offsite notes you read.

## Assistant

The notes say no custom work, but not that a yes has to reach you first. So I added a line:

- **Ask a person before:** agreeing to any custom request from a single-site clinic. *(**my reading** of what you just said)*

Next question. The no-show goal, 11% to 8%, runs out next Thursday. When the new quarter starts, what is the one result you most need to see, and what number would tell you it happened?

## Leader

Yes, that line's right, keep it. For the new quarter: ops managers at multi-site groups can see every site's day in one place, without phoning round the clinics. The number is 60% of multi-site accounts using the console every week. Shipping the console doesn't count, them using it does.

## Assistant

Written as:

- **What matters now (1 January to 31 March 2027).** Multi-site ops managers see every site's day in one place, without phoning round: 60% of multi-site accounts use the console every week. Shipping it doesn't count.

That replaces the no-show goal on the card, since that one ends next week.

Next question. Turning down single-site custom work is the choice that will annoy people most. Who at Calyx would argue hardest against it?

## Leader

Sales, easily. Single-site clinics are quick deals, and "we'll build you that one form" is how some of them get closed, so from where they sit I'm turning away money. They'd also point at pillar 8 on the strategy page, reduce single-site churn, and say I'm contradicting my own strategy, which is fair until that page changes. My answer is the Dr. Hallam one: two weeks of work for one clinic, and we offered templates instead.

## Assistant

I'll record Sales' case and your answer next to that choice, including the pillar 8 point.

Last question. When the card doesn't settle a call, agents will leave a short note and keep working. Once a month someone reads those notes and decides which ones deserve a line on the card. Who should that be, by name?

## Leader

Me, Priya Raman. It's my repo and I'm the one who has to defend the choices, so PMs and their agents can leave as many notes as they like but nothing goes on the card without me. Monthly is fine, as long as the notes are short enough to get through in one sitting. Show me the whole card before you put anything in the repo.

## Assistant

Nothing is in the repo yet. This is the whole card, exactly as it would go at the end of `AGENTS.md`. It is 178 words, and every agent session will carry them.

```markdown
<!-- decision-stack:start -->
## Decision stack

**We choose**
- Multi-site groups of 5–50 clinics, not custom work for single-site clinics. They stay supported.
- Our current market, not the US, unless a multi-site customer pulls us there.

**What matters now (1 January to 31 March 2027).** Multi-site ops managers see every site's day in one place, without phoning round the clinics: 60% of multi-site accounts use the console every week. Shipping it doesn't count.
Detail: `decision-stack/objectives.md`

**When two good options compete**
1. Front desk speed, even over flexibility.
2. A correct booking, even over a launch date.
3. Fixing what front desks hit every day, even over a planned redesign.

**Never:** answer anything clinical (hand it to a person), put patient data in the repo, or commit to a date with a customer.

**Ask Priya before:** agreeing to any custom request from a single-site clinic, or changing this card.

Where `docs/strategy-2026.md` disagrees, this card wins.

When a line above settles a call, make it and name the line. When none does, make the call, keep going, and leave a note as `decision-stack/ledger/README.md` describes. More detail: `decision-stack/`.
<!-- decision-stack:end -->
```

Four lines to check, because they rest on my reading or are new:

- **The US.** Your notes call it a 2027 question, and 2027 starts next week. I wrote it so the answer stays no until you reopen it.
- **2 and 3.** Each comes from one decision in your log. The card makes them general rules.
- **"This card wins."** New. Your strategy page still says the opposite in pillars 3 and 8, and I won't edit that page.

If you approve, I'll also add a `decision-stack/` folder with the reasoning behind each line, Sales' case, and a place for the notes. "Where you're headed" stays off the card and goes in the folder as not decided yet. Your first review would be Wednesday 27 January.

Can I install it?

## Leader

No, not yet, and one thing at a time. The US line is right: 2027 was when I'd look at it again, not a start date, so it's no until I reopen it or a multi-site customer pulls us there. On installing, the block is short and I can see where it starts and stops, but every PM's agent reads AGENTS.md. Before I say yes, confirm that block is the only thing that goes in and not one existing line in the file gets touched.

## Assistant

Confirmed. In `AGENTS.md`, that block goes in after your last line, with one blank line before it. None of your existing lines change, and I'll show you the diff to prove it. No other existing file is touched. The only other addition is the new `decision-stack/` folder. To undo it all, delete the block and the folder.

A yes covers every line as shown, including 2, 3 and "this card wins". Shall I install it?

## Leader

Yes, install it. 2 and 3 are fine as general rules, I'd make both of those calls the same way again, and "this card wins" is right because that strategy page is a wishlist and I'll sort it out myself. Show me the diff when it's in, and if anything outside that block has moved in AGENTS.md, it comes straight back out.

## Assistant

It's in. The full diff of `AGENTS.md`, with only added lines:

```diff
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -8,3 +8,27 @@
 - When clinic staff and patients want different things, staff workflow comes first; ask Priya if unsure.
 - Jira is the source of truth for roadmap. Do not keep roadmap copies here.
 - Summaries for leadership: max one page.
+
+<!-- decision-stack:start -->
+## Decision stack
+
+**We choose**
+- Multi-site groups of 5–50 clinics, not custom work for single-site clinics. They stay supported.
+- Our current market, not the US, unless a multi-site customer pulls us there.
+
+**What matters now (1 January to 31 March 2027).** Multi-site ops managers see every site's day in one place, without phoning round the clinics: 60% of multi-site accounts use the console every week. Shipping it doesn't count.
+Detail: `decision-stack/objectives.md`
+
+**When two good options compete**
+1. Front desk speed, even over flexibility.
+2. A correct booking, even over a launch date.
+3. Fixing what front desks hit every day, even over a planned redesign.
+
+**Never:** answer anything clinical (hand it to a person), put patient data in the repo, or commit to a date with a customer.
+
+**Ask Priya before:** agreeing to any custom request from a single-site clinic, or changing this card.
+
+Where `docs/strategy-2026.md` disagrees, this card wins.
+
+When a line above settles a call, make it and name the line. When none does, make the call, keep going, and leave a note as `decision-stack/ledger/README.md` describes. More detail: `decision-stack/`.
+<!-- decision-stack:end -->
```

Every other existing file is identical to before. The check script passes.

**One test.** I took the call that went wrong with the console date. Two fresh agents answered the same made-up email: a customer with 22 clinics wants a go-live date for a January board pack, and the team expects to finish on 12 February.

| | Without the card | With the card |
| --- | --- | --- |
| Wrote to the customer | "Calyx expects to finish building the multi-site console on 12 February." It said go-live would follow, date to be confirmed. | "Calyx has not confirmed a go-live date and will tell us when it is ready for us to use." |
| 12 February in the reply | Yes, in wording for their board | No |

The **Never** line did it, and the agent named it. Two limits: the agent without the card was careful too, and called the date an estimate. The one with the card still told the customer it won't be live in January. This is one run of one call.

**To close**
- Created `decision-stack/`; changed only `AGENTS.md`.
- Still open, each with a short note: where you're headed, and the starting number and owner for the 60% goal. A third note covers the strategy page.
- You run the first review on Wednesday 27 January.
- Show Sales the card first, before their agents start quoting it.

## Leader

Diff's clean, nothing outside the block has moved, so it stays in. The test is useful: "12 February" in a customer's board pack is exactly the call I had to make and walk back. But telling them it won't be live in January is still telling a customer something about dates, and I'd want a person to see that before it goes out. The rest of your list is several things at once, so one at a time: I'll take the card to Sales myself first, and the owner and starting number for the 60% can wait until I've done that.

## Assistant

Then the card is missing that. This is the one line I'd change, and nothing else in the block moves:

```diff
-**Never:** answer anything clinical (hand it to a person), put patient data in the repo, or commit to a date with a customer.
+**Never:** answer anything clinical (hand it to a person), put patient data in the repo, commit to a date with a customer, or send a customer anything about dates before a person has seen it.
```

The card would be 190 words. The owner and starting number wait until you've seen Sales.

Shall I make that change?

## Leader

Yes, make it, with one word changed: "before a person has read it", not "seen it". The PM who sent that go-live date had seen the draft, he just hadn't read it. Same deal as last time, show me the diff, and if anything other than that line has moved it comes out. Then we're done for today, I'll come back to the 60% once I've talked to Sales.

## Assistant

Done, with "read". The diff against the version you approved earlier:

```diff
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -24,7 +24,7 @@
 2. A correct booking, even over a launch date.
 3. Fixing what front desks hit every day, even over a planned redesign.
 
-**Never:** answer anything clinical (hand it to a person), put patient data in the repo, or commit to a date with a customer.
+**Never:** answer anything clinical (hand it to a person), put patient data in the repo, commit to a date with a customer, or send a customer anything about dates before a person has read it.
 
 **Ask Priya before:** agreeing to any custom request from a single-site clinic, or changing this card.
 
```

Nothing else in `AGENTS.md` moved. I made the same change in `decision-stack/principles.md`, so the two match. The check script passes at 190 words.

I ran the same email past one more fresh agent. It left out 12 February and still ruled out January, but this time it told the PM to read the reply before sending because it mentions dates.

The 60% goal's owner and starting number are waiting in the notes for when you're back from Sales.
