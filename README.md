# Medieval greeting cards

Static site, no build step: https://w1lg3lm-debug.github.io/happy-new-year/

Everyone builds a card from scratch: little folk, hero, scenery and their own name for the holiday.

- `js/holidays.js`: the plain starting card (`own`), all words of the page, and the ready-made holidays. Those are kept but not offered: set `OFFER` to `true` to bring back their buttons and tab. Their old links still open.
- `js/minis.js`: the little folk. `js/sandbox.js`: adding, dragging and drawing them. How they move: `style.css`, "the sandbox".
- `js/parts.js`: the library of choices (`LIB[category][id]`). Add a line to add a choice. Keep ids once published: they are written into shared links.
- `js/scene.js`: draws a card on the page (`apply`) and as one still picture (`compose`).
- `js/studio.js`: the workshop. `js/fx.js`: snow, leaves, fireworks. `js/sound.js`: background music (Greensleeves), character sounds, tunes and voices. `js/castle.js` (the castle, built from interchangeable parts), `js/heroes.js` (heads and `bodies`), `js/gear.js`, `js/brush.js`, `js/draw.js`, `js/classic.js`, `js/art.js`: the drawings.
- Addresses: `#my-de` the starting card in German, `#de` New Year in German, `#halloween-pl` Halloween in Polish, `#c=…` somebody's own card (everything is in the link, nothing is stored on a server).
- `preview-*.jpg` and the small `en/ … halloween/pl/` pages only give chats a picture under a link. Previews are photographed from `?card` at 1200×630.
