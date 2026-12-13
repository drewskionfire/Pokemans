"""Cut a sprite out of a sheet cell or a single file, with one set of rules.

Front sprites come from js/sprite-sheet.png, which holds 1025 Gen 5
(Black/White) sprites, 32 columns of 48 px cells. The sheet is close to dex
order but not exact: an extra sprite sits before Pikachu and a few families sit
out of place, so each Pokemon has the cell index that was checked by eye, not a
computed one.

Back sprites come from assets/back-sprites/<dex>.png, one file per dex number,
from the same Gen 5 set. The files are in the repo, so a fresh checkout can
re-cut them. To fetch one again:

    https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/<dex>.png

Every cut drops the white paper, fades the pale rim, trims to the sprite and
centres it on a square transparent canvas. Each file is saved as
<Name><dex><F or B>.png, for example Bulbasaur001F.png.

    /tmp/venv/bin/python tools/cut-sprites.py          # fronts and backs
    /tmp/venv/bin/python tools/cut-sprites.py front    # fronts only
    /tmp/venv/bin/python tools/cut-sprites.py back     # backs only
    /tmp/venv/bin/python tools/cut-sprites.py back assets/back-sprites

Prints one line per file.
"""

import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHEET = os.path.join(ROOT, "js/sprite-sheet.png")
BACK_DIR = os.path.join(ROOT, "assets/back-sprites")
OUT_DIR = os.path.join(ROOT, "sprites")
COLS = 32
CELL = 48
PAD = 1

# name, dex, cell on the sheet (front)
ROSTER = [
    ("Bulbasaur", 1, 0), ("Charmander", 4, 3), ("Squirtle", 7, 6),
    ("Pikachu", 25, 25), ("Vulpix", 37, 38), ("Oddish", 43, 46),
    ("Psyduck", 54, 59), ("Machop", 66, 73), ("Mew", 151, 187),
    ("Steelix", 208, 106), ("Tyranitar", 248, 285),
]


def cell_box(index):
    return ((index % COLS) * CELL, (index // COLS) * CELL,
            (index % COLS + 1) * CELL, (index // COLS + 1) * CELL)


def clear_white(img):
    """Drop the white paper, but keep white that is inside the sprite."""
    a = np.array(img.convert("RGBA"))
    rgb = a[:, :, :3].astype(np.int16)
    white = (rgb.min(axis=2) >= 236) & (a[:, :, 3] > 0)
    labels, count = ndimage.label(white)
    if count:
        edge = np.concatenate([labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]])
        drop = np.isin(labels, np.unique(edge[edge > 0]))
        a[drop, 3] = 0
    return Image.fromarray(a)


def soften_edge(img):
    """Fade the pale rim where the sprite blends into the white paper.

    Only the one pixel rim next to the empty space is touched, and only near
    neutral pixels from 215 grey up. A grey Pokemon keeps its body.
    """
    a = np.array(img.convert("RGBA"))
    rgb = a[:, :, :3].astype(np.int16)
    empty = a[:, :, 3] == 0
    rim = ndimage.binary_dilation(empty, iterations=1) & ~empty
    grey_rim = rim & ((rgb.max(axis=2) - rgb.min(axis=2)) <= 12) & (rgb.min(axis=2) >= 215)
    keep = np.clip((240.0 - rgb.min(axis=2).astype(np.float32)) / 25.0, 0.0, 1.0)
    a[:, :, 3] = np.where(grey_rim, (a[:, :, 3] * keep).astype(np.uint8), a[:, :, 3])
    return Image.fromarray(a)


def cut(img):
    """One sprite: white gone, rim faded, trimmed, centred on a square canvas."""
    img = soften_edge(clear_white(img))
    ys, xs = np.where(np.array(img)[:, :, 3] > 24)
    if len(xs) == 0:
        raise SystemExit("no sprite in that cell or file")
    sprite = img.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    side = max(sprite.size) + 2 * PAD
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(sprite, ((side - sprite.width) // 2, (side - sprite.height) // 2))
    return canvas


def save(name, dex, side, img):
    path = os.path.join(OUT_DIR, "%s%03d%s.png" % (name, dex, side))
    img.save(path, optimize=True)
    print("%-28s %dx%d  %.1f KB" % (
        os.path.relpath(path, ROOT), img.width, img.height,
        os.path.getsize(path) / 1024))


def cut_fronts():
    sheet = Image.open(SHEET)
    for name, dex, index in ROSTER:
        save(name, dex, "F", cut(sheet.crop(cell_box(index))))


def cut_backs(folder):
    for name, dex, _ in ROSTER:
        path = os.path.join(folder, "%d.png" % dex)
        if not os.path.exists(path):
            raise SystemExit("missing back sprite file: %s" % path)
        save(name, dex, "B", cut(Image.open(path)))


def main():
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    if what not in ("all", "front", "back"):
        raise SystemExit("usage: cut-sprites.py [all|front|back] [back folder (default "
                         "assets/back-sprites)]")
    os.makedirs(OUT_DIR, exist_ok=True)
    if what in ("all", "front"):
        cut_fronts()
    if what in ("all", "back"):
        cut_backs(sys.argv[2] if len(sys.argv) > 2 else BACK_DIR)


if __name__ == "__main__":
    main()
