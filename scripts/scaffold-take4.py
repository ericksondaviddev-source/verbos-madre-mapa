import shutil, pathlib
src = pathlib.Path('videos/take-historia-3')
dst = pathlib.Path('videos/take-historia-4')
keep = pathlib.Path('videos/_keep_take4_audio')
if (dst/'audio').exists():
    if keep.exists(): shutil.rmtree(keep)
    shutil.move(str(dst/'audio'), str(keep))
ignore = shutil.ignore_patterns('audio','snapshots','renders','render-raw.mp4','output.mp4','mixed*.mp4','final-*.mp4','assets','__pycache__')
if dst.exists(): shutil.rmtree(dst)
shutil.copytree(src, dst, ignore=ignore)
for sub in ['audio','assets/photos/src','assets/fonts','snapshots']:
    (dst/sub).mkdir(parents=True, exist_ok=True)
if keep.exists():
    for f in keep.glob('line-*.mp3'): shutil.copy(f, dst/'audio'/f.name)
    shutil.rmtree(keep)
(dst/'assets/gsap.min.js').write_bytes((src/'assets/gsap.min.js').read_bytes())
shutil.copy(src/'assets/font-faces.css', dst/'assets/font-faces.css')
for f in (src/'assets/fonts').glob('*'): shutil.copy(f, dst/'assets/fonts'/f.name)
for p in dst.rglob('*.py'):
    p.write_text(p.read_text(encoding='utf8').replace('take-historia-3','take-historia-4'), encoding='utf8')
for p in dst.rglob('package.json'):
    p.write_text(p.read_text(encoding='utf8').replace('take-historia-3','take-historia-4'), encoding='utf8')
print('scaffold take-historia-4 ok, clips:', len(list((dst/'audio').glob('line-*.mp3'))))
