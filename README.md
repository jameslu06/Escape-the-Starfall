# Escape the Starfall

A point-and-click escape-room game built with [p5.js](https://p5js.org/). Storm-stranded on a lonely moor, you shelter in the ruined keep of a vanished astronomer — and the great door locks behind you. **Search the hall for hidden tools, solve the puzzle in each chamber to recover a star-shard, answer Vane's riddles to earn the Keystone, then open the Constellation Gate and escape before dawn.**

Everything you see and hear is generated at runtime: all art is drawn as vector graphics in p5.js, and all sound is synthesized live with the Web Audio API. There are **no external image, audio, or font-as-asset files** — see [Credits & Originality](#credits--originality).

---

## What's new in this version

This build was reorganised into a proper multi-file project (see [Project structure](#project-structure)) and expanded with three new gameplay layers:

- **Find the items (a hidden-object hunt).** Three tools are hidden in the Entrance Hall — a **Star Lens**, an **Oil Flask**, and an **Iron Key**. Spot and click them (a *Search the hall* button glints their locations if you're stuck). They collect into your satchel.
- **Items unlock the world.** The **Lens** lights the Observatory's faint stars, the **Oil** lights the Conservatory so you can read the recipe, and the **Key** unlocks the hatch to Vane's Study. Locked doors show a padlock until you hold the right item.
- **Solve the riddles.** A new chamber — **Vane's Study** — poses three riddles. Answer all three to earn the **Keystone**. The Constellation Gate now needs *both* the four shard-digits **and** the Keystone before it will open.

---

## Story

> *Starfall — long abandoned, home once to the astronomer Alder Vane, who vanished the night a star is said to have fallen into his tower.*

You step inside to dry off. The door swings shut and locks. Vane's journal lies open on a lectern:

> *"First, search this hall — I hid three things I always mislaid. Then solve the chambers for their shards, answer my riddles for the Keystone, and set the Constellation Gate. Then — and only then — the night will let you go."*

---

## How to play

1. **Open `index.html` in any modern web browser.** No server, build step, or install required.
2. Click **Begin**, read the story, and light the outer gate's lanterns in numeral order (I → VI).
3. In the Entrance Hall, **search for the three hidden items** and read Vane's journal.
4. Use the items to enter the chambers. Solve each to earn a shard (a **digit** + a **Roman numeral** = its dial).
5. Open the **Study hatch** with the Iron Key and answer the three **riddles** to take the **Keystone**.
6. **Approach the Gate**, dial the four digits in numeral order, and — with the Keystone set — open it to escape. Your time is shown on the win screen.

**Another Option — GitHub Pages:** 

1. Push this folder to a GitHub repository.
2. **Settings → Pages → Source:** `main` branch, `/ (root)` folder → **Save**.
3. Your game goes live at `https://<your-username>.github.io/<your-repo-name>/`.

**Controls:** entirely mouse/touch driven. Works on desktop and mobile.

---

## The puzzles

| Chamber | Puzzle | Needs | Reward |
|---------|--------|-------|--------|
| **The Sealed Gate** | Wake the six lanterns in numeral order (I → VI). | — | Opens the keep |
| **The Observatory** | Trace the constellation "The Wanderer" in the right order. | Star Lens | Shard **I** |
| **The Library** | Turn the cipher wheel until the card reads a word. | — | Shard **II** |
| **The Conservatory** | Pour the three vials in the recipe order. | Oil Flask | Shard **III** |
| **The Clock Room** | Set the great clock to the hour it stopped. | — | Shard **IV** |
| **Vane's Study** | Answer three riddles. | Iron Key | **The Keystone** |
| **The Constellation Gate** | Enter the four digits in numeral order — with the Keystone set. | 4 shards + Keystone | **Escape!** |

Stuck? Vane's journal (Entrance Hall) explains everything, and the *Search the hall* button reveals where the items are hidden.

---

## Project structure

The game is split by responsibility so each file does one job. p5.js runs in *global mode*, so the files share a single global scope and load in order — which is why there's no `import`/`export` and the game still runs by double-clicking `index.html`.

```
escape-the-starfall/
├── index.html              # loads the fonts, p5.js, the stylesheet, and the scripts
├── css/
│   └── style.css           # page + canvas styling and font priming
└── js/
    ├── config.js           # resolution, palette, game state, hit-test utils
    ├── audio.js            # Web Audio sound effects (no audio files)
    ├── helpers.js          # shared drawing: sky, plaque, button, inventory, toast, room frame
    ├── screens.js          # title & story screens
    ├── gate.js             # Stage 0: the sealed outer gate
    ├── hall.js             # the Entrance Hall hub + hidden-object hunt + journal
    ├── shards.js           # shard reveal / collect / solve helpers
    ├── room-observatory.js # puzzle: trace the constellation
    ├── room-library.js     # puzzle: the cipher wheel
    ├── room-conservatory.js# puzzle: pour the recipe
    ├── room-clock.js       # puzzle: set the clock
    ├── study.js            # puzzle: Vane's riddles → the Keystone
    ├── stargate.js         # the final Constellation Gate (4 dials + Keystone)
    ├── win.js              # victory screen
    ├── fireworks.js        # celebration particles + resetGame
    └── engine.js           # p5 lifecycle: setup, draw, input dispatch
```

### Where to change things

- **Add or edit a riddle** → `js/study.js` (`STUDY_RIDDLES`).
- **Move or add a hidden item** → `js/hall.js` (`HIDDEN_ITEMS`).
- **Change a chamber puzzle** → the matching `js/room-*.js`.
- **Change the shard digits / gate code** → `js/config.js` (`game.digit`).
- **Restyle the page** → `css/style.css`.

Loading a new screen takes three edits: draw + click functions in a new/existing `js/*.js`, plus a `case` in each `switch` in `js/engine.js`, plus a `<script>` tag in `index.html`.

---

## Running & tech

- **Run:** double-click `index.html`, or drag it into a browser tab. Also works on GitHub Pages (**Settings → Pages → main / root**).
- **Stack:** p5.js 1.9.4 (from a CDN) for rendering/interaction; the Web Audio API for sound (no files). Type uses the open-licensed Google Fonts *Cinzel*, *EB Garamond*, and *JetBrains Mono*.
- **No dependencies to install**, no accounts, no network calls beyond loading p5.js and the fonts.

---

## Credits & Originality

This project began as a personal learning project — a hand-built p5.js "Escape the Castle" sketch — and was rebuilt and expanded into a full escape-room game with an original story, original puzzles, and original artwork.

- **Story, puzzle design, riddles, and game code:** original.
- **Artwork:** 100% drawn in code with p5.js vector primitives. No copyrighted images, characters, logos, or downloaded assets are used.
- **Audio:** 100% synthesized at runtime via the Web Audio API. No copyrighted music or sound files are used.
- **Fireworks:** the celebration effect is an original implementation of the classic particle-firework technique popularised by Daniel Shiffman (The Coding Train), rewritten from scratch for this game.
- **Fonts:** *Cinzel*, *EB Garamond*, and *JetBrains Mono*, all under the SIL Open Font License.

Because every asset is either generated at runtime or openly licensed, the game is free of third-party copyrighted material.

---

*Escape the Starfall — search the hall, read the stars, answer the riddles, and find your way back to the dawn.*

---

Licensed under the MIT License. All original game code, writing, puzzle design, generated artwork, and synthesized audio in this repository are © 2026 jameslu06.
