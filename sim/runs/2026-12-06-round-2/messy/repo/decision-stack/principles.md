# How do we make the right choices?

Each principle settles a trade-off, in the form "X, even over Y", where Y is
something we also want.

| # | Principle | What it costs us | The call it settles | Where it came from | On the card |
| --- | --- | --- | --- | --- | --- |
| 1 | Fewer taps for front desk, even over flexibility. | Clinics lose options they asked for | Removing two optional fields rather than adding a "skip" button | `docs/decisions/2026-decisions.md` 2026-09-30; `.github/pull_request_template.md`; confirmed 2026-12-06 | yes |
| 2 | Correct bookings, even over launch dates. | Slowed the AI receptionist past "Beta shipped by Nov 15" | Slower rollout (3 clinics) over the marketing launch date | `docs/decisions/2026-decisions.md` 2026-10-12; worded by the ops lead of the product council, 2026-12-06 | yes |
| 3 | Multi-site over single-site requests. | Not stated | "What wins when two requests collide" | Ops lead of the product council, 2026-12-06. Overlaps the first strategy choice; see ledger | yes |

Already in `AGENTS.md`, so not repeated here: staff workflow before patients; extend the booking flow before adding a screen.

Considered and dropped on 2026-12-06: what front desk staff phone support about, even over planned work (log 2026-03-02); the reports ops managers open weekly, even over migrating everything (log 2026-06-23).

## Stop and ask a person before

- Anything clinical. (`docs/decisions/2026-decisions.md` 2026-04-19: "No exceptions. (Clinical safety, Dr. Osei)"; ops lead of the product council, 2026-12-06)
- Committing to a date with a customer. (Ops lead of the product council, 2026-12-06)

Patient data is not on this list because `AGENTS.md` already says "never".
