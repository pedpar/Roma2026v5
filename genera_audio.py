# Genera audio/<id>.mp3 + audio/index.json con voce neurale italiana.
#   pip install edge-tts mutagen   ->   python tools/genera_audio.py
import re, json, asyncio, edge_tts
from mutagen.mp3 import MP3
src = open('app.js', encoding='utf8').read()
items = re.findall(r'id:\s*"(\w+)".*?audio:\s*"((?:[^"\\]|\\.)*)"', src, re.S)
VOICE, RATE, TARGET = 'it-IT-ElsaNeural', '-8%', 99   # 99 s = 1:39
async def main():
    done = []
    for id_, text in items:
        await edge_tts.Communicate(text.replace('. ', '. … '), VOICE, rate=RATE).save(f'audio/{id_}.mp3')
        d = MP3(f'audio/{id_}.mp3').info.length
        print(f'{id_:12} {int(d//60)}:{int(d%60):02d}  ({d-TARGET:+.0f} s rispetto a 1:39)')
        done.append(id_)
    json.dump(done, open('audio/index.json', 'w'))
asyncio.run(main())
