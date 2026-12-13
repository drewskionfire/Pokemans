import lzma, os, subprocess, sys, re, urllib.request

DEBS = '/tmp/debs'
LIBS = '/tmp/libs'
BASE = 'http://archive.ubuntu.com/ubuntu/'

idx = {}
for comp in ('main', 'universe'):
    data = lzma.open(os.path.join(DEBS, 'P-%s.xz' % comp)).read().decode('utf-8', 'replace')
    for block in data.split('\n\n'):
        name = ver = fn = None
        deps = ''
        arch = ''
        for line in block.split('\n'):
            if line.startswith('Package: '): name = line[9:].strip()
            elif line.startswith('Version: '): ver = line[9:].strip()
            elif line.startswith('Filename: '): fn = line[10:].strip()
            elif line.startswith('Depends: '): deps = line[9:].strip()
            elif line.startswith('Architecture: '): arch = line[14:].strip()
        if name and fn and arch in ('amd64', 'all'):
            cur = idx.get(name)
            if cur is None or True:
                idx.setdefault(name, (fn, deps))

def resolve(name, seen, out):
    name = name.strip()
    if not name or name in seen:
        return
    seen.add(name)
    if name not in idx:
        print('missing package:', name)
        return
    out.append(name)
    deps = idx[name][1]
    if not deps:
        return
    for part in deps.split(','):
        alt = part.split('|')[0].strip()
        alt = re.sub(r'\s*\(.*?\)', '', alt).split(':')[0].strip()
        resolve(alt, seen, out)

roots = sys.argv[1:]
seen, out = set(), []
for r in roots:
    resolve(r, seen, out)

for name in out:
    fn = idx[name][0]
    dest = os.path.join(DEBS, os.path.basename(fn))
    if not os.path.exists(dest):
        try:
            urllib.request.urlretrieve(BASE + fn, dest)
        except Exception as e:
            print('download failed', name, e)
            continue
    subprocess.run(['dpkg-deb', '-x', dest, LIBS], check=False)

print('extracted', len(out), 'packages')
