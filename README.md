**Live: https://sjgant80-hub.github.io/kar-create-small-script-reads/**

# kar-create-small-script-reads

## What it is

Create a small script that reads a konomi build spec and outputs a matching fallkard deck in Hearthstone lane format. This lets a player see a ready‑to‑play deck that follows the spec. First step: Start by cloning the fallkard repository to explore its card generation functions. Why: It speeds up deck creation by turning a written spec into a playable set of cards.

The logic lives in `kernel.mjs`: pure functions, no network, no storage. The page (`index.html`) carries that same file, copied in byte for byte, so the page runs exactly the code the tests check. It works offline.

## Run the tests

```
node --test kernel.test.mjs
```

Node 18 or newer; nothing to install. The tests were also put through a mutation gate (the code broken on purpose, one point at a time) and caught every break before this was published.

## Limits

- This is the first, smallest working piece of the idea, not the whole of it.
- It was built by Kar unattended, at night; a person has not reviewed it.
- It keeps nothing: no account, no server, no storage. Close the page and the inputs are gone.
- Passing tests show the code does what its tests say, and no more.

Built by Kar for AI Native Solutions.
