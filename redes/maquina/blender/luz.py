# Ilumina con Blender (Cycles) los cuadros que dejó 3d/pasar.js.
# blender -b --python-exit-code 1 -P luz.py -- carpeta salida lista|todos turno/turnos [ancho] [muestras]
import bpy, json, sys, os, math, time
import numpy as np
from mathutils import Matrix, Vector
A=sys.argv[sys.argv.index('--')+1:]
BASE,SAL,LISTA=A[:3]; TU,TN=map(int,A[3].split('/')); W=int(A[4]) if len(A)>4 else 1080; MU=int(A[5]) if len(A)>5 else 24
H=W*16//9; os.makedirs(SAL,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; R=S.render; C=S.cycles; R.engine='CYCLES'; C.device='CPU'
R.threads_mode='FIXED'; R.threads=max(1,os.cpu_count()//TN) if TN>1 else os.cpu_count()
C.samples=MU; C.use_adaptive_sampling=True; C.adaptive_threshold=.04; C.adaptive_min_samples=8
C.use_denoising=True; C.denoiser='OPENIMAGEDENOISE'; C.denoising_input_passes='RGB_ALBEDO_NORMAL'; C.denoising_prefilter='FAST'
# un rebote real y el resto aproximado: se ve igual y tarda la mitad
C.max_bounces=2; C.diffuse_bounces=1; C.glossy_bounces=2; C.use_light_tree=False; C.use_fast_gi=True; C.fast_gi_method='REPLACE'; C.ao_bounces_render=1; C.denoising_quality='FAST'; C.transparent_max_bounces=10
C.caustics_reflective=C.caustics_refractive=False; C.sample_clamp_indirect=4; C.blur_glossy=1; C.seed=7
S.cycles_curves.shape='RIBBONS'; R.use_persistent_data=os.environ.get('PERSISTE','0')=='1'
S.view_settings.view_transform='Khronos PBR Neutral'; S.view_settings.exposure=float(os.environ.get('EXPO','.3'))
R.image_settings.file_format='JPEG'; R.image_settings.quality=95
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera=cam; cam.data.sensor_fit='VERTICAL'; cam.data.clip_end=500
mat4=lambda a:Matrix([[a[c*4+r] for c in range(4)] for r in range(4)])

# ---- Mallas y pelo ----
crudo={}
def leer(g):
    if g in crudo: return crudo[g]
    b=open(f'{BASE}/{g}.bin','rb').read(); n,t,u,_=np.frombuffer(b,np.uint32,4); o=16
    P=np.frombuffer(b,np.float32,n*3,o).reshape(-1,3); o+=n*12; N=np.frombuffer(b,np.float32,n*3,o).reshape(-1,3); o+=n*12
    U=None
    if u: U=np.frombuffer(b,np.float32,n*2,o).reshape(-1,2); o+=n*8
    I=np.frombuffer(b,np.uint32,t*3,o).reshape(-1,3); o+=t*12; G=np.frombuffer(b,np.uint32,t,o)
    if len(crudo)>1500: crudo.clear()
    crudo[g]=(P,N,U,I,G); return crudo[g]
mallas={}
def malla(g):
    if g in mallas: mallas[g][1]=turno; return mallas[g][0]
    P,N,U,I,G=leer(g); m=bpy.data.meshes.new(g); m.vertices.add(len(P)); m.vertices.foreach_set('co',P.ravel())
    m.loops.add(I.size); m.loops.foreach_set('vertex_index',I.ravel().astype(np.int32)); m.polygons.add(len(I))
    m.polygons.foreach_set('loop_start',np.arange(0,I.size,3,dtype=np.int32)); m.polygons.foreach_set('material_index',G.astype(np.int32)); m.polygons.foreach_set('use_smooth',np.ones(len(I),bool))
    if U is not None: l=m.uv_layers.new(name='uv'); l.uv.foreach_set('vector',U[I.ravel()].ravel())
    m.update(); m.normals_split_custom_set_from_vertices(N.tolist()) if len(P)<60000 else None
    mallas[g]=[m,turno]; return m
def azar(n,s): return np.random.default_rng(s).random(n)
NP=5
def rampa(d,a,b,m=.02): u=np.clip((d-a)/(b-a),0,1); return m+(1-m)*u*u*(3-2*u)
def pelos(ob,g,pelo,esc,din,semilla):
    P,N,U,I,_=leer(g); a,b,c=P[I[:,0]],P[I[:,1]],P[I[:,2]]; ar=np.linalg.norm(np.cross(b-a,c-a),axis=1)*.5
    n=int(min(26000,max(500,(ar.sum()*esc*esc if not din else 1.1)*DENS/(max(pelo['largo'],.03)/.045))))
    q=azar((n,8),semilla); panza=pelo['color']=='#e3203c'
    if din: k=(q[:,0]*len(I)).astype(int)
    else:
        cu=np.cumsum(ar); k=np.minimum(np.searchsorted(cu,q[:,0]*cu[-1]),len(I)-1)
    r=np.sqrt(q[:,1]); w=np.stack([1-r,r*(1-q[:,2]),r*q[:,2]],1)[:,:,None]; T=I[k]
    p=(P[T]*w).sum(1); nn=(N[T]*w).sum(1); nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9
    if panza:
        # sin pelo donde van la boca y el 30 %
        L0=np.where(p[:,2]>.1,rampa(np.hypot(p[:,0]/.5,(p[:,1]+.3)/.42),.85,1.35),1)[:,None]
    elif not din and pelo['color']=='#6a5be2' and P[:,1].max()>1.9: # medalla y cinturón
        L0=np.where(nn[:,2]>.1,np.minimum(rampa(np.hypot(p[:,0],p[:,1]-1.46),.27,.42),rampa(np.abs(p[:,1]-1.01),.09,.16)),1)[:,None]
    elif not din and P[:,1].max()>.85 and P[:,0].max()>.9 and pelo['largo']==.05: # cejas y ojos del monedero
        L0=np.where(p[:,2]>.05,np.minimum(rampa(np.hypot(p[:,0]/.74,(p[:,1]-.34)/.52),.55,1.25,.25),rampa(np.hypot(p[:,0]/.42,(p[:,1]+.27)/.36),.8,1.35)),1)[:,None]
    else: L0=1
    # mechones: la inclinación cambia despacio sobre la superficie
    f=5.5; o=np.stack([np.sin(p[:,1]*f+p[:,2]*f*.7+semilla),np.sin(p[:,0]*f*1.1+1.3+semilla)-.55,np.sin(p[:,0]*f*.8+p[:,1]*f+2.1)],1)*.42+(q[:,3:6]-.5)*.95
    L=pelo['largo']*1.25*(.6+.7*q[:,6:7])*L0; pts=np.empty((n,NP,3),np.float32)
    for j in range(NP):
        v=j/(NP-1); pts[:,j]=p-nn*.004+nn*L*(v-.18*v*v)+o*L*v*v*.62
    cd=ob.data if ob else None
    if cd is None or len(cd.curves)!=n:
        cd=bpy.data.hair_curves.new('pelo'); cd.add_curves([NP]*n)
        rr=np.tile(np.array([1,.95,.8,.55,.15],np.float32)*GROSOR,n); cd.attributes.new('radius','FLOAT','POINT').data.foreach_set('value',rr/max(esc,.05)*min(1.6,max(.8,pelo['largo']*esc/.05)))
    cd.position_data.foreach_set('vector',pts.ravel()); cd.update_tag(); return cd
DENS=float(os.environ.get('DENS','9000')); GROSOR=float(os.environ.get('GROSOR','.0052'))

# ---- Materiales ----
img={}
def imagen(n,dato=False):
    k=(n,dato)
    if k not in img:
        i=bpy.data.images.load(f'{BASE}/{n}'); i.colorspace_settings.name='Non-Color' if dato else 'sRGB'; img[k]=[i,turno]
    img[k][1]=turno; return img[k][0]
mats={}
def nodo(t,tipo,**k):
    n=t.nodes.new(tipo)
    for a,v in k.items():
        if a.startswith('_'): n.inputs[a[1:].replace('_',' ')].default_value=v
        else: setattr(n,a,v)
    return n
def uvrep(t,rep):
    u=nodo(t,'ShaderNodeUVMap'); m=nodo(t,'ShaderNodeMapping'); m.inputs['Scale'].default_value=(rep[0],rep[1],1); t.links.new(u.outputs[0],m.inputs[0]); return m.outputs[0]
def material(o,extra=''):
    k=json.dumps(o,sort_keys=True)+extra
    if k in mats: mats[k][1]=turno; [imagen(o[q],q=='b') for q in('t','b') if q in o]; return mats[k][0]
    M=bpy.data.materials.new('m'); M.use_nodes=True; t=M.node_tree; t.nodes.clear(); sal=nodo(t,'ShaderNodeOutputMaterial'); L=t.links.new
    c=o['c']; mats[k]=[M,turno]
    if o['tipo']=='MeshBasicMaterial':
        e=nodo(t,'ShaderNodeEmission',_Color=(*c,1),_Strength=1.0)
        if 't' in o: x=nodo(t,'ShaderNodeTexImage'); x.image=imagen(o['t']); L(uvrep(t,o['rep']),x.inputs[0]); L(x.outputs[0],e.inputs[0])
        if o['op']<1:
            tr=nodo(t,'ShaderNodeBsdfTransparent'); mx=nodo(t,'ShaderNodeMixShader',_Fac=o['op']); L(tr.outputs[0],mx.inputs[1]); L(e.outputs[0],mx.inputs[2]); L(mx.outputs[0],sal.inputs[0])
        else: L(e.outputs[0],sal.inputs[0])
        return M
    b=nodo(t,'ShaderNodeBsdfPrincipled'); I=b.inputs; r,me=o['r'],o['m']; oro=me>.2 and c[0]>.6 and c[2]<.25 and 't' not in o
    if oro: c=[.95,.60,.13] if c[1]>.45 else [.72,.34,.05]; r=.2; me=1
    elif me>=.4: me=.92; r=max(.2,r)
    elif 't' in o and me>.2: me=.85; r=.26; c=[1,.92,.8]
    I['Base Color'].default_value=(*c,1); I['Roughness'].default_value=r; I['Metallic'].default_value=me
    if o['sh']: I['Sheen Weight'].default_value=.35; I['Sheen Roughness'].default_value=.4; I['Sheen Tint'].default_value=(*[min(1,x*.5+.5) for x in c],1); I['Specular IOR Level'].default_value=.2
    elif me<.2 and r<.62: I['Coat Weight'].default_value=1 if r<.1 or o['cc'] else .35; I['Coat Roughness'].default_value=.03 if r<.12 or o['cc'] else .16
    co=None
    if 't' in o:
        x=nodo(t,'ShaderNodeTexImage'); x.image=imagen(o['t']); L(uvrep(t,o['rep']),x.inputs[0]); mu=nodo(t,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY'); mu.inputs[0].default_value=1; L(x.outputs[0],mu.inputs[6]); mu.inputs[7].default_value=(*c,1); co=mu.outputs[2]; L(co,I['Base Color'])
        if o['tr']:
            ma=nodo(t,'ShaderNodeMath',operation='MULTIPLY'); ma.inputs[1].default_value=o['op']; L(x.outputs[1],ma.inputs[0]); L(ma.outputs[0],I['Alpha'])
    elif o['op']<1: I['Alpha'].default_value=o['op']*.75; I['Roughness'].default_value=.05; I['Coat Weight'].default_value=1
    if 'e' in o and not oro:
        I['Emission Strength'].default_value=o['ei']*(.75 if co else .55)
        if co: L(co,I['Emission Color'])
        else: I['Emission Color'].default_value=(*o['e'],1)
    if 'b' in o and not oro and r>.12:
        x=nodo(t,'ShaderNodeTexImage'); x.image=imagen(o['b'],True); L(uvrep(t,o['brep']),x.inputs[0]); bu=nodo(t,'ShaderNodeBump',_Strength=min(.5,.07*o['bs']),_Distance=.02); L(x.outputs[0],bu.inputs['Height']); L(bu.outputs[0],I['Normal'])
    if extra.startswith('piso'):
        # el piso se funde con el fondo, como un ciclorama de estudio
        cr,ne,fa=json.loads(extra[4:]); d=nodo(t,'ShaderNodeCameraData'); mr=nodo(t,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); mr.inputs[1].default_value=ne*.75; mr.inputs[2].default_value=fa*.8; L(d.outputs['View Distance'],mr.inputs[0]); e=nodo(t,'ShaderNodeEmission',_Color=(*cr,1)); lp=nodo(t,'ShaderNodeLightPath'); mm=nodo(t,'ShaderNodeMath',operation='MULTIPLY'); L(mr.outputs[0],mm.inputs[0]); L(lp.outputs[0],mm.inputs[1]); mx=nodo(t,'ShaderNodeMixShader'); L(mm.outputs[0],mx.inputs[0]); L(b.outputs[0],mx.inputs[1]); L(e.outputs[0],mx.inputs[2]); L(mx.outputs[0],sal.inputs[0])
    else: L(b.outputs[0],sal.inputs[0])
    return M
def matpelo(col):
    k='pelo'+col
    if k in mats: mats[k][1]=turno; return mats[k][0]
    M=bpy.data.materials.new(k); M.use_nodes=True; t=M.node_tree; b=t.nodes['Principled BSDF']; c=[((int(col[i:i+2],16)/255)+.055)/1.055 for i in(1,3,5)]; c=[x**2.4 for x in c]
    h=nodo(t,'ShaderNodeHairInfo'); rp=nodo(t,'ShaderNodeMapRange'); rp.inputs[3].default_value=.75; rp.inputs[4].default_value=1.3; mu=nodo(t,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY'); mu.inputs[0].default_value=1; mu.inputs[6].default_value=(*c,1); t.links.new(h.outputs['Random'],rp.inputs[0]); t.links.new(rp.outputs[0],mu.inputs[7]); t.links.new(mu.outputs[2],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=.55; b.inputs['Specular IOR Level'].default_value=.35; b.inputs['Sheen Weight'].default_value=.3
    if min(c)>.7: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=.38
    mats[k]=[M,turno]; return M
# Vidrio de la lupa: muestra lo que hay detrás, ampliado, con borde curvo y reflejo
def matlupa():
    M=bpy.data.materials.new('lupa'); M.use_nodes=True; t=M.node_tree; t.nodes.clear(); L=t.links.new; sal=nodo(t,'ShaderNodeOutputMaterial'); tc=nodo(t,'ShaderNodeTexCoord')
    M['n']=1; q=nodo(t,'ShaderNodeVectorMath',operation='SUBTRACT',name='c'); L(tc.outputs['Window'],q.inputs[0]); e=nodo(t,'ShaderNodeVectorMath',operation='MULTIPLY',name='r'); L(q.outputs[0],e.inputs[0]); ln=nodo(t,'ShaderNodeVectorMath',operation='LENGTH'); L(e.outputs[0],ln.inputs[0]); d2=nodo(t,'ShaderNodeMath',operation='POWER'); d2.inputs[1].default_value=2; L(ln.outputs['Value'],d2.inputs[0]); k=nodo(t,'ShaderNodeMath',operation='MULTIPLY_ADD'); k.inputs[1].default_value=.1; k.inputs[2].default_value=.4; L(d2.outputs[0],k.inputs[0])
    sc=nodo(t,'ShaderNodeVectorMath',operation='SCALE'); L(e.outputs[0],sc.inputs[0]); L(k.outputs[0],sc.inputs[3]); ad=nodo(t,'ShaderNodeVectorMath',operation='ADD'); ad.inputs[1].default_value=(.5,.5,0); L(sc.outputs[0],ad.inputs[0]); im=nodo(t,'ShaderNodeTexImage',name='im',extension='EXTEND'); L(ad.outputs[0],im.inputs[0])
    em=nodo(t,'ShaderNodeEmission'); vi=nodo(t,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); vi.inputs[1].default_value=.72; vi.inputs[2].default_value=1; vi.inputs[3].default_value=1; vi.inputs[4].default_value=.62; L(ln.outputs['Value'],vi.inputs[0]); L(im.outputs[0],em.inputs[0]); L(vi.outputs[0],em.inputs[1])
    gl=nodo(t,'ShaderNodeBsdfGlossy',_Roughness=.04); ad2=nodo(t,'ShaderNodeMixShader',_Fac=.07); L(em.outputs[0],ad2.inputs[1]); L(gl.outputs[0],ad2.inputs[2]); tr=nodo(t,'ShaderNodeBsdfTransparent'); mx=nodo(t,'ShaderNodeMixShader',name='v'); L(tr.outputs[0],mx.inputs[1]); L(ad2.outputs[0],mx.inputs[2]); L(mx.outputs[0],sal.inputs[0]); return M
LUPA=matlupa()

# ---- Luz ----
mundo=bpy.data.worlds.new('w'); S.world=mundo; mundo.use_nodes=True; wt=mundo.node_tree; wt.nodes.clear()
def armar_mundo():
    # Estudio de fotos: dos cajas de luz y tiras a los costados; la cámara ve solo el degradé del fondo
    h,w=128,256; v,u=np.mgrid[0:h,0:w]; el=(v+.5)/h*np.pi-np.pi/2; az=(u+.5)/w*2*np.pi-np.pi; a=np.ones((h,w,4),np.float32); a[...,:3]=(.22+.30*np.clip(np.sin(el)*.5+.5,0,1))[...,None]
    def caja(az0,el0,da,de,c,f):
        d=np.abs((az-az0+np.pi)%(2*np.pi)-np.pi); s=1/(1+np.exp((d-da)*22))*1/(1+np.exp((np.abs(el-el0)-de)*22)); a[...,:3]+=(s[...,None]*np.array(c)*f).astype(np.float32)
    # azimut 0 = hacia la cámara (+Z)
    caja(-.75,.75,.42,.32,(1,.93,.82),5.5); caja(1.35,.35,.13,.62,(.75,.84,1),5); caja(-1.75,.3,.12,.6,(1,.82,.9),3.2); caja(.55,1.15,.5,.18,(1,.98,.95),3)
    i=bpy.data.images.new('estudio',w,h,float_buffer=True); i.colorspace_settings.name='Linear Rec.709'; i.pixels.foreach_set(a.ravel()); L=wt.links.new
    tc=nodo(wt,'ShaderNodeTexCoord'); sp=nodo(wt,'ShaderNodeSeparateXYZ'); cb=nodo(wt,'ShaderNodeCombineXYZ'); L(tc.outputs['Generated'],sp.inputs[0])
    # equirectangular de Blender: centro = -Y, arriba = Z
    ng=nodo(wt,'ShaderNodeMath',operation='MULTIPLY'); ng.inputs[1].default_value=-1; L(sp.outputs[2],ng.inputs[0]); L(sp.outputs[0],cb.inputs[0]); L(ng.outputs[0],cb.inputs[1]); L(sp.outputs[1],cb.inputs[2])
    en=nodo(wt,'ShaderNodeTexEnvironment'); en.image=i; L(cb.outputs[0],en.inputs[0]); mu=nodo(wt,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY',name='tinte'); mu.inputs[0].default_value=1; L(en.outputs[0],mu.inputs[6]); b1=nodo(wt,'ShaderNodeBackground',name='amb'); L(mu.outputs[2],b1.inputs[0])
    s2=nodo(wt,'ShaderNodeSeparateXYZ'); L(tc.outputs['Window'],s2.inputs[0]); g=nodo(wt,'ShaderNodeMix',data_type='RGBA',name='grad'); L(s2.outputs[1],g.inputs[0]); b2=nodo(wt,'ShaderNodeBackground'); L(g.outputs[2],b2.inputs[0]); lp=nodo(wt,'ShaderNodeLightPath'); mx=nodo(wt,'ShaderNodeMixShader'); L(lp.outputs[0],mx.inputs[0]); L(b1.outputs[0],mx.inputs[1]); L(b2.outputs[0],mx.inputs[2]); o=nodo(wt,'ShaderNodeOutputWorld'); L(mx.outputs[0],o.inputs[0])
armar_mundo()
srgb=lambda c:[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
luces={}
def poner_luces(d):
    for o in luces.values(): o.hide_render=True
    ns=0
    for j,l in enumerate(d['luz']):
        t=l['tipo']
        if t=='HemisphereLight': continue
        ti={'DirectionalLight':'SUN','SpotLight':'SPOT','PointLight':'POINT'}[t]; k=(ti,j,l.get('gobo'))
        if k not in luces:
            la=bpy.data.lights.new('l',ti); luces[k]=bpy.data.objects.new('l',la); S.collection.objects.link(luces[k])
            if l.get('gobo'):
                la.use_nodes=True; q=la.node_tree; em=q.nodes['Emission']; ge=nodo(q,'ShaderNodeNewGeometry'); f=(Vector(l['q'])-Vector(l['p'])).normalized(); rx=f.cross(Vector((0,1,0))).normalized(); ry=rx.cross(f); ds=[]
                for v in(rx,ry,f): n=nodo(q,'ShaderNodeVectorMath',operation='DOT_PRODUCT'); n.inputs[1].default_value=v; q.links.new(ge.outputs['Incoming'],n.inputs[0]); ds.append(n.outputs['Value'])
                cb=nodo(q,'ShaderNodeCombineXYZ')
                for z in(0,1): a=nodo(q,'ShaderNodeMath',operation='DIVIDE'); q.links.new(ds[z],a.inputs[0]); q.links.new(ds[2],a.inputs[1]); m=nodo(q,'ShaderNodeMath',operation='MULTIPLY_ADD'); m.inputs[1].default_value=.5/math.tan(l['ang']); m.inputs[2].default_value=.5; q.links.new(a.outputs[0],m.inputs[0]); q.links.new(m.outputs[0],cb.inputs[z])
                x=nodo(q,'ShaderNodeTexImage',extension='CLIP'); x.image=imagen(l['gobo'],True); q.links.new(cb.outputs[0],x.inputs[0]); q.links.new(x.outputs[0],em.inputs['Strength'])
        o=luces[k]; la=o.data; o.hide_render=l['i']<=.01; la.color=l['c']; p=Vector(l['p']); o.location=p
        if l.get('q'): o.rotation_mode='QUATERNION'; o.rotation_quaternion=(Vector(l['q'])-p).to_track_quat('-Z','Y')
        if ti=='SUN':
            la.energy=l['i']*(1.35 if ns==0 else 1.7); la.angle=.16 if ns==0 else .25; ns+=1
        elif ti=='SPOT': la.energy=l['i']*math.pi*4*1.6; la.spot_size=min(3,l['ang']*2.6); la.spot_blend=.3; la.shadow_soft_size=.18
        else: la.energy=l['i']*math.pi*4*.9; la.shadow_soft_size=.5

# ---- Un cuadro ----
obs={}; turno=0
def camara(c): cam.data.angle=math.radians(c['fov']); cam.matrix_world=mat4(c['m'])
def cuadro(nom):
    global turno; turno+=1; d=json.load(open(f'{BASE}/cuadros/{nom}.json')); k=nom.split('-')[1]; vis={}
    n=wt.nodes; a,b=[srgb(x) for x in d['fondo']]; n['grad'].inputs[6].default_value=(*b,1); n['grad'].inputs[7].default_value=(*a,1)
    pr=[(x+y)/2 for x,y in zip(a,b)]; mx=max(pr); n['tinte'].inputs[7].default_value=(*[.78+.22*x/mx for x in pr],1); n['amb'].inputs[1].default_value=d['env']*1.5
    poner_luces(d); lupa=d['lupa'] if d['lupa'] and d['lupa']['v']>.01 else None
    for x in d['obj']:
        i=(k,x['id']); o=obs.get(i); m=malla(x['g'])
        if o is None: o=obs[i]=bpy.data.objects.new('o',m); S.collection.objects.link(o); o['pel']=''
        elif o.data!=m: o.data=m
        ex='piso'+json.dumps([[p for p in d['niebla'][0]],d['niebla'][1],d['niebla'][2]]) if x['piso'] else ''
        ms=[LUPA if q['tipo']=='lupa' else material(q,ex) for q in x['ms']]
        for z,q in enumerate(ms):
            if len(o.data.materials)<=z: o.data.materials.append(None)
            if z>=len(o.material_slots): continue
            sl=o.material_slots[z]
            if sl.link!='OBJECT': sl.link='OBJECT'
            if sl.material!=q: sl.material=q
        M=mat4(x['m']); o.matrix_world=M; vis[i]=x; x['o']=[o]
        if x['pelo']:
            j=(k,x['id'],'p'); h=obs.get(j); es=abs(M.determinant())**(1/3); s0=o.get('esc',0) or es
            if h is None or h['g']!=x['g']:
                if 'esc' not in o: o['esc']=round(max(es,.2),3)
                c=pelos(h,x['g'],x['pelo'],o['esc'],x['din'],x['id']+1)
                if h is None: h=obs[j]=bpy.data.objects.new('p',c); S.collection.objects.link(h); c.materials.append(matpelo(x['pelo']['color']))
                elif h.data!=c: v=h.data; h.data=c; c.materials.append(matpelo(x['pelo']['color'])); bpy.data.hair_curves.remove(v)
                h['g']=x['g']
            matpelo(x['pelo']['color']); h.matrix_world=M; x['o'].append(h)
    def mostrar(lente):
        for o in obs.values(): o.hide_render=True
        for x in d['obj']:
            q=not(x['l']==(2 if lente else 1) or (lente and x['he']) or (x['ms'][0]['tipo']=='lupa' and not lupa))
            for o in x['o']: o.hide_render=not q
    f=d['foco']; cam.data.dof.use_dof=f>0; cam.data.dof.focus_distance=f or 10; cam.data.dof.aperture_fstop=FST
    # apertura fija en unidades de escena: la lente se calcula por el ángulo
    cam.data.sensor_height=24; cam.data.lens_unit='FOV'
    if lupa:
        mostrar(True); camara(lupa['cam']); cam.data.dof.use_dof=False; R.resolution_x=R.resolution_y=int(W*.62); R.image_settings.file_format='OPEN_EXR'; R.filepath=f'{SAL}/.l{TU}.exr'; bpy.ops.render.render(write_still=True); R.image_settings.file_format='JPEG'; R.image_settings.quality=95
        N=LUPA.node_tree.nodes; im=N['im'].image
        if im: im.reload()
        else: N['im'].image=im=bpy.data.images.load(R.filepath)
        l=lupa['l']; r=l['r']*.985; N['c'].inputs[1].default_value=(l['x']/1080,1-l['y']/1920,0); N['r'].inputs[1].default_value=(1080/r,1920/r,0); N['v'].inputs[0].default_value=lupa['v']; cam.data.dof.use_dof=f>0
    mostrar(False); camara(d['cam']); movidos=estela(d,k)
    R.resolution_x,R.resolution_y=W,H; R.filepath=f'{SAL}/.t{TU}.jpg'; bpy.ops.render.render(write_still=True); os.replace(R.filepath,f'{SAL}/{nom}.jpg'); R.use_motion_blur=False; [o.animation_data_clear() for o in movidos]
    if turno%25==0: limpiar()
def estela(d,k):
    # Estela: lo que se mueve rápido se dibuja con el obturador abierto
    C0,C1=mat4(d['cam']['m']),mat4(d['cam1']['m']); I0,I1=C0.inverted(),C1.inverted(); f=960/math.tan(math.radians(d['cam']['fov']/2)); ml=[]
    def px(M0,M1): a,b=I0@M0.translation,I1@M1.translation; return math.hypot(a.x/-a.z-b.x/-b.z,a.y/-a.z-b.y/-b.z)*f if a.z<-.5 and b.z<-.5 else 0
    vis=[x for x in d['obj'] if not x['o'][0].hide_render]; mov=[]
    for x in vis:
        M0,M1=mat4(x['m']),mat4(x['m1']); q=px(M0,M1); x['px']=q; mov.append((q,x,M0,M1))
    if not mov or sorted(q for q,*_ in mov)[-max(3,len(mov)//60)]<5: return []
    R.use_motion_blur=True; R.motion_blur_shutter=1; C.motion_blur_position='START'; S.frame_set(1); sal=[cam]
    def clave(o,A,B):
        o.rotation_mode='QUATERNION'
        for fr,M in((1,A),(2,B)):
            o.matrix_world=M
            for c in('location','rotation_quaternion','scale'): o.keyframe_insert(c,frame=fr)
        for c in canales(o): 
            for kp in c.keyframe_points: kp.interpolation='LINEAR'
        o.matrix_world=A
    clave(cam,C0,C1)
    for q,x,A,B in mov:
        if max(abs(A[i][j]-B[i][j]) for i in range(3) for j in range(4))>.006:
            for o in x['o']: clave(o,A,B); sal.append(o)
    S.frame_set(1); return sal
def canales(o):
    a=o.animation_data.action; return a.fcurves
def limpiar():
    for D,B in((mats,bpy.data.materials),(mallas,bpy.data.meshes),(img,bpy.data.images)):
        for q in [q for q,v in D.items() if v[1]<turno-12 and v[0].users==0]: B.remove(D.pop(q)[0])
FST=float(os.environ.get('FSTOP','.19'))
cs=sorted(f[:-5] for f in os.listdir(f'{BASE}/cuadros') if f.endswith('.json'))
if LISTA!='todos': q=[f'{int(x):05d}' for x in LISTA.split(',')]; cs=[c for c in cs if c[:5] in q]
for i,c in enumerate(cs):
    if os.path.exists(f'{SAL}/{c}.jpg'): continue
    if i%TN!=TU: continue
    t=time.time(); cuadro(c); print('CUADRO',c,round(time.time()-t,1),flush=True)
