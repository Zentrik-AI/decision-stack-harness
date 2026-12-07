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
If this card does not settle a call and the stop-and-ask list is not involved: decide, keep going, and add an entry to `LEDGER.md`.

Layers, when you need more than the card: `decision-stack/`.
<!-- decision-stack:end -->
