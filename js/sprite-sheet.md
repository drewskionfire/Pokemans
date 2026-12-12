# Sprite sheet

`sprite-sheet.png` is a reference picture of every Pokémon. The game does not read it.
The game draws its eight sprites inline in `sprites.js`.

- **Order:** the same order as `docs/reference/pokedex-order.md`, so the sheet is in family
  blocks. Cell *n* holds Order *n* from that file. Left to right, then top to bottom.
- **Source:** PokéAPI sprites, `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/<dex>.png`
  for dex 1 to 1025, read in December 2026.
- **Grid:** 32 columns and 33 rows, so 1056 cells for 1025 sprites. The last row is part full.
- **Cell size:** 48 × 48 px. Sheet size is 1536 × 1584 px, on a white background, with no labels.
- **Colours:** 64, no dither, and the sprites are shrunk with a nearest-pixel filter. Both keep
  the file near 0.45 MB.
- **How each cell was made:** crop the sprite to its edges, scale it to fit 42 px, then centre
  it in the cell, which leaves 3 px of space on every side.

- **Build script:** `tools/sprite-sheet.py`. It reads the Dex column of
  `docs/reference/pokedex-order.md` in Order order, downloads any missing sprite into
  `/tmp/sprites`, and writes this file. Run it from the repo root with Pillow installed:
  `python3 tools/sprite-sheet.py`.
