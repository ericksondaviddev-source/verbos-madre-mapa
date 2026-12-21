import shutil, pathlib, glob
src = pathlib.Path('videos/take-historia-2')
dst = pathlib.Path('videos/take-historia-3')
ignore = shutil.ignore_patterns('audio','snapshots','renders','render-raw.mp4','output.mp4','mixed*.mp4','final-*.mp4','assets','__pycache__')
if dst.exists(): shutil.rmtree(dst)
shutil.copytree(src, dst, ignore=ignore)
for sub in ['audio','assets/photos/src','assets/fonts','snapshots']:
    (dst/sub).mkdir(parents=True, exist_ok=True)
(dst/'assets/gsap.min.js').write_bytes((src/'assets/gsap.min.js').read_bytes())
shutil.copy(src/'assets/font-faces.css', dst/'assets/font-faces.css')
for f in (src/'assets/fonts').glob('*'): shutil.copy(f, dst/'assets/fonts'/f.name)
for p in dst.rglob('*.py'):
    t = p.read_text(encoding='utf8').replace('take-historia-2','take-historia-3')
    p.write_text(t, encoding='utf8')
for p in dst.rglob('*.json'):
    if p.name in ('package.json','meta.json'):
        p.write_text(p.read_text(encoding='utf8').replace('take-historia-2','take-historia-3'), encoding='utf8')
print('scaffold take-historia-3 ok')
