# Medieval greeting cards

Static site, no build step: https://w1lg3lm-debug.github.io/happy-new-year/

- `js/holidays.js`: holidays. Each has its base look, one look per language, extra ready-made cards, words and a tune. Add an entry and it appears in the page and the workshop.
- `js/parts.js`: the library of choices (`LIB[category][id]`). Add a line to add a choice. Keep ids once published: they are written into shared links.
- `js/scene.js`: draws a card on the page (`apply`) and as one still picture (`compose`).
- `js/studio.js`: the workshop. `js/fx.js`: snow, leaves, fireworks. `js/sound.js`: tunes and voices. `js/draw.js`, `js/classic.js`, `js/art.js`: the drawings.
- Addresses: `#de` New Year in German, `#halloween-pl` Halloween in Polish, `#c=…` somebody's own card (everything is in the link, nothing is stored on a server).
- `preview-*.jpg` and the small `en/ … halloween/pl/` pages only give chats a picture under a link. Previews are photographed from `?card` at 1200×630.
