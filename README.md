# 1v1 Pocket Battle

A small browser game. Pick two Pokemon, then watch the turn battle.

## Play

Live: <https://drewskionfire.github.io/Pokemans/>

You can also open `index.html` in a browser. To serve the folder instead:

    python3 -m http.server 3000

Then open <http://localhost:3000>.

## Files

- `index.html`: the page.
- `css/styles.css`: the look.
- `js/game.js`: the game.
- `js/sprites.js`: the drawings and the `POCKET_ART_BOX` table.
- `sprites/`: the cutting files.

## Rebuild the sprite boxes after a drawing changes

Each drawing in `js/sprites.js` has a square box in `window.POCKET_ART_BOX`.
The box holds the whole body plus one unit of pad, so the drawing fills its
slot the same way a cut file fills its own.

1. Change a drawing in `js/sprites.js`.
2. Look at the new boxes:

       node tools/art-box.cjs

3. Write them into the table:

       node tools/art-box.cjs --write

4. Reload the page.

The tool reads the shapes in the drawing, not the images. It needs Node.js and
nothing else.
