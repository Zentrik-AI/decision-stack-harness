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
