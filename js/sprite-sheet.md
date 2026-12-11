# Sprite sheet

`sprite-sheet.png` is a reference picture of every Pokémon. The game does not read it.
The game draws its eight sprites inline in `sprites.js`.

- **Source:** PokéAPI sprites, `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/<dex>.png`
  for dex 1 to 1025, read in December 2026.
- **Order:** National Dex, left to right, then top to bottom. The sheet is not grouped by
  family. The cell for dex *n* is at row `(n - 1) // 32`, column `(n - 1) % 32`.
- **Grid:** 32 columns and 33 rows, so 1056 cells for 1025 sprites. The last row is part full.
- **Cell size:** 64 × 64 px. Sheet size is 2048 × 2112 px, on a white background, with no labels.
- **How each cell was made:** crop the sprite to its edges, scale it to fit 56 px, then centre
  it in the cell, which leaves 4 px of space on every side. Saved as a 256-colour PNG.

To rebuild it, download the 1025 files into one folder, resize each one the same way and place
it in its cell in dex order.
