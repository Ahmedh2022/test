# ستايل الفيديو البرتقالي (آخر نسخة: العقاد 40 ثانية)

الخطوات من جوه فولدر فيه نسخة من الملفات دي:
1. `pip install faster-whisper rembg opencv-python-headless` و `npm i three@0.170`
2. استخرج الكادرات: `ffmpeg -t 40.2 -i VIDEO -vf "fps=15,crop=576:420:0:170" src/%04d.png` (الـ crop حسب الفيديو)
3. `python3 cut.py` لقص المتكلم (الكادرات في `cut/`)
4. عدّل المشاهد والكلام في `scene.html`، والرموز 3D في `three3d.js`
5. `SRC=VIDEO node render.js` (أو `node render.js 2,10` للقطات معاينة)

الخط Alexandria من Google Fonts برخصة OFL. الفيديوهات نفسها مش محفوظة هنا.
