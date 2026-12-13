import os, re, sys, math, io, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

ROOT = "/workspace/chats/91f63578d9e5dcb0f167ea69"
MD = os.path.join(ROOT, "docs/reference/pokedex-order.md")
CACHE = "/tmp/sprites"
COLS = 32

# Order n -> Dex, taken from the reference table.
dex = []
for line in open(MD, encoding="utf-8"):
    if not line.startswith("| "):
        continue
    parts = [p.strip() for p in line.strip().strip("|").split("|")]
    if len(parts) < 3:
        continue
    if not parts[0].isdigit() or not parts[1].isdigit():
        continue
    order, num = int(parts[0]), int(parts[1])
    assert order == len(dex) + 1, (order, len(dex))
    dex.append(num)
assert len(dex) == 1025, len(dex)
assert len(set(dex)) == 1025, "duplicate dex number"
assert dex[0] == 1 and dex[161] == 133, (dex[0], dex[161])
print("order parsed:", len(dex), "first 6:", dex[:6], "slot 162:", dex[161])

os.makedirs(CACHE, exist_ok=True)
missing = [n for n in dex if not os.path.exists(f"{CACHE}/{n:04d}.png")]

def get(n):
    url = f"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{n}.png"
    for _ in range(3):
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                data = r.read()
            open(f"{CACHE}/{n:04d}.png", "wb").write(data)
            return None
        except Exception as e:
            err = e
    return f"{n}: {err}"

if missing:
    print("downloading", len(missing))
    with ThreadPoolExecutor(16) as ex:
        errs = [e for e in ex.map(get, missing) if e]
    print("failed:", errs[:10])
    if errs:
        sys.exit(1)
print("cached:", len(os.listdir(CACHE)))

def build(cell, pad, colors, out):
    inner = cell - 2 * pad
    rows = math.ceil(len(dex) / COLS)
    sheet = Image.new("RGBA", (COLS * cell, rows * cell), (255, 255, 255, 255))
    for i, n in enumerate(dex):
        spr = Image.open(f"{CACHE}/{n:04d}.png").convert("RGBA")
        box = spr.getbbox()
        if box:
            spr = spr.crop(box)
        w, h = spr.size
        s = min(inner / w, inner / h)
        size = (max(1, round(w * s)), max(1, round(h * s)))
        r = "NEAREST" if s < 1 else "LANCZOS"
        spr = spr.resize(size, Image.Resampling.__members__[r])
        x = (i % COLS) * cell + (cell - size[0]) // 2
        y = (i // COLS) * cell + (cell - size[1]) // 2
        sheet.alpha_composite(spr, (x, y))
    flat = Image.new("RGB", sheet.size, (255, 255, 255))
    flat.paste(sheet, (0, 0), sheet)
    q = flat.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    q.save(out, optimize=True)
    print(f"{out}: cell {cell}, {colors} colours, {sheet.size[0]}x{sheet.size[1]}, {os.path.getsize(out)/1048576:.2f} MB")

build(64, 4, 64, "/tmp/sheet_a.png")
build(64, 4, 32, "/tmp/sheet_b.png")
build(48, 3, 64, "/tmp/sheet_c.png")

def tiny(out, cell, colors):
    inner = cell - 2 * (4 if cell >= 64 else 3)
    rows = math.ceil(len(dex) / COLS)
    sheet = Image.new("RGBA", (COLS * cell, rows * cell), (255, 255, 255, 255))
    for i, n in enumerate(dex):
        spr = Image.open(f"{CACHE}/{n:04d}.png").convert("RGBA")
        box = spr.getbbox()
        if box:
            spr = spr.crop(box)
        w, h = spr.size
        s = min(inner / w, inner / h)
        size = (max(1, round(w * s)), max(1, round(h * s)))
        spr = spr.resize(size, Image.Resampling.LANCZOS)
        sheet.alpha_composite(spr, ((i % COLS) * cell + (cell - size[0]) // 2,
                                    (i // COLS) * cell + (cell - size[1]) // 2))
    flat = Image.new("RGB", sheet.size, (255, 255, 255)); flat.paste(sheet, (0, 0), sheet)
    q = flat.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    q.save(out, optimize=True)
    print(f"{out}: cell {cell}, {colors} colours, {flat.size[0]}x{flat.size[1]}, {os.path.getsize(out)/1048576:.2f} MB")

tiny("/tmp/sheet_d.png", 48, 32)
