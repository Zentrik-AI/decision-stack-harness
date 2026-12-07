# Tallyhouse product workspace

Read `product/vision.md` and `product/strategy.md` before writing a PRD.
OKRs: `product/okrs-2026-h2.md`. Opportunities: Zentrik workspace (MCP), never copied here.
Specs live in `product/specs/`. One spec per bet.
Write for a bookkeeper, not an accountant: plain words, no jargon.
Run `make check` before opening a PR.

<!-- decision-stack:start -->
## Decision stack

**Where we're going.** A shop owner closes the month in ten minutes and trusts every number, without ever learning accounting.

**How we get there. We choose:**
- Shops and trades with 1-20 staff, not mid-market finance teams.
- Bank and till feeds do the entry, not better manual entry screens.
- Accountants as a channel, not accountants as users.

**What matters now (H2 2026, to December 31).** Median close time from 47 to 15 minutes · Manual corrections per shop per month from 9 to 3 · 600 new shops from accountant referrals
Detail: `product/okrs-2026-h2.md`

**Which way we lean:**
1. A visible gap, even over a confident wrong number.
2. What the shop owner gets, even over the referrals an accountant's request would bring.

**Never, without a person:** change how tax is calculated, alter a customer's books, email a customer.

If this does not settle a call, and the call is not on the never
list: decide, keep going, and add a note in `decision-stack/ledger/`.
More detail when you need it: `decision-stack/`.
<!-- decision-stack:end -->
