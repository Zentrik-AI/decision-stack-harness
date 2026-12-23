# How it looks

People should see at once that this is related to Martin Eriksson's Decision
Stack, and that it is not his.

**Shared with his site:** the typefaces, DM Serif Display for titles and IBM
Plex Sans for everything else, both open source. Plenty of white space. His
names for the layers, his questions, and his order.

**Left to him:** the logo, lime on navy, the tilted strips, the arrow, and his
drawing of the five layers. We link to that drawing and do not redraw it.

**Ours:** a call, and the line that settles it.

| Mark | Means |
| --- | --- |
| Filled dot | A call. After the card, a call that a line settled |
| Open circle | A call that needs a person |
| Dashed circle | A call no line covers yet |
| Tinted line on the card | The line that settled it |

The shape carries the meaning, so the drawings still work in black and white.
Cobalt has one job: the call and the line it meets. Everything else is ink on
white.

| | Light | Dark |
| --- | --- | --- |
| Ground | `#FFFFFF` | `#0E1116` |
| Ink | `#12161C` | `#F1F3F6` |
| Soft ink | `#5B636D` | `#A2AAB5` |
| Rule | `#D8DCE1` | `#363E49` |
| Call | `#2B4BF2` | `#8FA2FF` |
| Settled line | `#DFE5FF` | `#2A3569` |

The colours live in [`tokens.json`](tokens.json). Drawings are written once in
`source/` with colour names in braces. `node design/build.mjs` fills them in for
light and dark and writes them to `docs/images/`.
