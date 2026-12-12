"""Build js/sprite-sheet.png: every Pokémon, in the order of the reference list.

Cells follow docs/reference/pokedex-order.md, so cell n holds Order n and each
family sits together. The sprites come from PokéAPI, cached under /tmp/sprites.

    /tmp/venv/bin/python tools/sprite-sheet.py

Needs Pillow. The script writes js/sprite-sheet.png and prints the size of the
file. See js/sprite-sheet.md for the grid and the source.
"""

import math
import os
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD = os.path.join(ROOT, "docs", "reference", "pokedex-order.md")
OUT = os.path.join(ROOT, "js", "sprite-sheet.png")
CACHE = "/tmp/sprites"
COLS = 32
CELL = 48
PAD = 3
COLOURS = 64
SPRITE_URL = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{}.png"


def read_order():
    """The Dex column of the reference table, in Order order."""
    dex = []
    with open(MD, encoding="utf-8") as f:
        for line in f:
            if not line.startswith("| "):
                continue
            parts = [p.strip() for p in line.strip().strip("|").split("|")]
            if len(parts) < 3 or not parts[0].isdigit() or not parts[1].isdigit():
                continue
            order, num = int(parts[0]), int(parts[1])
            assert order == len(dex) + 1, (order, len(dex))
            dex.append(num)
    assert len(dex) == 1025, len(dex)
    assert len(set(dex)) == 1025, "duplicate dex number"
    return dex


def download(n):
    path = os.path.join(CACHE, "%04d.png" % n)
    if os.path.exists(path):
        return None
    for _ in range(3):
        try:
            with urllib.request.urlopen(SPRITE_URL.format(n), timeout=30) as r:
                data = r.read()
            with open(path, "wb") as f:
                f.write(data)
            return None
        except Exception as e:  # noqa: BLE001 - the last error is the one worth printing
            last = e
    return "%s: %s" % (n, last)


def main():
    dex = read_order()
    os.makedirs(CACHE, exist_ok=True)
    missing = [n for n in dex if not os.path.exists(os.path.join(CACHE, "%04d.png" % n))]
    if missing:
        print("downloading %d sprites" % len(missing))
        with ThreadPoolExecutor(16) as ex:
            errors = [e for e in ex.map(download, missing) if e]
        if errors:
            print("download failed: " + "; ".join(errors[:10]))
            sys.exit(1)

    rows = math.ceil(len(dex) / COLS)
    inner = CELL - 2 * PAD
    sheet = Image.new("RGBA", (COLS * CELL, rows * CELL), (255, 255, 255, 255))
    for i, n in enumerate(dex):
        spr = Image.open(os.path.join(CACHE, "%04d.png" % n)).convert("RGBA")
        box = spr.getbbox()
        if box:
            spr = spr.crop(box)
        w, h = spr.size
        scale = min(inner / w, inner / h)
        size = (max(1, round(w * scale)), max(1, round(h * scale)))
        # The sprites are pixel art. Shrinking them with NEAREST keeps the pixels sharp
        # and keeps the file small, where a smooth filter adds shades that cost space.
        spr = spr.resize(size, Image.Resampling.NEAREST)
        sheet.alpha_composite(
            spr,
            ((i % COLS) * CELL + (CELL - size[0]) // 2,
             (i // COLS) * CELL + (CELL - size[1]) // 2),
        )

    flat = Image.new("RGB", sheet.size, (255, 255, 255))
    flat.paste(sheet, (0, 0), sheet)
    flat.quantize(
        colors=COLOURS,
        method=Image.Quantize.MEDIANCUT,
        dither=Image.Dither.NONE,
    ).save(OUT, optimize=True)
    print("%s: %d cells, %d columns of %d px, %dx%d, %.2f MB" % (
        os.path.relpath(OUT, ROOT), len(dex), COLS, CELL,
        flat.size[0], flat.size[1], os.path.getsize(OUT) / 1048576))


if __name__ == "__main__":
    main()
