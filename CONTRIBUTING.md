# Contributing

The most useful thing you can send is a call that went wrong: what the agent was
asked, what the card said, what it did, and what your team would have done.
Change the names of your company, people and customers first. Open an issue with
it; no fix needed.

## Changing a skill

The skills are instructions, so a change that reads better can still work
worse. Before you open a pull request:

1. Run setup on one of the made-up companies in [`sim/`](sim/README.md), and
   read the conversation as the person on the other side of it.
2. Say in the pull request what got better and what got worse, with the lines
   that show it.
3. Run `npm test`. It needs Node 18 or later and nothing else.

Keep the card under 200 words and the setup skill short. If you add an
instruction, look for one to remove.

## What we leave out

- Your company's real strategy, in an issue, an example or a test.
- Text or drawings from Martin Eriksson's book or site. Link to them.
- Anything that fills in a choice nobody made.
