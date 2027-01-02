"""Arma la locución con pedazos de una o varias tomas. Uso: python voz.py guion.json salida.wav
guion.json: {"tomas": {"A": {"archivo", "palabras": "Palabra|segundo ..."}}, "velocidad": 1.05, "antes": .3, "cola": 1.2,
 "tramos": [["A", desde, hasta, silencio_despues, "id"], ...]}
Corta en el punto más callado, empareja el volumen y deja salida.json con cada palabra en su segundo final."""
import json, subprocess, sys, os, numpy as np
SR = 48000; g = json.load(open(sys.argv[1])); V = g.get('velocidad', 1); base = os.path.dirname(os.path.abspath(sys.argv[1]))
def leer(f):
    f = f if os.path.isabs(f) else os.path.join(base, f)
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', 'highpass=f=75', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True).stdout, np.float32).copy()
T = {}
for k, t in g['tomas'].items():
    a = leer(t['archivo']); v = np.abs(a) > .012; a *= .13/np.sqrt((a[v]**2).mean()); T[k] = (a, [(p.rsplit('|', 1)[0], float(p.rsplit('|', 1)[1])) for p in t['palabras'].split()])
def callado(a, t, r=.07):
    c = np.arange(max(0, t-r), t+r, .004); e = [np.sqrt((a[max(0, int((x-.012)*SR)):int((x+.012)*SR)]**2).mean()+1e-12)+abs(x-t)*.02 for x in c]; return float(c[int(np.argmin(e))])
sal = [np.zeros(int(g.get('antes', .3)*V*SR), np.float32)]; pal = []; tr = []; o = len(sal[0])/SR
for k, d, h, s, i in g['tramos']:
    a, w = T[k]; d2 = callado(a, d) if d > .05 else d; h2 = callado(a, min(h, len(a)/SR-.02)); x = a[int(d2*SR):int(h2*SR)].copy(); n = 480
    x *= (.13/np.sqrt((x[np.abs(x) > .012]**2).mean()))**.7; x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    pal += [[p, round((o+t-d2)/V, 3), i] for p, t in w if d-.05 <= t < h-.03]; tr.append([i, round(o/V, 3), round((o+len(x)/SR)/V, 3)]); sal += [x, np.zeros(int(s*V*SR), np.float32)]; o += len(x)/SR+int(s*V*SR)/SR
# "tono": semitonos. Negativo = voz más grave y cercana, misma duración (los planos no se mueven). Entre -1.5 y -2.5 sigue natural
to = g.get('tono', 0); GR = f',rubberband=pitch={2**(to/12):.5f}:pitchq=quality,equalizer=f=130:t=q:w=.9:g=2.5,equalizer=f=3200:t=q:w=1:g=-1.5' if to else ''
sal.append(np.zeros(int(g.get('cola', 1.2)*V*SR), np.float32)); y = np.concatenate(sal)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={V}'+GR, sys.argv[2]], input=y.tobytes(), check=True)
json.dump({'duracion': round(len(y)/SR/V, 3), 'palabras': pal, 'tramos': tr}, open(sys.argv[2].rsplit('.', 1)[0]+'.json', 'w'), ensure_ascii=False, indent=0)
print(round(len(y)/SR/V, 2)); [print(*t, ' '.join(p[0]+f'@{p[1]:.2f}' for p in pal if p[2] == t[0])) for t in tr]
