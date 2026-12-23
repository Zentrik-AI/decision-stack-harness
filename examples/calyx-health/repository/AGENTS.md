# Calyx product repo: agent notes

- Use British spelling in anything patient-facing.
- Never include patient names or record numbers in files here, even in examples.
- PRDs go in /prds (TODO: folder not created yet, use docs/ for now).
- Always check docs/decisions before proposing something that was already rejected.
- Prefer extending the booking flow over adding a new screen.
- When clinic staff and patients want different things, staff workflow comes first; ask Priya if unsure.
- Jira is the source of truth for roadmap. Do not keep roadmap copies here.
- Summaries for leadership: max one page.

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

**Never:** answer anything clinical (hand it to a person), put patient data in the repo, commit to a date with a customer, or send a customer anything about dates before a person has read it.

**Ask Priya before:** agreeing to any custom request from a single-site clinic, or changing this card.

Where `docs/strategy-2026.md` disagrees, this card wins.

When a line above settles a call, make it and name the line. When none does, make the call, keep going, and leave a note as `decision-stack/ledger/README.md` describes. More detail: `decision-stack/`.
<!-- decision-stack:end -->
