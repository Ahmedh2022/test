# channel page built on the ui-ux-pro-max design system (claymorphism, Arabic RTL)
s = open('../scene.html', encoding='utf-8').read()
hero = s[s.index('function hero('):s.index('const bg=')]
page = '''<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>فرفوش</title>
<style>
@font-face{font-family:B;src:url(../fonts/BalooBhaijaan2.ttf);font-weight:400 800}
:root{--primary:#2563EB;--secondary:#F59E0B;--accent:#EC4899;--bg:#EFF6FF;--fg:#0F172A;--muted:#475569;--card:#fff}
*{box-sizing:border-box;margin:0;padding:0}body{font-family:B,sans-serif;background:var(--bg);color:var(--fg);line-height:1.6;font-size:17px}
main{max-width:520px;margin:auto;padding:20px;display:grid;gap:24px}
.clay{background:var(--card);border-radius:24px;border:3px solid #fff;box-shadow:0 10px 24px rgba(37,99,235,.16),inset 0 -6px 12px rgba(37,99,235,.08),inset 0 4px 8px #fff}
header{text-align:center;padding:20px}h1{font-size:34px;line-height:1.35;font-weight:800}h2{font-size:24px;font-weight:800;margin-bottom:12px}
p{color:var(--muted)}svg.hero{width:230px;height:260px;display:block;margin:0 auto}
a.btn{display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:20px;background:var(--accent);color:#000;font-weight:800;font-size:20px;text-decoration:none;margin-top:16px;box-shadow:inset 0 -6px 0 rgba(0,0,0,.18);transition:transform .2s ease-out}
a.btn:active{transform:scale(.96)}a.btn:focus-visible{outline:4px solid var(--primary);outline-offset:3px}
.values{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.values div{text-align:center;padding:16px 4px;font-weight:700}
.values i{display:block;width:44px;height:44px;margin:0 auto 8px;border-radius:50%}
.story{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 20px;margin-bottom:12px;font-weight:700}
.tag{background:var(--secondary);border-radius:12px;padding:2px 12px;font-size:14px;white-space:nowrap}
.parents{padding:20px;background:var(--primary);border-radius:24px;color:#fff}.parents p{color:#fff}
@media (prefers-reduced-motion:reduce){a.btn{transition:none}}
</style>
<main>
<header class="clay"><svg class="hero" viewBox="-300 -380 600 700" aria-label="فرفوش، بطل القناة" role="img"><g id="h"></g></svg>
<h1>حكايات فرفوش</h1><p>حكايات كرتون قصيرة للأطفال من 3 لـ6 سنين، كل حكاية فيها درس صغير.</p><a class="btn" href="#stories">اتفرجوا على الحكايات</a></header>
<section><h2>بنتعلّم إيه؟</h2><div class="values"><div class="clay"><i style="background:#EC4899"></i>الصدق</div><div class="clay"><i style="background:#2563EB"></i>التعاون</div><div class="clay"><i style="background:#F59E0B"></i>النضافة</div></div></section>
<section id="stories"><h2>أول الحكايات</h2><div class="story clay">فرفوش والكوباية المكسورة<span class="tag">قريبًا</span></div><div class="story clay">فرفوش وصحابه في الجنينة<span class="tag">قريبًا</span></div><div class="story clay">فرفوش وإيديه النضيفة<span class="tag">قريبًا</span></div></section>
<section class="parents"><h2>للأهالي</h2><p>اتفرج مع ابنك على الحكاية، واسأله بعدها: اتعلمت إيه النهارده؟</p></section>
</main>
<script>const INK='#2b2350',MOUTH=[0];''' + hero + '''document.getElementById('h').innerHTML=hero(1,{wave:1,talk:false});</script></html>'''
open('index.html', 'w', encoding='utf-8').write(page)
