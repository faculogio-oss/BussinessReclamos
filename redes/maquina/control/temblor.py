import subprocess,sys,numpy as np
w,h=540,960
r=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vf',f'scale={w}:{h}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(r,np.uint8).reshape(-1,h,w)[:,60:260,:].astype(np.float32)
W=np.outer(np.hanning(200),np.hanning(w))
def F(a): return np.fft.fft2((a-a.mean())*W)
def pc(A,B):
    c=A*np.conj(B);c/=abs(c)+1e-6;c=np.fft.ifft2(c).real;y,x=np.unravel_index(c.argmax(),c.shape)
    def sub(m,p,n): 
        a,b,q=m(p-1),m(p),m((p+1)%n);k=a-2*b+q;return p+(0.5*(a-q)/k if k else 0)
    yy=sub(lambda i:c[i,x],y,c.shape[0]);xx=sub(lambda i:c[y,i],x,c.shape[1])
    return (yy-c.shape[0] if yy>c.shape[0]/2 else yy),(xx-c.shape[1] if xx>c.shape[1]/2 else xx)
P=F(f[0]);v=[]
for i in range(1,len(f)):
    Q=F(f[i]);v.append(pc(Q,P));P=Q
v=np.array(v)*2
a=np.abs(np.diff(v,axis=0)).max(1); lento=np.abs(v[1:]).max(1)<25
rev=(np.sign(v[1:])*np.sign(v[:-1])<0)&(np.abs(np.diff(v,axis=0))>2)
print('segundo: inversiones bruscas de dirección (px finales)')
for s in range(int(len(f)/30)+1):
    k=slice(s*30,s*30+30);n=(rev[k].any(1)&lento[k]).sum()
    if n>2: print(s,n,'cambio medio',np.median(a[k]).round(1))
