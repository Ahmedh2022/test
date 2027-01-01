from rembg import new_session,remove
from PIL import Image,ImageFilter,ImageEnhance
import numpy as np,glob,os
s=new_session('isnet-general-use')
for p in sorted(glob.glob('src/*.png')):
    im=Image.open(p).convert('RGB')
    m=np.array(remove(im,session=s,only_mask=True),np.float32)
    a=Image.fromarray(np.clip((m-40)*1.35,0,255).astype(np.uint8)).resize((1152,840),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.3))
    c=im.resize((1152,840),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2))
    c=ImageEnhance.Color(ImageEnhance.Contrast(ImageEnhance.Brightness(c).enhance(1.3)).enhance(1.08)).enhance(1.05).convert('RGBA')
    c.putalpha(a); c.save('cut/'+os.path.basename(p),compress_level=1)
