"""يولد audio/<key>.mp3 من lines.json بصوت George. المفتاح من ELEVENLABS_API_KEY."""
import json, os, sys, urllib.request, urllib.error

VOICE = "JBFqnCBsd6RMkjVDRZzb"  # George: صوت جاهز (premade) متاح للخطة المجانية
KEY = os.environ.get("ELEVENLABS_API_KEY", "proxy-injected")
here = os.path.dirname(os.path.abspath(__file__))
for name, text in json.load(open(os.path.join(here, "lines.json"), encoding="utf-8")).items():
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_64",
        data=json.dumps({"text": text, "model_id": "eleven_v3"}).encode(),
        headers={"Content-Type": "application/json", "xi-api-key": KEY})
    try:
        audio = urllib.request.urlopen(req, timeout=120).read()
    except urllib.error.HTTPError as e:
        sys.exit(f"{name}: {e.code} {e.read()[:300]!r}")
    open(os.path.join(here, "audio", name + ".mp3"), "wb").write(audio)
    print("ok", name)
