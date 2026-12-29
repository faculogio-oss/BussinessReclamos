# Tiempos estimados de una charla y audio de relleno, para armar escenas antes de tener la voz.
# Uso: python estimar.py caso-x ramon charla.json   (charla = [["S" o "R", "texto", silencio después], ...])
import json,re,subprocess,sys,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
n,seg,charla,extra=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])),json.loads(sys.argv[4]) if len(sys.argv)>4 else {}
v={k:{'t':.08,'pal':[]} for k in ('S','R')};tr=[]
vel={'S':.92,'R':1.04}
for k,txt,luego in charla:
  o=v[k];a=o['t']-.05
  for w in txt.split():
    o['pal'].append(f"{w}|{o['t']:.2f}");l=len(re.sub(r'\W','',w));o['t']+=(.07+.05*l)*vel[k]
    if re.search(r'[.!?…]$',w):o['t']+=.2
    elif w.endswith((',',':')):o['t']+=.12
  tr.append([k,round(a,2),round(o['t']-.1,2),luego]);o['t']+=.15
tr.append(['L',.03,2.56,0])
def mp3(k,f):
  d=v[k]['t']+.3;subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i',f"aevalsrc='.12*sin(2*PI*180*t)*(.5+.5*sin(2*PI*4.5*t))':d={d}:s=44100",f'{D}/voces/{f}'],check=True)
fs={'S':f'{n}-relleno-santo.mp3','R':f'{n}-relleno-{seg}.mp3'}
for k in fs:mp3(k,fs[k])
b=json.load(open(f'{D}/3d/caso-caja.json'));j={'provisorio':'Tiempos estimados: falta grabar la voz. Reemplazar archivos, palabras y tramos.','voces':{**{k:{'archivo':fs[k],'palabras':' '.join(v[k]['pal'])} for k in fs},'L':b['voces']['L']},'segunda':['R'],'antes':.32,'tramos':tr,**{k:b[k] for k in('musica','cola','musicaRepite','musicaVeces')}}
json.dump(j,open(f'{D}/3d/{n}.json','w'),ensure_ascii=False,indent=1)
o=.32
for k,a,c,l in tr:
  for w in (j['voces'][k]['palabras'].split() if k!='L' else []):
    x,t=w.split('|');t=float(t)
    if a-.06<=t<c-.02:print(f'{x}@{o+t-a:.2f}',end=' ')
  print(f'  [{k} hasta {o+c-a:.2f}]');o+=c-a+l
print('total',o+.9)
