# How do we make the right choices?

Each principle settles a trade-off our strategy creates, in the form
"X, even over Y", where Y is something we also want.

| # | Principle | The call it settles | Where it came from |
| --- | --- | --- | --- |
| 1 | Front desk speed, even over flexibility | Add an option or a skip, or remove the step | Decision 2026-09-30 ("Fewer taps for front desk beat flexibility"); PR template ("fewer taps than before, or the same"); wording by Priya, 2026-12-06 |
| 2 | A correct booking, even over a launch date | Ship on the date, or roll out slower | Decision 2026-10-12 ("A wrong booking costs a clinic more than a late feature") |
| 3 | Multi-site, even over single-site requests | A request from one clinic against work for groups | PR template ("Does it work for a group with 20 sites, not just one?"); decision 2026-02-11; wording by Priya, 2026-12-06 |
| 4 | A human for anything clinical, even over full automation | How far the AI receptionist or any agent goes on symptoms or medication | Decision 2026-04-19 ("No exceptions. Clinical safety, Dr. Osei") |

Rules that stay where they are and still apply (`AGENTS.md`): staff workflow
comes first when clinic staff and patients want different things; prefer
extending the booking flow over adding a new screen. Priya treats the second,
and "the reports ops managers open weekly before the rest" (decision
2026-06-23), as design habits, not principles.

## Stop and ask a person before

- Answering clinical questions (symptoms, medication).
- Putting patient names or record numbers in a file.
- Committing to a date with a customer.
- Proposing something the decision log (`docs/decisions/`) already rejected.

Source: Priya, 2026-12-06; `AGENTS.md`; decision 2026-04-19.
