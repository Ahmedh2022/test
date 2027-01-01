---
name: video-montage-reel
description: Build a 9:16 Arabic kinetic montage reel in After Effects from a video of someone speaking (or a voice recording) - warm paper / black / one red, Thmanyah Sans words that land on the spoken word, one stretched kashida word per sentence, cut-out objects, connected slide transitions, slow camera push. Use for any new vertical video in this style - ريل كلام ونصوص / مونتاج صوتي / كشيدة بتتمدد / kinetic typography بالعربي - or whenever a stretched kashida word is animated. Contains the ExtendScript kit, the kashida outline tool, the easing values, a full placeholder example and the checks.
---

# ريل المونتاج من فيديو متحدث

> **English summary.** A method and a kit for 9:16 Arabic reels led by a voice-over: one sentence = one scene, every word appears on the frame it is spoken, one word per sentence stretches its kashida as a single vector outline (never two masked halves), and neighbouring scenes slide as one connected piece. `tools/` turns a scene table into data for After Effects, `kit/` builds the comps with ExtendScript, `example/` is a complete 19-scene reel with placeholder text. Work order: script → voice → scene table → still frames → data → build → draft → checks. Settings to edit are marked `SETTINGS` at the top of each file.

كل المسارات تحت نسبية لمجلد السكيل نفسه (المجلد اللي فيه هذا الملف).

## الأسلوب باختصار
- **الصوت هو القائد.** جملة = مشهد. كل كلمة بتظهر على لحظة نطقها، والكلمة الأولى على أول فريم تقريبًا.
- **ألوان:** ورق `229,223,210`، أسود `17,13,13`، أحمر `172,4,44`، أبيض `250,249,246`، حبر `58,54,51`. تناوب ورق / أسود، ومشهد أحمر واحد بس بكل الفيديو (الذروة). قيم البناء الفعلية بـ `RK.C` داخل `kit/rk.jsx`.
- **خط:** Thmanyah Sans. كلمة وحدة كبيرة Black بكل جملة، والباقي Light/Medium أصغر بكثير.
- **الكشيدة هي التوقيع:** كلمة وحدة بالجملة بتتمدد، والتمديد لازم يخدم المعنى.
- **صورة:** غرض واحد مقصوص (تصوير أبيض وأسود أو 3D) على خلفية فاضية، شعاع ضوء، دخان وغبار خفيف بالمشاهد السودا.
- **إيقاع:** 15–19 مشهد بـ33 ثانية، المشهد 1.2–3.5 ثانية، 30fps.

## الحركة (أرقام مقاسة)
| حركة | القيمة |
|---|---|
| ظهور كلمة | صعود 10% من الحجم، `cubic-bezier(.16,1,.3,1)` بـ14 فريم، بلور ‎17%+8 → 0 بـ9–15 فريم. Opacity: 5 فريمات للكبير (140+)، 8 للصغير |
| تمديد الكشيدة | نفس المنحنى بـ40 فريم، 85% من الحركة لليمين و15% لليسار |
| نقلة بين مشهدين | المشهدان قطعة وحدة، مسافة 1.05–1.25 فريم، `cubic-bezier(.6,0,.25,1)`، ‏30–45 فريم |
| بارالاكس النقلة | النص أسرع من الصورة 12–19%، الهيدر 3–8%، والشخص المقصوص بيسبق الورقة 66–112px |
| كاميرا | زوم مستمر ‎+0.078% بالفريم. دخول من ‎.3–.5، وخروج لـ 2–3.7 |

## الكشيدة: مسار واحد، ممنوع القص
- **الغلط الشائع:** الكلمة نصين بماسك بينزلقوا، فبيبيّن طرف مربّع وكسرة عند الوصلة. **ممنوعة نهائيًا.**
- **الصح:** `tools/kpath.py` بياخد حدود الحروف من الخط نفسه، وبيحرّك بس النقاط اللي داخل الكشيدة. الباقي بينزلق بدون ما يتغيّر شكله، والنقاط بتتحرك كقطعة وحدة.
- `kpath.py words.json kpaths.jsx` بيطلّع `RKK`، و`RK.word` بيستعملها لحاله: شكل Shape Layer وعليه سلايدر واحد `Stretch` من 0 لـ100.
- البداية = الكلمة بشكلها الطبيعي بدون كشيدة. لتمديد أطول: زِد عدد `ـ` بالنص و`w` النهائي، أو صغّر حجم الكلمة.
- حط `ـ` بس بين حرفين متصلين (مثلًا بعد س ص ح م ي ف، مش بعد ا د ر و).
- أي كلمة فيها `ـ` ومش موجودة بـ `RKK` بتوقّف البناء برسالة خطأ: شغّل `kpath.py` على القائمة كاملة قبل البناء.
- **أول تشغيل جوّا الأفتر:** كلمة وحدة، فريمات 0/3/8/20/40 مكبّرة على الوصلة، قبل باقي الكلمات.

## جدول المشاهد
سطر لكل مشهد قبل أي بناء:

| # | الجملة | الخلفية | الغرض | الكلمة الكبيرة | كلمة الكشيدة | النقلة للي بعده |
|---|---|---|---|---|---|---|
| 1 | كل فكرة جيدة تبدأ بكلمة | ورق | المتحدث + قرص أحمر | تبدأ بكلمة | بكلمــة | انزلاق x |
| 2 | البداية: صوت واضح أولًا | ورق | كرت صورة | البداية | البدايـــة | انزلاق y |
| 3 | ثم الإيقاع مع النص يتحرك | أسود | غرض تحت شعاع | مع النص | يتحــرك | زوم وقطع |

الجدول الكامل للمثال (19 مشهد) مكتوب كبيانات بـ `example/make_data.py`: النص، الوزن، الحجم، فريم النطق، النقلات، الكاميرا.

## ترتيب الشغل
1. **فكرة وسكربت** ← موافقة المستخدم. 70–80 كلمة لـ30 ثانية، هوك بأول جملة، وقلبة بالآخر.
2. **صوت** ← طلّعه من فيديو المتحدث (أو من تسجيل جاهز)، شيل السكتات، وطلّع توقيت كل كلمة بالفريم.
3. **جدول المشاهد** (فوق).
4. **فريمات ثابتة** لكل المشاهد ← موافقة قبل أي تحريك.
5. **مجلد المشروع:** `my-reel/` وداخله `ae/ assets/ footage/ audio/ renders/`. انسخ ملفات `kit/` و`example/*.jsx` لمجلد `ae/` (كلهم بنفس المجلد)، وعدّل `RK.root` و`RK.font` بأول `rk.jsx`.
6. **البيانات:** نسخة من `example/make_data.py` بنصك وتوقيتك ← `data.jsx` + `words.json`، وبعدها `kpath.py` ← `kpaths.jsx`:
   ```
   python make_data.py my-reel/ae
   python kpath.py my-reel/ae/words.json my-reel/ae/kpaths.jsx
   ```
   إذا نقلت `make_data.py` من مكانه، عدّل `TOOLS` بأوله لمجلد `tools`.
7. **البناء بالأفتر** عن طريق الـMCP، بعد ما المستخدم يحكي ابدأ، وبمشروع جديد محفوظ. شغّل كل ملف من مكانه حتى تنقرا أسطر `#include`: `$.evalFile(new File('C:/my-reel/ae/kit.jsx'))`. الترتيب: `kit.jsx` ← ملفات المشاهد ← `montage.jsx` ← `reel_comp.jsx`.
8. **مسودة كاملة** بـ `render_reel.jsx` ← الفحوصات ← عرض على المستخدم.

## الفحوصات
- `python wtime.py draft.mp4 words.json`: كل كلمة نص شفافيتها لازم توصل بين ‎-1 و+4 فريم من فريم النطق، وعرض كلمة الكشيدة بيكبر لـ100%. التصحيح بجدول `RK.WF` بـ `rk.jsx`.
- فريمات عند كل نقلة: لا حافة صورة مبيّنة، ولا خط بين الخلفيتين، ولا فريمات سودا أو مكررة.
- وصلة الكشيدة مكبّرة بفريمات 0/3/8/20/40.
- مشهد أحمر واحد بس، وكلمة كشيدة وحدة بالجملة.
- الصوت: المتحدث أوضح شي، والمؤثرات أوطى منه بـ15dB على الأقل.
- حقوق: الصوت والموسيقى والصور والخط، كلها ملكك أو مرخّصة للنشر.

## دروس بتوفّر وقت
- إنشاء طبقات نص بالسكربت بيصير بطيء جدًا بمشروع كبير محفوظ: لتصحيح توقيت كم كلمة، عدّل مفاتيح الطبقات الموجودة بسكربت صغير بدل إعادة البناء.
- نافذة «Undo group mismatch» ممكن توقف الـMCP، فلا تستعمل undo groups.
- لا تعمل المشاهد بعرض الفريم بالضبط: الكانفس أوسع 200/280px من كل جهة، والشخص المقصوص بكومب أوسع (`RK.edge`).
- الدخان وضوء الورق ثابتين بالمونتاج، مش داخل المشهد.
- العدّاد: مفاتيحه على نص فريم.
- H.264 من الأفتر ممكن يطلع بدون وسم لون. الوسم بدون إعادة ضغط: `ffmpeg -i in.mp4 -c copy -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1 -color_primaries bt709 -color_trc bt709 -colorspace bt709 out.mp4`
- الباقي بالتفصيل: `example/METHOD_full.md`.

## الملفات
- `kit/`: `rk.jsx` (الدوال والإعدادات)، `kit.jsx` (استيراد الملفات، المتحدث، شعاع، دخان، غبار)، `montage.jsx`، `reel_comp.jsx`، `render_reel.jsx`. الأرقام بقسم `SETTINGS` بأول `montage.jsx` تابعة للمثال وبتتغيّر لكل فيديو.
- `tools/`: `kpath.py`، `wtime.py`. بدهم بايثون فيه fonttools + uharfbuzz + opencv-python + numpy، والخط بصيغة `.otf`.
- `example/`: 19 مشهد كاملين بنص تجريبي محايد. الصور والفيديو مش مرفقين: أي ملف ناقص بيتبدّل بـ placeholder ملوّن بنفس المقاس.
