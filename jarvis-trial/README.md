# جارفيس: نسخة تجريبية للتابلت

شاشة داكنة بدايرة نقط، بتكلمه ويرد، وبيعرض المواعيد والإيميل والأخبار والأهداف.

- الصفحة المنشورة على claude.ai هي اللي بتفكر وتسمع وتتكلم (capabilities: sample, dictation, tts, mcp).
- `index.html` لوحده بيشتغل في وضع العرض ببيانات أمثلة.
- Microsoft 365 للقراية بس: `outlook_email_search` و `outlook_calendar_search` و `sharepoint_search`. وفيه بحث على النت، ولو مش متاح بيدي لينك جوجل.
- `lines.json` جملة الترحيب. `ELEVENLABS_API_KEY=... python3 gen_voice.py` يولدها بصوت George.
- `python3 build.py` يعيد بناء `index.html`.
