import os,sys,time,glob,gc,warnings;warnings.filterwarnings('ignore')
import torch,librosa,numpy as np,soundfile as sf
torch.set_num_threads(os.cpu_count())
T=["Capaz hay plata tuya que se va todos los meses. Vamos a buscarla.","Agarrá el resumen de tu tarjeta y buscá esta palabra: seguro. ¿Vos lo pediste?","El que tiene que demostrar que lo aceptaste es el banco. No vos."]
def ref(v):
    p=[]
    for f in sorted(glob.glob(f'refs/{v}-?.wav')):
        a,_=librosa.load(f,sr=24000);a,_=librosa.effects.trim(a,top_db=35);p+=[a/np.abs(a).max()*.7,np.zeros(6000,dtype=np.float32)]
    a=np.concatenate(p);sf.write(f'refs/{v}.wav',a,24000);return f'refs/{v}.wav',len(a)/24000
t=time.time()
import chatterbox.mtl_tts as C
M=C.ChatterboxMultilingualTTS
# s3gen_v3 no trae dos tablas que el programa ya calcula solo al arrancar: se aceptan esas dos y ninguna otra
class S(C.S3Gen):
    def load_state_dict(self,d,**k):
        r=super().load_state_dict(d,strict=False)
        assert set(r.missing_keys)<={'tokenizer._mel_filters','tokenizer.window'} and not r.unexpected_keys,r
C.S3Gen=S
m=M.from_local('m','cpu');gc.collect();print('carga',round(time.time()-t),flush=True)
os.makedirs('out',exist_ok=True)
for v in sys.argv[1:]:
    f,d=ref(v);t=time.time();torch.manual_seed(7);out=[]
    m.prepare_conditionals(f,exaggeration=.6)
    for x in T:
        with torch.inference_mode(): w=m.generate(x,language_id='es',exaggeration=.6,cfg_weight=.4,temperature=.7).squeeze().numpy()
        out+=[w,np.zeros(int(24000*.3),dtype=np.float32)]
    a=np.concatenate(out);sf.write(f'out/{v}.wav',a/np.abs(a).max()*.9,24000,subtype='PCM_16')
    print(v,'ref %.1f s, audio %.1f s, tardó %d s'%(d,len(a)/24000,time.time()-t),flush=True)
