# Visual doctrine (01)

Rezero's principles, re-expressed for a console — not forked. The reading app
taught: achromatic surfaces, one type voice, color only on the looked-at
thing, hairline rows, motion felt not watched, artwork that is ours. A game
is not a book, so each principle earns its adaptation below.

## Surface: the lab bench

The whole surface is achromatic: page, plate, every hairline, every hover,
and the type itself are one cool graphite ramp held at very low chroma.
Nothing in the chrome changes hue as you move between the Lab and the Mesh;
the world colors live in `config/palette.yaml` and reach only the artwork.

Three flat surfaces — page, plate, inset — far enough apart to be told apart
without a border. The ground is a slate rather than a black (~9:1 body,
~11:1 headings). What color remains is semantic, never decorative: accent
(interaction only), ember (work in progress), crimson (loss and error).
Everything downstream uses semantic names, never a raw hex.

## Type: two voices

A reader has one job; a player has two. So the doctrine's one-face rule
splits deliberately:

- **The journal** (serif, Source Serif 4): titles, descriptions, roadmap
  items, relic flavor. The company's story, told like a logbook.
- **The machine** (mono, SF Mono stack): every number that ticks, costs,
  gains, feeds, buttons, transparency lines. Tabular numerals always.

The Mesh world runs mono-first (labels flip to the machine's voice); the Lab
runs journal-first. Eyebrow labels (0.6875rem, 0.14em tracking, uppercase)
name every section in both.

## Rows, not cards

Lists are hairline-separated rows, square, warming on hover — never bordered,
rounded, tinted cards. A marker slides in at the left edge on hover; the
affordance is the movement. Prestige heroes are the exception: one raised
plate per layer (Cluster / Train / Emergence / Mesh gateway), centered,
ceremonial — the "sign the papers" moment.

## Worlds: console vs. ledger

The world switch swaps the ENTIRE page theme via a `data-world` token: the
Mesh palette (verdigris), grid overlay, mono-first labels, square radii apply
globally; Lab chrome (dispatch log, roadmap) hides in favor of Mesh
equivalents (epoch feed, schism status). Nothing from the Lab palette bleeds
through, and vice versa.

## Artwork: devices, not emoji

Every agent, frontier model, and relic gets an authored vector device — drawn
from primitives at render time, seeded by id, ours to ship. No emoji anywhere
in the game chrome (legacy glyphs retired with v7). The fleet's devices share
a ring language that gains spokes with rank; the Frontier five each get a
distinct geometry (Vulcan's seal, Mercury's bars, Apollo's
pick-cut diamond, Hermes's chevrons, BlackHole's rings); the eight
relics each get a broken-ring figure with their own center. Unknown ids fall
back to the default sign.

## Motion: felt, not watched

One slow continuous float for ambient fields, a softer one for haze, a long
shimmer on stars. Nothing blinks, nothing staggers. Purchases never rebuild
structure — rows update in place, so buying never flashes.
`prefers-reduced-motion` stills everything. Epoch settles get a low thump;
Lab actions keep the blip/tick/chime lines.
