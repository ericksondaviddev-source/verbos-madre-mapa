import subprocess, pathlib, json
voice = 'videos/take-historia-1/assets/piper-voice/en_US-lessac-medium.onnx'
STORIES = json.loads(pathlib.Path('scripts/contractions-lines.json').read_text(encoding='utf8'))
for si, lines in enumerate(STORIES, 1):
    out = pathlib.Path(f'videos/contractions-historia-{si}/audio'); out.mkdir(parents=True, exist_ok=True)
    for i, t in enumerate(lines, 1):
        mp3 = out / f'line-{i:02d}.mp3'
        if mp3.exists() and mp3.stat().st_size > 3000: print('ya', mp3); continue
        wav = mp3.with_suffix('.wav')
        r = subprocess.run(['piper','--model',voice,'--length-scale','1.12','--output_file',str(wav)], input=t.encode(), capture_output=True)
        if r.returncode != 0: print('FAIL', si, i, r.stderr.decode()[-300:]); continue
        subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',str(wav),'-ac','1','-ar','44100','-c:a','libmp3lame','-q:a','5',str(mp3)], check=True)
        wav.unlink(missing_ok=True)
        print(si, i, mp3.stat().st_size)