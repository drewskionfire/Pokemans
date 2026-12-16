"""Cut the roster sprites out of the per-dex art files.

Front and back sprites are the same Gen 5 (Black/White) art, one file per dex
number, kept in the repo so a fresh checkout can re-cut them:

    assets/front-sprites/<dex>.png
    assets/back-sprites/<dex>.png

Each file is 96 x 96 px. A cut drops the white paper, fades the pale rim, trims
to the sprite and centres it on a square transparent canvas. Each file is saved
as <Name><dex><F or B>.png, for example Bulbasaur001F.png.

Forms that are not a dex row, such as Mega Blastoise, sit in the same folders
named by a slug instead of a number, for example mega-blastoise.png. That art
is already on a transparent background, so a form is only trimmed and padded.

    /tmp/venv/bin/python tools/cut-sprites.py          # fronts and backs
    /tmp/venv/bin/python tools/cut-sprites.py front    # fronts only
    /tmp/venv/bin/python tools/cut-sprites.py back     # backs only
    /tmp/venv/bin/python tools/cut-sprites.py forms    # forms only
    /tmp/venv/bin/python tools/cut-sprites.py back assets/back-sprites

Prints one line per file.
"""

import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONT_DIR = os.path.join(ROOT, "assets/front-sprites")
BACK_DIR = os.path.join(ROOT, "assets/back-sprites")
OUT_DIR = os.path.join(ROOT, "sprites")
PAD = 1

# name, dex
ROSTER = [
    ("Bulbasaur", 1), ("Charmander", 4), ("Squirtle", 7), ("Pikachu", 25),
    ("Sandshrew", 27), ("Vulpix", 37), ("Oddish", 43), ("Psyduck", 54), ("Machop", 66),
    ("Mew", 151), ("Misdreavus", 200), ("Steelix", 208), ("Snubbull", 209),
    ("Tyranitar", 248), ("Snorunt", 361),
]

# name, dex, source slug. A form borrows the dex of the species it comes from.
FORMS = [
    ("MegaBlastoise", 9, "mega-blastoise"),
    ("Gengar", 94, "gengar"),
]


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


def cut(img, paper=True):
    """One sprite: white gone, rim faded, trimmed, centred on a square canvas.

    Art that already has a transparent background skips the paper steps, which
    would fade the pale pixels on its silhouette.
    """
    if paper:
        img = soften_edge(clear_white(img))
    ys, xs = np.where(np.array(img)[:, :, 3] > 24)
    if len(xs) == 0:
        raise SystemExit("no sprite in that file")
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


def cut_forms(side):
    folder = FRONT_DIR if side == "F" else BACK_DIR
    for name, dex, slug in FORMS:
        path = os.path.join(folder, slug + ".png")
        if not os.path.exists(path):
            raise SystemExit("missing sprite file: %s" % path)
        save(name, dex, side, cut(Image.open(path), paper=False))


def cut_side(folder, side):
    for name, dex in ROSTER:
        path = os.path.join(folder, "%d.png" % dex)
        if not os.path.exists(path):
            raise SystemExit("missing sprite file: %s" % path)
        save(name, dex, side, cut(Image.open(path)))


def main():
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    if what not in ("all", "front", "back", "forms"):
        raise SystemExit("usage: cut-sprites.py [all|front|back|forms] [folder]")
    os.makedirs(OUT_DIR, exist_ok=True)
    if what in ("all", "front"):
        cut_side(FRONT_DIR, "F")
    if what in ("all", "back"):
        cut_side(sys.argv[2] if len(sys.argv) > 2 else BACK_DIR, "B")
    if what in ("all", "forms"):
        cut_forms("F")
        cut_forms("B")


if __name__ == "__main__":
    main()
