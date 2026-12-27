import subprocess,sys,numpy as np
w,h=180,320
r=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vf',f'scale={w}:{h}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(r,np.uint8).reshape(-1,h,w).astype(float)
d=np.abs(np.diff(f,axis=0)).mean((1,2))
print('cuadros',len(f),'mediana',d.median() if hasattr(d,'median') else np.median(d).round(2))
print('casi quietos (<0.15):',[round((i+1)/30,2) for i in np.where(d<.15)[0]])
loc=np.array([np.median(np.r_[d[max(0,i-3):i],d[i+1:i+4]]) for i in range(len(d))])
print('saltos de un cuadro (t, cambio, vecinos):')
for i in np.where((d>2.5*loc)&(d>3))[0]: print(round((i+1)/30,2),round(d[i],1),round(loc[i],1))
print('frenadas de un cuadro:')
for i in np.where((d<.35*loc)&(loc>2))[0]: print(round((i+1)/30,2),round(d[i],1),round(loc[i],1))
