"""Une cuadros, color, subtítulos y sonido. python montaje.py cuadros/ subtitulos.json banda.wav salida.mp4 [--rapido]"""
import sys, os, json, glob, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D, SUB, AU, OUT = sys.argv[1:5]; RAP = '--rapido' in sys.argv; W, H = (540, 960) if RAP else (1080, 1920); k = W/1080
g = json.load(open(SUB)); Q = sorted(glob.glob(os.path.join(D, '*.jpg'))); DIR = '/usr/share/fonts/opentype/inter/'
F = ImageFont.truetype(DIR+'InterDisplay-SemiBold.otf', int(64*k)); F2 = ImageFont.truetype(DIR+'Inter-Medium.otf', int(29*k))
def texto(tx, f, y, a=1.):
    # placa oscura: el subtítulo se lee igual sobre papel blanco que sobre madera
    im = Image.new('L', (W, H)); d = ImageDraw.Draw(im); w = d.textlength(tx, font=f); assert w < W*.88, 'No entra: '+tx; d.text(((W-w)/2, y), tx, font=f, fill=255)
    b = Image.new('L', (W, H)); q = f.size*.4; ImageDraw.Draw(b).rounded_rectangle([(W-w)/2-q, y-f.size*.1, (W+w)/2+q, y+f.size*1.35], f.size*.25, fill=255)
    return np.asarray(im, np.float32)[..., None]/255*a, np.asarray(b, np.float32)[..., None]/255*a
Y = int(1335*k); L = g['lineas']; SU = []
for i, (t, x, *dy) in enumerate(L): SU.append((t, L[i+1][0] if i+1 < len(L) else 1e9, texto(x, F, Y+int((dy or [0])[0]*k))))   # tercer valor opcional: corre el subtítulo en píxeles
RO = [(a, b, texto(x, F2, int(1437*k), .85)) for a, b, x in g.get('rotulos', [])]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); vi = (1-.30*np.clip((((xx/W-.5)/.62)**2+((yy/H-.47)/.68)**2)-.35, 0, 1))[..., None]
R = np.random.default_rng(3); GR = [np.repeat(np.asarray(Image.fromarray(R.normal(128, 40, (H, W)).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7*k)), np.float32)[..., None]/255-.5, 1, 2) for _ in range(6)]
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '24', '-i', '-', '-i', AU, '-c:v', 'libx264', '-preset', 'veryfast' if RAP else 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
for q in Q:
    n = int(os.path.basename(q)[:-4]); t = n/24; im = Image.open(q).convert('RGB').resize((W, H), Image.LANCZOS)
    if not RAP: im = im.filter(ImageFilter.UnsharpMask(1.6, 55, 2))
    x = np.asarray(im, np.float32)/255; b = np.asarray(im.resize((W//8, H//8), Image.BILINEAR).filter(ImageFilter.GaussianBlur(9*k)).resize((W, H), Image.BICUBIC), np.float32)/255
    x = 1-(1-x)*(1-np.clip(b-.55, 0, 1)*.22); x = x*(1-.16)+.16*(x*x*(3-2*x)); lu = x.mean(2, keepdims=True)   # brillo de lente y contraste
    x = lu+(x-lu)*.90; x += np.array([-.010, .0, .014], np.float32)*(1-lu)**3; x *= vi; x += GR[n % 6]*.045
    for a, e, (m, o) in SU:
        if a <= t < e: f = min(1, (t-a)*24/3+.34); x = x*(1-o*f*.8); x = x*(1-m*f)+np.array([.98, .965, .93])*m*f
    for a, e, (m, o) in RO:
        if a <= t < e: x = x*(1-o*.7); x = x*(1-m)+.93*m
    p.stdin.write((np.clip(x, 0, 1)*255+.5).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); print(OUT, len(Q), 'cuadros')
