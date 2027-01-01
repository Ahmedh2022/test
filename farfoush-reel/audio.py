# Voice (edge-tts, Egyptian) + original music/effects -> audio.wav and timing.js
import asyncio, json, os, subprocess, wave, edge_tts, numpy as np
SR, DUR = 48000, 30.0
STARTS = [0.15, 6.0, 10.4, 16.4, 23.6]
LINES = ['ابنك ماسك الموبايل؟ خليه يتفرج على حاجة تفيده.',
         'أهلًا بيكم في قناة فَرْفُوش!',
         'حكايات ملوّنة، كل حكاية فيها درس صغير.',
         'الصدق، والتعاون، والنضافة، بطريقة يحبها.',
         'اشترك في القناة، وخلي كل يوم فيه حكاية!']

async def say(text, out):
    c = edge_tts.Communicate(text, 'ar-EG-SalmaNeural', rate='-6%', pitch='+8Hz',
                             boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
    words = []
    with open(out, 'wb') as f:
        async for m in c.stream():
            if m['type'] == 'audio': f.write(m['data'])
            elif m['type'] == 'WordBoundary': words.append((m['text'], m['offset'] / 1e7))
    return words

def pcm(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

n = int(SR * DUR)
voice, music = np.zeros(n), np.zeros(n)

def add(buf, at, x):
    i = int(at * SR); x = x[:max(0, n - i)]; buf[i:i + len(x)] += x

def note(midi, length=.5, vol=.1):
    t = np.arange(int(SR * length)) / SR; f = 440 * 2 ** ((midi - 69) / 12)
    return vol * (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*f*3*t)*np.exp(-t*18)) * np.exp(-t*7) * np.minimum(1, t*300)

async def main():
    words = []
    for k, (line, start) in enumerate(zip(LINES, STARTS)):
        w = await say(line, f'v{k}.mp3'); x = pcm(f'v{k}.mp3'); add(voice, start, x)
        words.append([[a, round(start + b, 3)] for a, b in w])
        end = start + np.nonzero(np.abs(x) > .01)[0][-1] / SR
        print(k, round(start, 2), '->', round(end, 2))
        assert end < (STARTS[k+1] if k < 4 else DUR), 'line runs into the next scene'
    # original 8-bar pentatonic tune, 112 bpm
    beat = 60 / 112
    tune = [72,76,79,76, 74,76,72,None, 69,72,76,74, 72,74,67,None]
    bass = [48,55,45,53]
    for i in range(int(DUR / (beat/1))):
        m = tune[i % 16]
        if m: add(music, i*beat, note(m, .45, .11))
        if i % 2 == 0: add(music, i*beat, note(bass[(i//4) % 4], .8, .12))
    for at in [5.75, 10.15, 16.15, 23.3]:           # scene change: rising chime
        for j, m in enumerate([79, 84, 88]): add(music, at + j*.07, note(m, .6, .14))

    # duck the music under the voice
    hop = SR // 100
    rms = np.array([np.sqrt(np.mean(voice[i:i+hop]**2)) for i in range(0, n, hop)])
    talk = np.convolve((rms > .015).astype(float), np.ones(30)/30, 'same')
    gain = np.interp(np.arange(n), np.arange(len(rms))*hop, 1 - .6*np.minimum(1, talk*2))
    mix = voice + music * gain * .8
    mix[-SR:] *= np.linspace(1, 0, SR)
    mix *= .93 / np.abs(mix).max()
    with wave.open('audio.wav', 'wb') as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((mix * 32767).astype(np.int16).tobytes())
    mouth = [round(float(min(1, np.sqrt(np.mean(voice[int(i*SR/30):int((i+1)*SR/30)]**2)) / .12)), 2) for i in range(int(DUR*30))]
    open('timing.js', 'w').write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';\nconst MOUTH=' + json.dumps(mouth) + ';\n')
    print(json.dumps(words, ensure_ascii=False))

asyncio.run(main())
