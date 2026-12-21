import sys, shutil, pathlib, re
src, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
stories = sys.argv[3] if len(sys.argv)>3 else None
(dst/'scripts').mkdir(parents=True, exist_ok=True)
(dst/'assets/photos/src').mkdir(parents=True, exist_ok=True)
for item in (src/'scripts').iterdir(): shutil.copy2(item, dst/'scripts'/item.name)
for name in ['font-faces.css','gsap.min.js']: shutil.copy2(src/'assets'/name, dst/'assets'/name)
if (src/'assets/fonts').exists(): shutil.copytree(src/'assets/fonts', dst/'assets/fonts', dirs_exist_ok=True)
for name in ['package.json','hyperframes.json']: shutil.copy2(src/name, dst/name)
p = dst/'scripts/check-marks.py'; p.write_text(p.read_text(encoding='utf8').replace(src.name, dst.name), encoding='utf8')
if stories:
    d = dst/'scripts/dump-segments.mjs'
    t = d.read_text(encoding='utf8').replace('PUT_STORIES', stories).replace("process.argv[2] || 1", "process.argv[2] || 0")
    d.write_text(t, encoding='utf8')
print('scaffold', src.name, '->', dst.name, stories or '', 'ok')