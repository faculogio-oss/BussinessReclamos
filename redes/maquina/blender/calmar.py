# Calma el hormigueo del pelo: promedia cada cuadro con sus vecinos siguiendo el movimiento.
# python calmar.py carpeta-luz carpeta-salida [turno/turnos] [desde] [hasta]     (necesita torch, numpy y pillow)
import sys,os,glob,numpy as np,torch,torch.nn.functional as F
from PIL import Image
ENT,SAL=sys.argv[1:3]; TU,TN=map(int,(sys.argv[3] if len(sys.argv)>3 else '0/1').split('/')); D=int(sys.argv[4]) if len(sys.argv)>4 else 0; H=int(sys.argv[5]) if len(sys.argv)>5 else 10**9
torch.set_num_threads(int(os.environ.get('HILOS','2'))); torch.set_grad_enabled(False); os.makedirs(SAL,exist_ok=True)
mem={}
def leer(n):
    if n not in mem:
        if len(mem)>14: mem.pop(next(iter(mem)))
        mem[n]=torch.from_numpy(np.asarray(Image.open(f'{ENT}/{n}').convert('RGB')).astype(np.float32)).permute(2,0,1)[None]/255 if os.path.exists(f'{ENT}/{n}') else None
    return mem[n]
caja=lambda x,r:F.avg_pool2d(F.pad(x,(r,)*4,mode='replicate'),2*r+1,1)
def llevar(x,f):
    h,w=x.shape[-2:]; y,q=torch.meshgrid(torch.arange(h,dtype=torch.float32),torch.arange(w,dtype=torch.float32),indexing='ij')
    return F.grid_sample(x,torch.stack([(q+f[0,0])/(w-1)*2-1,(y+f[0,1])/(h-1)*2-1],-1)[None],mode='bicubic',padding_mode='border',align_corners=True)
def flujo(a,b):
    # de lo grueso a lo fino: en cada nivel prueba corrimientos chicos y se queda con el que mejor calza
    f=None
    for esc,pasos,r in((8,[-3,-2,-1,0,1,2,3],2),(4,[-1,0,1],3),(2,[-1,0,1],4),(2,[-.5,0,.5],5),(1,[-.4,0,.4],7)):
        A=F.avg_pool2d(a,esc) if esc>1 else a; B=F.avg_pool2d(b,esc) if esc>1 else b; h,w=A.shape[-2:]
        f=torch.zeros(1,2,h,w) if f is None else F.interpolate(f,(h,w),mode='bilinear',align_corners=False)*(w/f.shape[-1])
        C=[];O=[]
        for dy in pasos:
            for dx in pasos:
                o=torch.tensor([dx,dy],dtype=torch.float32).view(1,2,1,1); O.append(o); C.append(caja((llevar(B,f+o)-A).abs().mean(1,True),r)+.0006*(abs(dx)+abs(dy)))
        k=torch.cat(C,1).argmin(1,True); f=caja(f+torch.cat(O,0)[:,:,0,0][k[0,0]].permute(2,0,1)[None],1)
    return f
nombres=sorted(n for n in os.listdir(ENT) if n.endswith('.jpg') and n[0]!='.' and D<=int(n[:5])<H)
for n in nombres[len(nombres)*TU//TN:len(nombres)*(TU+1)//TN]:
    if os.path.exists(f'{SAL}/{n}'): continue
    i,k=int(n[:5]),n[5:]; a=leer(n); s=a.clone(); p=torch.ones(1,1,*a.shape[-2:])
    for d in(-1,1,-2,2):
        b=leer(f'{i+d:05d}{k}')
        if b is None or (abs(d)==2 and leer(f'{i+d//2:05d}{k}') is None): continue
        m=llevar(b,flujo(a,b)); g=(m-a).abs().mean(1,True)
        # donde no calza (cosas que aparecen, estelas) no se mezcla
        e=caja((caja(m,2)-caja(a,2)).abs().mean(1,True),3); w=torch.exp(-(e/.022)**2)*torch.exp(-(g/.22)**2); s+=m*w; p+=w
    im=(s/p).clamp(0,1)[0].permute(1,2,0).numpy(); Image.fromarray((im*255+.5).astype(np.uint8)).save(f'{SAL}/.{TU}.jpg',quality=95,subsampling=0); os.replace(f'{SAL}/.{TU}.jpg',f'{SAL}/{n}')
