"""Banda de sonido sobria, hecha de cero (sin derechos de terceros). python sonido.py sonidos.json voz.wav salida.wav
sonidos.json: {"efectos": [[tipo, segundo, duracion, volumen], ...], "acordes": [[segundo, "nombre"], ...], "musica": 1}
Tipos: hoja, lapiz, fibron, golpe, vidrio, arranque, toque, hilo, metal, grave, aire"""
import json, subprocess, sys, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; g = json.load(open(sys.argv[1])); R = np.random.default_rng(7)
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[2], '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True).stdout, np.float32); N = len(v)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, min(b, 23000)], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def rui(n): return R.standard_normal(n)
def env(n, a, d): t = np.arange(n)/SR; return np.minimum(1, t/a)*np.exp(-np.maximum(0, t-a)/d)
def ondas(n, f): return np.interp(np.arange(n), np.linspace(0, n, max(4, int(n/SR*f))), R.uniform(.25, 1, max(4, int(n/SR*f))))
def ef(k, d):
    n = int(d*SR); t = np.arange(n)/SR; h = np.sin(np.pi*np.clip(t/d, 0, 1))
    if k == 'hoja': return bp(rui(n), 900, 9000)*h**.7*ondas(n, 38)*.30+lp(rui(n), 300)*h*.25
    if k == 'lapiz': return bp(rui(n), 1800, 6500)*ondas(n, 17)**1.6*np.minimum(1, t/.01)*np.minimum(1, (d-t)/.02)*.26+bp(rui(n), 180, 420)*ondas(n, 17)*.12
    if k == 'fibron': return bp(rui(n), 700, 3200)*h**.4*ondas(n, 12)*.24
    if k == 'golpe': return (lp(rui(n), 260)*env(n, .002, .05)*2.2+np.sin(2*np.pi*82*t)*env(n, .002, .07)*.6+bp(rui(n), 1500, 5000)*env(n, .001, .012)*.4)
    if k == 'vidrio': return sum(np.sin(2*np.pi*f*t)*env(n, .004, q)*a for f, q, a in ((2140, .5, .10), (3380, .34, .06), (5210, .2, .03)))+lp(rui(n), 500)*env(n, .003, .03)*.6
    if k == 'arranque': r = np.clip(t/d, 0, 1); return bp(rui(n), 1100, 10000)*ondas(n, 95)**2*r**1.2*np.minimum(1, (d-t)/.04)*.75+bp(rui(n), 300, 900)*h*.12
    if k == 'toque': return bp(rui(n), 1200, 3800)*env(n, .001, .007)*.8+np.sin(2*np.pi*190*t)*env(n, .001, .02)*.35
    if k == 'hilo': return bp(rui(n), 500, 2400)*h**.6*ondas(n, 30)*.2
    if k == 'metal': return sum(np.sin(2*np.pi*f*t+f)*env(n, .001, q)*a for f, q, a in ((2890, .16, .13), (4470, .12, .1), (6920, .08, .07), (1730, .1, .06)))+lp(rui(n), 400)*env(n, .002, .03)*.8
    if k == 'grave': return np.sin(2*np.pi*(38*t+26*(1-np.exp(-t*7))/7))*env(n, .006, d*.3)*.9+lp(rui(n), 140)*env(n, .004, .12)*1.2
    if k == 'aire': return bp(rui(n), 250, 1500, 1)*h**2*.16
    raise SystemExit('No existe el efecto '+k)
fx = np.zeros((N, 2)); mu = np.zeros((N, 2))
def suma(b, x, s, p=0): i = int(s*SR); x = x[:max(0, N-i)]; a = (p+1)*np.pi/4; b[i:i+len(x), 0] += x*np.cos(a)*1.3; b[i:i+len(x), 1] += x*np.sin(a)*1.3
for i, (k, s, d, vol) in enumerate(g['efectos']): suma(fx, ef(k, d)*vol, s, [-.25, .2, .05][i % 3])
AC = {'Re-': (146.83, 220, 293.66, 349.23), 'Sib': (116.54, 174.61, 293.66, 349.23), 'Fa': (174.61, 220, 261.63, 349.23), 'Do': (130.81, 196, 261.63, 329.63), 'Sol-': (98, 196, 233.08, 293.66), 'La': (110, 220, 277.18, 329.63)}
def piano(f, d=3.2, v=1):
    n = int(d*SR); t = np.arange(n)/SR; return lp(sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(.9+.55*k))/k**1.9 for k in range(1, 8))*np.minimum(1, t/.006)+bp(rui(n), 200, 900)*env(n, .002, .02)*.12, 2400)*v
ac = g['acordes']; t = np.arange(N)/SR
for i, (s, nm) in enumerate(ac):
    f = ac[i+1][0] if i+1 < len(ac) else N/SR; n = int((f-s+1.2)*SR); q = np.arange(n)/SR; e = np.minimum(1, q/1.1)*np.clip((n/SR-q)/1.2, 0, 1)
    for j, h in enumerate(AC[nm]):
        for dt, p in ((.9985, -.7), (1.0015, .7)): suma(mu, lp(sum(np.sin(2*np.pi*h*dt*k*q+k)/k**1.5 for k in range(1, 6)), 620)*e*.028, s, p)
    suma(mu, np.sin(2*np.pi*AC[nm][0]/2*q)*e*.055, s)
    b = s; o = 0
    while b < f-.2: suma(mu, piano(AC[nm][[0, 2, 1, 3][o % 4]]*(2 if o % 4 == 3 else 1), v=.075 if o % 4 else .11), b, [-.3, .3, .1, .4][o % 4]); b += .75; o += 1
n = int(1.7*SR); ir = rui((n)).reshape(-1)*np.exp(-np.arange(n)/SR*3.6); ir = lp(ir, 3800); ir /= np.sqrt((ir**2).sum())
for b, w in ((mu, .5), (fx, .16)):
    for c in (0, 1): b[:, c] += fftconvolve(b[:, c], np.roll(ir, c*331))[:N]*w
sa = np.stack([fftconvolve(lp(v, 2600), np.roll(ir, c*331))[:N] for c in (0, 1)], 1)*g.get('sala', 0)   # eco oscuro y corto detrás de la voz
am = np.stack([lp(R.standard_normal(N), 420), lp(R.standard_normal(N), 420)], 1)*.011
e = np.sqrt(np.maximum(0, lp(v**2, 6, 1))); duck = 1-.45*np.clip(e/.08, 0, 1); fin = np.clip((N/SR-t)/1.3, 0, 1); ini = np.minimum(1, t/.05)
mix = v[:, None]*1.0+sa+fx*.85*(1-.25*np.clip(e/.08, 0, 1))[:, None]+(mu*g.get('musica', 1)*.9*duck[:, None]+am)*(fin*ini)[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'acompressor=threshold=-20dB:ratio=2.2:attack=12:release=160:makeup=2,loudnorm=I=-14.5:TP=-1.6:LRA=9,aresample=48000', sys.argv[3]], input=mix.astype(np.float32).tobytes(), check=True)
