# Lantern Row

Ticketing for independent music venues, 80 to 900 capacity.

- `make dev` starts everything. `make check` before a PR.
- Prices are integers in pence. Never use floats for money.
- Specs go in `specs/`, one page.

## Corrections (add one when Theo corrects you)

- Oct 2: don't add a settings toggle when we can pick a good default. Theo removed three this week.
- Oct 9: the door list must work offline. Theo rejected a nicer design because it needed signal in the basement.
- Oct 14: do not suggest dynamic pricing again. Venues told us fans blame them, not us.
- Oct 21: stop asking which of two layouts to use. Pick one, ship it, say why.
- Nov 3: the refund flow asked the promoter for approval at each step. Theo: "a fan with a cancelled gig gets their money back today, the promoter can argue with us later."
- Nov 12: stadium RFP from Harrow Park: Theo said no before reading it.
- Nov 18: door staff are 19 and it's dark. Big buttons beat more information.

<!-- decision-stack:start -->
## Decision stack

**Where we're going.** The 1,400 independent rooms in the UK and Ireland sell out, and we only win when they do.

**We choose**
- Rooms of 80 to 900, not stadiums, arenas or festivals.
- The venue's own page, not a fan app this year.
- Resale at face value with no fee, not income from resale.

**What matters now (to March 2027).** Average sell-through on a normal Tuesday from 41% to 55% · 300 venues live, from 212.
Detail: `decision-stack/objectives.md`

**When two good options compete**
1. A fan gets their money back today, even over what is easier for the promoter.
2. What works in a dark basement with no signal, even over a nicer or fuller design.
3. One good default, shipped, even over offering a choice.
4. A fuller Tuesday at a venue we have, even over signing a new one.

**Agents never:** move money, message fans or promoters, or change a ticket price themselves. What they build can.

**Ask Theo before:** touching a live on-sale.

When a line above settles a call, make it and name the line. When none does,
make the call, keep going, and leave a note as `decision-stack/ledger/README.md`
describes. More detail: `decision-stack/`.
<!-- decision-stack:end -->
