# Giảm dung lượng tranh minh hoạ và ảnh nền (256 màu, hầu như không thấy khác)
import sys,glob,os
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
def f(p):
    a=Image.open(p)
    if a.mode=='RGBA' and a.getextrema()[3][0]<255: return
    a.convert('RGB').quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG).save(p,optimize=True)
if __name__=='__main__':
    o=sys.argv[1]
    with ProcessPoolExecutor() as e: list(e.map(f,glob.glob(o+'/img/pictures/Tranh_*.png')))
