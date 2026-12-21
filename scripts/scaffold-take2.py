import shutil, pathlib
src = pathlib.Path('videos/take-historia-1')
dst = pathlib.Path('videos/take-historia-2')
ignore = shutil.ignore_patterns('audio','snapshots','renders','render-raw.mp4','output.mp4','mixed*.mp4','piper-voice','assets','__pycache__')
if dst.exists(): shutil.rmtree(dst)
shutil.copytree(src, dst, ignore=ignore)
(dst/'audio').mkdir(exist_ok=True)
(dst/'assets/photos/src').mkdir(parents=True, exist_ok=True)
(dst/'assets/fonts').mkdir(parents=True, exist_ok=True)
for f in ['gsap.min.js','font-faces.css','plan.json']:
    p = src/'assets'/f
    if p.exists() and f != 'plan.json': shutil.copy(p, dst/'assets'/f)
for f in (src/'assets/fonts').glob('*'): shutil.copy(f, dst/'assets/fonts'/f.name)
for f in pathlib.Path('videos/take-historia-2/audio').glob('*'): pass
import glob as g
for f in g.glob('videos/take-historia-2/audio/slow/*'): pathlib.Path(f).unlink()
print('scaffold ok')
