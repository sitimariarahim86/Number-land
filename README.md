# Safaa Safiyyah Number Land

A cute maths game for little learners (ages 5–6), by THE SAFAA SAFIYYAH PUBLICATION. It is an installable, offline-capable PWA and a plain static site (no framework, no build step needed to deploy).

- 15 topics + Surprise Mix, 10 questions per round, 3 levels (Easy 1–10, Intermediate 11–30, Advanced 31–50)
- Topics: number sequencing, shape patterns, number words, greater or smaller, more or less, number patterns, ordinal numbers, smallest to biggest, even and odd, time (o'clock), length, weight, bar graphs, number bonds, story sums
- Easy and Intermediate: tap the answer. Advanced: type the answer on the number pad (number words: type the word).
- All pictures are original illustrations drawn in code, so there are no image files and no licensing worries.
- Works offline once opened and installs to the home screen.

## Deploy on Vercel
1. In Vercel choose **Add New → Project** and import this repository.
2. Framework preset: **Other**. Leave Build Command and Output Directory empty.
3. Deploy. `vercel.json` already sets the service-worker, manifest and caching headers.

## Run locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Editing
`index.html` is generated from `src/`. After changing anything in `src/` run `python3 scripts/build.py`, then bump `VERSION` in `sw.js` (e.g. `nl-v2`) so returning players get the update.

| Path | What it is |
|---|---|
| `src/q.js` | Question generators for every topic and level |
| `src/data.js` | Topic names, level descriptions and interface text |
| `src/art.js` | The illustrations |
| `src/app.js`, `src/style.css` | Game logic and styling |
| `scripts/build.py` | Inlines `src/` into `index.html` |
| `icons/` | App icons and logo (`make_icons.py` regenerates the icon PNGs) |
| `fonts/` | Self-hosted Fredoka (SIL Open Font License) |

## Licence
The logo, illustrations, questions and game are © THE SAFAA SAFIYYAH PUBLICATION. All rights reserved. The bundled font keeps its own open licence (SIL OFL 1.1).
