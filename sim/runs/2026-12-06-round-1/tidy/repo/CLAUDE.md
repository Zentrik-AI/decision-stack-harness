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

**What matters now (H2 2026).** Month-end takes minutes · Owners trust the numbers · Accountants send us shops.
Detail: `objectives.md`

**Which way we lean:**
1. What the shop owner needs, even over what an accountant asks us to build.
2. Leave an unmatched feed transaction unmatched and show it to the owner, even over a faster close.
3. One right default, even over a setting that lets each shop choose.
4. Plain words a shop owner would use, even over accounting precision.

**Stop and ask a person before:** changing how tax is calculated, altering a customer's books, emailing a customer.

If this card does not settle a call: decide, keep going, and add an entry to `LEDGER.md`.

Layers, when you need more than the card: `decision-stack/`.
<!-- decision-stack:end -->
