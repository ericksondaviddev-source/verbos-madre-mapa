import asyncio, edge_tts, pathlib, json
VOICE = 'en-US-ChristopherNeural'
STORIES = json.loads(pathlib.Path('scripts/contractions-lines.json').read_text(encoding='utf8'))
async def one(text, dest):
    try:
        await edge_tts.Communicate(text, VOICE, rate='-5%').save(str(dest))
        print(dest, dest.stat().st_size)
    except Exception as e:
        print('RETRY', dest, e); await asyncio.sleep(10)
        await edge_tts.Communicate(text, VOICE, rate='-5%').save(str(dest))
        print(dest, dest.stat().st_size)
async def main():
    for si, lines in enumerate(STORIES, 1):
        out = pathlib.Path(f'videos/contractions-historia-{si}/audio'); out.mkdir(parents=True, exist_ok=True)
        for i, t in enumerate(lines, 1):
            dest = out / f'line-{i:02d}.mp3'
            if dest.exists() and dest.stat().st_size > 3000: print('ya', dest); continue
            await one(t, dest)
asyncio.run(main())