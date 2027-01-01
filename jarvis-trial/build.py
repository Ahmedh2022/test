"""يجمع template.html + الكلام + الأصوات + الخط في index.html واحد."""
import base64, json, os

os.chdir(os.path.dirname(os.path.abspath(__file__)))
b64 = lambda p: base64.b64encode(open(p, "rb").read()).decode()
lines = json.load(open("lines.json", encoding="utf-8"))
audio = {k: "data:audio/mpeg;base64," + b64(f"audio/{k}.mp3")
         for k in list(lines) + ["george-ar-sample"] if os.path.exists(f"audio/{k}.mp3")}
html = open("template.html", encoding="utf-8").read()
html = (html.replace("__FONT400__", b64("../video-kit/fonts/a0.ttf")).replace("__FONT__", b64("../video-kit/fonts/a1.ttf"))
            .replace("__LINES__", json.dumps(lines, ensure_ascii=False))
            .replace("__AUDIO__", json.dumps(audio)))
open("index.html", "w", encoding="utf-8").write(html)
print("index.html", len(html) // 1024, "KB, voiced lines:", [k for k in lines if k in audio])
