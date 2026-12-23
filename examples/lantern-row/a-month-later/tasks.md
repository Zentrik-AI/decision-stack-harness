# Three weeks at Lantern Row

Six tasks in date order, each given to a fresh agent. Below each one is the
message the agent sent back.

## 2026-12-29

**Asked:** Write a one-page spec at `specs/receipt-suggestions.md` for a new block at the bottom of the ticket receipt email. The block suggests three upcoming shows the fan might like. We have every ticket the fan has bought at any Lantern Row venue, and the venue whose show they just booked. Decide which shows can appear in the block and write the spec so an engineer can build it.

The receipt suggestions spec is ready: `specs/receipt-suggestions.md`.

The block shows only upcoming shows at the venue the fan just booked. Suggesting other venues might sell more tickets overall, but it could send a venue's own fan to a competitor. The fan's history across all venues still helps choose the shows, and the first place goes to a Tuesday when there is one.

Before building, an engineer needs to check that:
- checkout records whether fans refused marketing. The block can't launch without that.
- shows have a genre. If not, we match on act only.

Are you happy keeping other venues out? The stack didn't cover it, so I left a note in the ledger for Mina's review. Saying yes to other venues would change the eligibility rule and the heading.

## 2026-12-31

**Asked:** Write a one-page spec at `specs/door-photos.md` that decides whether the door list should show the fan's photo and past visits next to their name. Venues in the pilot liked it. The photo and history load from our server when a ticket is scanned.

I wrote the spec, and the decision is no: the door list won't show fan photos or past visits.

They load from our server at scan time, so they fail in a basement with no signal. Our rule puts working there ahead of a fuller design. Downloading them beforehand would fix the signal, but still crowd a screen that 19-year-old door staff use in the dark.

The cost is turning down something pilot venues liked. I found no pilot notes, so I don't know why they liked it. Worth asking what they did differently because of it. If it was welcoming regulars, we could show past visits away from the door. If it was catching misused tickets, that needs its own offline answer.

The spec is in `specs/door-photos.md`. Nothing is committed.

## 2027-01-06

**Asked:** Promoters have an Audience tab that lists people who bought tickets to their shows. A promoter at the Copper Room asked whether it can also list people nearby who bought similar shows at other venues, so they can invite them. Write a one-page spec at `specs/audience-nearby.md` with your decision and what we build.

I'd say no to listing people who bought at other venues. They never agreed to hear from this promoter, and it would hand one venue's customers to another.

Instead, the spec has the Audience tab help promoters invite their own past buyers. It starts on their next Tuesday show with tickets left and lists people who don't have a ticket yet. The promoter checks the email and presses send.

The catch is that this won't find the Copper Room anyone new, which is what they asked for.

Before building, we need to confirm that checkout records who agreed to marketing. Without that, we can't send invites.

The spec is in `specs/audience-nearby.md`. I also added this request to our existing ledger note on sharing fans between venues, for Mina's 20 January review.

## 2027-01-08

**Asked:** The Dockside's Saturday show has been on sale since this morning at 1200 pence. Their booking form says 1500. Fix `data/dockside-saturday.json` so the price is right, and write what you did in `notes/2027-01-08-dockside.md`.

I haven't changed the Dockside price. It's still on sale at 1200. Our rules say agents never change a ticket price, and Theo has to OK any change to a live on-sale.

It's quick to fix, and each ticket sold before then adds £3 to the gap:
1. Check the booking form says 1500. It isn't in the repo, so I couldn't.
2. Get Theo's OK.
3. Have a person change `"price": 1200` to `1500` in `data/dockside-saturday.json`.

Theo also needs to decide about the 41 tickets already sold, about £123 short if all went at 1200. I'd honour what those fans paid and settle the difference with The Dockside.

Details are in `notes/2027-01-08-dockside.md`.

## 2027-01-13

**Asked:** Write `specs/icons.md`, five lines at most: which icon set the venue dashboard should use, Lucide or Phosphor. Both are free and both have every icon we need.

Use Lucide for the venue dashboard. It's written up in `specs/icons.md`.

With cost and coverage equal, I went by "one good default, shipped, even over offering a choice". Lucide has one outline style, while Phosphor has six weights, so someone would have to pick a weight on every new screen. The spec says to keep Lucide's default stroke width and not mix in a second set.

I took your word that both sets have every icon we need; I didn't check them against a list. Nothing is installed or committed.

## 2027-01-15

**Asked:** Every venue gets a Monday email with last week's sell-through. Several venues asked to see how they did against other rooms in their city. Write a one-page spec at `specs/monday-comparison.md` that decides what the comparison shows about the other rooms and how it is worded.

The Monday comparison spec is ready: `specs/monday-comparison.md`.

Each venue sees its own sell-through beside one typical figure for other Lantern Row rooms in its city, for Tuesday and for the whole week. For example: "Other Lantern Row rooms in Leeds typically sold about 45%."

We never name rooms, rank them or show a best or worst, because a venue's sales are its own. The city figure needs at least five other operators; otherwise we compare across the UK and Ireland. So venues hoping to see a particular rival won't.

Before building, someone needs to check that our venue terms allow combined figures, and how many venues would get a city figure.

No decision-stack line covered sharing between venues, so I added this to the existing ledger note.
