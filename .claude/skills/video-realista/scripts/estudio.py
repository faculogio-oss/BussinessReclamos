"""Estudio fotorrealista para reels verticales (Blender + Cycles). 1 unidad = 1 cm.
Trae materiales, utilería, tinta que se escribe sola, luces y cámara. Cada video lo importa y arma sus planos."""
import bpy, bmesh, math, random
from mathutils import Vector, Matrix, noise
D = bpy.data

# ---------- básicos ----------
def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.unit_settings.scale_length = .01
    return s

def poner(o, col=None):
    (col or bpy.context.scene.collection).objects.link(o); return o

def malla(nombre, v, f, uv=None, mat=None, suave=True):
    m = D.meshes.new(nombre); m.from_pydata(v, [], f); m.update()
    if uv:
        l = m.uv_layers.new(name='UV')
        for p in m.polygons:
            for i in p.loop_indices: l.data[i].uv = uv[m.loops[i].vertex_index]
    if suave: m.polygons.foreach_set('use_smooth', [True]*len(m.polygons))
    o = poner(D.objects.new(nombre, m))
    if mat: m.materials.append(mat)
    return o

def torno(nombre, perfil, mat, n=96, cerrar=False):
    """Pieza torneada: perfil = [(radio, z), ...]"""
    v = []; f = []; k = len(perfil)
    for i in range(n):
        a = i/n*2*math.pi
        v += [(r*math.cos(a), r*math.sin(a), z) for r, z in perfil]
    for i in range(n):
        for j in range(k if cerrar else k-1):
            a, b = i*k+j, ((i+1) % n)*k+j; c, d = ((i+1) % n)*k+(j+1) % k, i*k+(j+1) % k
            f.append((a, b, c, d))
    o = malla(nombre, v, f, mat=mat); b = bmesh.new(); b.from_mesh(o.data)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=.0008); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free()   # normales hacia afuera: si no, el vidrio achica en vez de aumentar
    o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); return o

def bisel(o, w=.05, n=3):
    b = o.modifiers.new('b', 'BEVEL'); b.width = w; b.segments = n; b.limit_method = 'ANGLE'
    o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); return o

def caja(nombre, x, y, z, mat, r=.05):
    a, b, c = x/2, y/2, z/2
    v = [(i, j, k) for i in (-a, a) for j in (-b, b) for k in (-c, c)]
    o = malla(nombre, v, [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)], mat=mat)
    return bisel(o, r) if r else o

# ---------- materiales ----------
def nodo(nt, tipo, **k):
    n = nt.nodes.new(tipo)
    for a, b in k.items():
        if a.startswith('i_'): n.inputs[a[2:].replace('_', ' ')].default_value = b
        else: setattr(n, a, b)
    return n

def base(nombre, **k):
    m = D.materials.new(nombre); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    for a, b in k.items(): p.inputs[a].default_value = b
    return m, m.node_tree, p

def sin_gamma(h):
    """#RRGGBB a color lineal"""
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]
    return tuple(x/12.92 if x < .04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)

def rampa(nt, pts):
    r = nt.nodes.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(pts): e.new(.5)
    for x, (p, c) in zip(e, pts): x.position = p; x.color = c if len(c) == 4 else (*c, 1)
    return r

def madera(claro='#5A3218', oscuro='#1E0E07'):
    """Escritorio lustrado y usado: veta larga, poro fino, rayitas y grasa en el brillo"""
    m, nt, p = base('madera'); L = nt.links.new
    co = nodo(nt, 'ShaderNodeTexCoord'); mp = nodo(nt, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.022, .3, .3); L(co.outputs['Object'], mp.inputs[0])
    def ru(esc, det, dist, vec=mp):
        n = nodo(nt, 'ShaderNodeTexNoise', i_Scale=esc, i_Detail=det, i_Distortion=dist, i_Roughness=.62); L(vec.outputs[0], n.inputs['Vector']); return n
    a = ru(2.2, 8, 1.3); w = nodo(nt, 'ShaderNodeTexWave', i_Scale=1.1, i_Distortion=7, i_Detail=4, bands_direction='Y'); L(mp.outputs[0], w.inputs['Vector'])
    mx = nodo(nt, 'ShaderNodeMix', data_type='FLOAT'); mx.inputs[0].default_value = .42; L(a.outputs[0], mx.inputs[2]); L(w.outputs[1], mx.inputs[3])
    r = rampa(nt, [(.25, sin_gamma(oscuro)), (.5, [ (x+y)/2.4 for x, y in zip(sin_gamma(oscuro)[:3], sin_gamma(claro)[:3])]), (.8, sin_gamma(claro))]); L(mx.outputs[0], r.inputs[0])
    mp2 = nodo(nt, 'ShaderNodeMapping'); mp2.inputs['Scale'].default_value = (.5, 11, 11); L(co.outputs['Object'], mp2.inputs[0]); po = ru(1.6, 3, 0, mp2)
    rp = rampa(nt, [(.36, (.25,)*3), (.5, (1,)*3)]); L(po.outputs[0], rp.inputs[0])
    mu = nodo(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); mu.inputs[0].default_value = .7; L(r.outputs[0], mu.inputs[6]); L(rp.outputs[0], mu.inputs[7]); L(mu.outputs[2], p.inputs['Base Color'])
    mp3 = nodo(nt, 'ShaderNodeMapping'); mp3.inputs['Scale'].default_value = (.12, .12, .12); L(co.outputs['Object'], mp3.inputs[0]); g = ru(1.5, 9, .4, mp3)
    rg = rampa(nt, [(.35, (.24,)*3), (.7, (.5,)*3)]); L(g.outputs[0], rg.inputs[0]); L(rg.outputs[0], p.inputs['Roughness'])
    b = nodo(nt, 'ShaderNodeBump', i_Strength=.22, i_Distance=.03); L(rp.outputs[0], b.inputs['Height']); L(b.outputs[0], p.inputs['Normal'])
    p.inputs['Coat Weight'].default_value = .25; p.inputs['Coat Roughness'].default_value = .16
    return m

def papel(nombre, imagen=None, color='#EFE9DC', rug=.0):
    """Papel de verdad: fibra, algo de luz que lo atraviesa y tinta de la imagen"""
    m, nt, p = base(nombre, Roughness=.82); L = nt.links.new
    p.inputs['Specular IOR Level'].default_value = .25
    co = nodo(nt, 'ShaderNodeTexCoord'); n = nodo(nt, 'ShaderNodeTexNoise', i_Scale=22, i_Detail=8, i_Roughness=.7); L(co.outputs['Object'], n.inputs['Vector'])
    n2 = nodo(nt, 'ShaderNodeTexNoise', i_Scale=.35, i_Detail=5); L(co.outputs['Object'], n2.inputs['Vector'])
    r = rampa(nt, [(.3, (.88, .86, .82)), (.7, (1, 1, 1))]); L(n2.outputs[0], r.inputs[0])
    mu = nodo(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); mu.inputs[0].default_value = 1
    if imagen:
        t = nodo(nt, 'ShaderNodeTexImage', interpolation='Cubic'); t.image = D.images.load(imagen); L(t.outputs[0], mu.inputs[6])
    else: mu.inputs[6].default_value = sin_gamma(color)
    L(r.outputs[0], mu.inputs[7]); L(mu.outputs[2], p.inputs['Base Color'])
    b = nodo(nt, 'ShaderNodeBump', i_Strength=.16+rug, i_Distance=.02); L(n.outputs[0], b.inputs['Height']); L(b.outputs[0], p.inputs['Normal'])
    tr = nodo(nt, 'ShaderNodeBsdfTranslucent'); L(mu.outputs[2], tr.inputs[0]); mi = nodo(nt, 'ShaderNodeMixShader'); mi.inputs[0].default_value = .1
    o = nt.nodes['Material Output']; L(p.outputs[0], mi.inputs[1]); L(tr.outputs[0], mi.inputs[2]); L(mi.outputs[0], o.inputs[0]); return m

def metal(nombre='bronce', color='#B08A4A', rug=.22, manchas=.16):
    m, nt, p = base(nombre, Metallic=1.0); L = nt.links.new; p.inputs['Base Color'].default_value = sin_gamma(color)
    co = nodo(nt, 'ShaderNodeTexCoord'); n = nodo(nt, 'ShaderNodeTexNoise', i_Scale=1.4, i_Detail=10, i_Roughness=.7); L(co.outputs['Object'], n.inputs['Vector'])
    r = rampa(nt, [(.35, (rug,)*3), (.72, (rug+manchas,)*3)]); L(n.outputs[0], r.inputs[0]); L(r.outputs[0], p.inputs['Roughness'])
    c = rampa(nt, [(.3, [x*.55 for x in sin_gamma(color)[:3]]), (.6, sin_gamma(color))]); L(n.outputs[0], c.inputs[0]); L(c.outputs[0], p.inputs['Base Color']); return m

def plastico(nombre, color, rug=.3, **k):
    m, nt, p = base(nombre, Roughness=rug); p.inputs['Base Color'].default_value = sin_gamma(color)
    for a, b in k.items(): p.inputs[a].default_value = b
    return m

def tela(nombre, color, esc=9):
    m, nt, p = base(nombre, Roughness=.95); L = nt.links.new; p.inputs['Base Color'].default_value = sin_gamma(color); p.inputs['Sheen Weight'].default_value = .35; p.inputs['Sheen Roughness'].default_value = .5
    co = nodo(nt, 'ShaderNodeTexCoord'); n = nodo(nt, 'ShaderNodeTexNoise', i_Scale=esc, i_Detail=6); L(co.outputs['Object'], n.inputs['Vector']); b = nodo(nt, 'ShaderNodeBump', i_Strength=.5, i_Distance=.04); L(n.outputs[0], b.inputs['Height']); L(b.outputs[0], p.inputs['Normal']); return m

def vidrio(ior=1.52):
    """Vidrio que no hace sombra negra: los rayos de sombra lo atraviesan"""
    m = D.materials.new('vidrio'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); L = nt.links.new
    g = nodo(nt, 'ShaderNodeBsdfGlass', i_IOR=ior, i_Roughness=.0); g.inputs[0].default_value = (.985, .995, .99, 1); t = nodo(nt, 'ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (.93, .95, .94, 1)
    lp = nodo(nt, 'ShaderNodeLightPath'); mx = nodo(nt, 'ShaderNodeMixShader'); ma = nodo(nt, 'ShaderNodeMath', operation='MAXIMUM'); L(lp.outputs['Is Shadow Ray'], ma.inputs[0]); L(lp.outputs['Is Diffuse Ray'], ma.inputs[1])
    L(ma.outputs[0], mx.inputs[0]); L(g.outputs[0], mx.inputs[1]); L(t.outputs[0], mx.inputs[2]); L(mx.outputs[0], nodo(nt, 'ShaderNodeOutputMaterial').inputs[0]); return m

def pantalla(nombre, imagen, fuerza=2.2):
    m, nt, p = base(nombre, Roughness=.12); p.inputs['Base Color'].default_value = (.01, .01, .012, 1); t = nodo(nt, 'ShaderNodeTexImage'); t.image = D.images.load(imagen); nt.links.new(t.outputs[0], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = fuerza; return m

# ---------- utilería ----------
def hoja(nombre, w, h, mat, curva=.25, sem=1, n=70, esquina=0., z=.03):
    """Hoja acostada con ondas suaves; esquina levanta la punta de arriba a la derecha"""
    ny = int(n*h/w); v = []; uv = []; f = []
    for j in range(ny+1):
        for i in range(n+1):
            x, y = i/n, j/ny; e = max(0, x+y-1.55)/.45
            zz = z+curva*(noise.noise((x*1.6+sem*7.3, y*2.1, sem))+.5)*(.25+abs(x-.5)*1.1)*(.3+abs(y-.5)*1.2)+esquina*e**2.2
            v.append(((x-.5)*w, (y-.5)*h, max(z, zz))); uv.append((x, y))
    for j in range(ny):
        for i in range(n):
            a = j*(n+1)+i; f.append((a, a+1, a+n+2, a+n+1))
    return malla(nombre, v, f, uv, mat)

def lupa(R=4.2, bronce=None, mango=None, e=.95, largo=1.45):
    """Lupa con lente biconvexo real: aumenta porque el vidrio refracta. Origen en el centro del lente; el mango sale hacia -Y"""
    g = poner(D.objects.new('lupa', None)); br = bronce or metal(); ma = mango or plastico('ebano', '#120B08', .28, **{'Coat Weight': .6})
    k = 26; pts = [(R*i/k, e*(1-(i/k)**2)) for i in range(k+1)]; perf = pts+[(r, -z) for r, z in reversed(pts[:-1])]; perf[0] = (.0005, perf[0][1]); perf[-1] = (.0005, perf[-1][1])
    l = torno('lente', perf, vidrio(), 128)
    ar = torno('aro', [(R-.06, -.42), (R+.14, -.5), (R+.36, -.36), (R+.42, 0), (R+.36, .36), (R+.14, .5), (R-.06, .42), (R-.02, 0)], br, 160, True)
    cu = torno('cuello', [(.0, 0), (.34, 0), (.36, .1), (.24, .25), (.24, 1.1), (.42, 1.25), (.46, 1.5), (.42, 1.72), (.0, 1.72)], br, 48)
    mg = torno('mango', [(a, 1.7+(z-1.7)*largo) for a, z in [(0, 1.7), (.42, 1.7), (.5, 2.1), (.62, 3.4), (.7, 5.4), (.64, 7.6), (.52, 9.3), (.6, 9.8), (.5, 10.3), (0, 10.5)]], ma, 56)
    for o in (cu, mg): o.rotation_euler = (math.pi/2, 0, 0); o.location = (0, -R-.3, 0)
    for o in (l, ar, cu, mg): o.parent = g
    g['partes'] = [o.name for o in (l, ar, cu, mg)]; return g

def lapicera(color='#8E0E12'):
    """Origen en la punta; el cuerpo sube por +Z"""
    g = poner(D.objects.new('lapicera', None)); a = metal('acero', '#C9CDD2', .16); c = plastico('laca', color, .18, **{'Coat Weight': .8}); gd = metal('dorado', '#C9A24E', .18)
    for o in (torno('punta', [(.0, 0), (.035, .02), (.05, .12), (.12, .5), (.2, 1.0), (.3, 1.7)], a, 40), torno('cuerpo', [(.3, 1.7), (.42, 1.9), (.48, 3.5), (.5, 7.0)], c, 48), torno('anillo', [(.5, 7.0), (.55, 7.05), (.55, 7.35), (.5, 7.4)], gd, 48), torno('tapa', [(.5, 7.4), (.5, 11), (.44, 13.2), (.3, 13.7), (0, 13.8)], c, 48)): o.parent = g
    cl = caja('clip', .2, .1, 4.2, gd, .04); cl.location = (0, .58, 10.6); cl.parent = g; return g

def sobre(papel, x, y):
    """Altura de la hoja en (x, y) del mundo: la tinta y el resaltador tienen que apoyar, no flotar"""
    if not papel: return 0.
    bpy.context.view_layer.update(); i = papel.matrix_world.inverted(); ok, c, *_ = papel.ray_cast(i @ Vector((x, y, 50)), (i.to_3x3() @ Vector((0, 0, -1))).normalized())
    return (papel.matrix_world @ c).z if ok else 0.

def trazo(pts, ancho=.055, mat=None, papel=None):
    """Línea de tinta chata, pegada al papel. Se escribe sola animando data.bevel_factor_end de 0 a 1"""
    c = D.curves.new('trazo', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = ancho; c.bevel_resolution = 3; c.use_fill_caps = True; K = .04
    s = c.splines.new('POLY'); s.points.add(len(pts)-1)
    for i, (p, q) in enumerate(zip(s.points, pts)):
        u = i/max(1, len(pts)-1); p.co = (q[0], q[1], (sobre(papel, q[0], q[1])+.012)/K, 1); p.radius = (.72+.4*noise.noise((i*.23, q[0], 3.1)))*min(1, .45+u*9, .45+(1-u)*9)
    o = poner(D.objects.new('trazo', c)); o.scale.z = K; o.visible_shadow = False
    if mat: c.materials.append(mat)
    return o

def resaltar(papel, x0, x1, y, alto, f0, f1, color=(1, .36, .32), fin=None):
    """Resaltador transparente: tiñe el papel y deja leer la letra. Avanza de izquierda a derecha"""
    m = D.materials.new('resaltador'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); tr = nodo(nt, 'ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (*color, 1); nt.links.new(tr.outputs[0], nodo(nt, 'ShaderNodeOutputMaterial').inputs[0])
    n = 60; v = []; 
    for i in range(n+1):
        x = x0+(x1-x0)*i/n
        for k in (-1, 1): yy = y+k*alto/2+.05*noise.noise((i*.11, k*3, 0)); v.append((x, yy, sobre(papel, x, yy)+.02))
    o = malla('marca', v, [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(n)], mat=m); o.visible_shadow = False; b = o.modifiers.new('b', 'BUILD'); b.frame_start = f0; b.frame_duration = max(1, f1-f0); return o

def suavizar(p, n=14):
    """Pasa una curva suave por los puntos (Catmull-Rom)"""
    if len(p) < 3: return [tuple(a+(b-a)*i/n for a, b in zip(p[0], p[-1])) for i in range(n+1)]
    q = [p[0]]+list(p)+[p[-1]]; o = []
    for i in range(1, len(q)-2):
        for k in range(n):
            t = k/n; o.append(tuple(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3) for a, b, c, d in zip(q[i-1], q[i], q[i+1], q[i+2])))
    return o+[p[-1]]

# Letra a mano: cada signo son trazos dentro de una caja de ancho w y alto 1
MANO = {
 '0': (.62, [[(.36,.97),(.1,.8),(.03,.42),(.2,.03),(.45,.08),(.59,.5),(.48,.9),(.33,.96)]]),
 '1': (.36, [[(.02,.72),(.24,.98),(.21,.5),(.18,.0)]]),
 '2': (.6, [[(.05,.75),(.25,.98),(.5,.8),(.38,.45),(.02,.03),(.3,.07),(.58,.03)]]),
 '3': (.56, [[(.05,.86),(.3,.99),(.5,.8),(.36,.57),(.2,.53),(.42,.48),(.53,.25),(.32,.0),(.03,.1)]]),
 '5': (.58, [[(.14,.94),(.1,.55),(.32,.6),(.53,.38),(.42,.07),(.18,.0),(.02,.12)],[(.13,.95),(.35,.97),(.55,.98)]]),
 '6': (.58, [[(.48,.98),(.18,.7),(.04,.3),(.2,.02),(.46,.08),(.5,.34),(.3,.47),(.08,.3)]]),
 '7': (.56, [[(.03,.92),(.3,.95),(.55,.94),(.32,.5),(.18,.0)]]),
 '.': (.24, [[(.08,.02),(.11,.05),(.13,.0),(.09,.0)]]),
 '+': (.62, [[(.05,.48),(.3,.5),(.57,.5)],[(.31,.78),(.3,.5),(.31,.2)]]),
 'x': (.56, [[(.06,.72),(.3,.45),(.5,.18)],[(.5,.74),(.28,.46),(.04,.16)]]),
 '=': (.62, [[(.05,.6),(.3,.62),(.55,.61)],[(.06,.36),(.3,.37),(.56,.38)]]),
 '%': (.78, [[(.2,.95),(.05,.8),(.14,.6),(.31,.68),(.3,.88),(.19,.95)],[(.66,.98),(.4,.5),(.1,.0)],[(.6,.38),(.45,.25),(.54,.04),(.71,.1),(.72,.31),(.58,.38)]]),
 '$': (.62, [[(.54,.8),(.3,.92),(.08,.74),(.28,.52),(.52,.34),(.42,.1),(.18,.06),(.03,.2)],[(.32,1.1),(.29,.5),(.26,-.12)]]),
 ' ': (.34, [])}
def manuscrita(txt, x, y, alto, sem=0, incl=.12):
    """Devuelve los trazos de un texto a mano"""
    o = []; r = random.Random(sem)
    for ch in txt:
        w, st = MANO[ch]; dy = r.uniform(-.03, .03)*alto; k = r.uniform(.95, 1.06)
        for s in st: o.append([(x+(a+b*incl)*alto*k, y+dy+b*alto*k) for a, b in suavizar(s, 9)])
        x += (w+.13)*alto*k
    return o
def tilde(x, y, a): return suavizar([(x, y+a*.42), (x+a*.16, y+a*.2), (x+a*.32, y), (x+a*.55, y+a*.5), (x+a*1.0, y+a*1.08)], 10)
def rodear(x, y, w, h, sem=0):
    r = random.Random(sem); p = []
    for i in range(64):
        a = 2.4-i/63*7.0; k = 1+.05*math.sin(a*2+sem)+i*.0016; p.append((x+w/2*k*math.cos(a), y+h/2*k*math.sin(a)+.02*w*math.cos(a)))
    return p

# ---------- animación ----------
def suave(x): x = max(0., min(1., x)); return x*x*x*(x*(6*x-15)+10)
def sale(x): x = max(0., min(1., x)); return 1-(1-x)**3
def clave(o, ruta, cuadro, valor, i=-1):
    if i >= 0: getattr(o, ruta)[i] = valor
    else: setattr(o, ruta, valor)
    o.keyframe_insert(ruta, index=i, frame=cuadro)
def hornear(o, ruta, f0, f1, fn):
    """Clava una clave por cuadro con fn(cuadro)"""
    for f in range(f0, f1+1): setattr(o, ruta, fn(f)); o.keyframe_insert(ruta, frame=f)
def escribir(trazos, tiempos, mat, ancho=.055, papel=None):
    """Escribe los trazos solos, sin mano ni lapicera (una lapicera que flota se ve falsa). tiempos = [(cuadro inicial, cuadro final)] por trazo"""
    for p, (a, b) in zip(trazos, tiempos):
        o = trazo(p, ancho, mat, papel); c = o.data; o.hide_render = True; o.keyframe_insert('hide_render', frame=max(0, int(a)-1)); o.hide_render = False; o.keyframe_insert('hide_render', frame=int(math.ceil(a)))
        for f in range(int(a), int(math.ceil(b))+1): c.bevel_factor_end = max(.001, min(1, (f-a)/max(.01, b-a))); c.keyframe_insert('bevel_factor_end', frame=f)

# ---------- luz, cámara y render ----------
def luz(nombre, tipo, pos, mira, fuerza, color, tam=10, tam_y=None, spot=None):
    l = D.lights.new(nombre, tipo); l.energy = fuerza; l.color = color
    if tipo == 'AREA':
        l.size = tam
        if tam_y: l.shape = 'RECTANGLE'; l.size_y = tam_y
    else: l.shadow_soft_size = tam
    if spot: l.spot_size = math.radians(spot[0]); l.spot_blend = spot[1]
    o = poner(D.objects.new(nombre, l)); o.location = pos; o.rotation_euler = (Vector(mira)-Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); return o
def kelvin(k): return {2700: (1, .74, .50), 3200: (1, .80, .60), 4000: (1, .87, .74), 6500: (1, .97, .95), 9000: (.62, .78, 1)}[k]

def camara(mm=60, f=2.8):
    c = D.cameras.new('cam'); c.lens = mm; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; c.clip_start = .2; c.clip_end = 3000; c.dof.use_dof = True; c.dof.aperture_fstop = f; c.dof.aperture_blades = 9
    o = poner(D.objects.new('cam', c)); bpy.context.scene.camera = o; return o
def rodar(cam, f0, f1, tomas, mano=.035, sem=0):
    """tomas = fn(u de 0 a 1, cuadro) -> dict(pos, mira, foco, giro). Agrega pulso de cámara en mano, muy leve"""
    for f in range(f0-1, f1+2):
        q = tomas(max(0, min(1, (f-f0)/max(1, f1-f0))), f); t = f/24; P = Vector(q['pos']); M = Vector(q['mira']); k = mano*(P-M).length/20
        P += k*Vector([noise.noise((t*.55, i*9.1+sem, 1.7)) for i in range(3)])*2; M += k*Vector([noise.noise((t*.7, i*5.3+sem, 8.2)) for i in range(3)])*1.2
        cam.location = P; e = (M-P).to_track_quat('-Z', 'Y'); r = e.to_matrix().to_4x4() @ Matrix.Rotation(q.get('giro', 0), 4, 'Z'); 
        cam.rotation_mode = 'QUATERNION'; qn = r.to_quaternion()
        if f > f0-1 and qn.dot(rodar.ant) < 0: qn.negate()
        rodar.ant = qn; cam.rotation_quaternion = qn; cam.data.dof.focus_distance = (Vector(q.get('foco', q['mira']))-P).length
        cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_quaternion', frame=f); cam.data.dof.keyframe_insert('focus_distance', frame=f)

def ajustes(s, w=1080, h=1920, muestras=64, hilos=0, fps=24):
    s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = muestras; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_light_tree = True; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'FAST'
    c.max_bounces = 8; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 8; c.transparent_max_bounces = 8; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 4; c.sample_clamp_direct = 0; c.blur_glossy = .6
    r = s.render; r.resolution_x = w; r.resolution_y = h; r.resolution_percentage = 100; r.fps = fps; r.use_motion_blur = True; r.motion_blur_shutter = .5; r.use_persistent_data = True
    if hilos: r.threads_mode = 'FIXED'; r.threads = hilos
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = .3; r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 97
def mundo(s, color=(.02, .028, .045), fuerza=1, hdri=None, giro=0):
    w = D.worlds.new('mundo'); s.world = w; w.use_nodes = True; nt = w.node_tree; b = nt.nodes['Background']; b.inputs[1].default_value = fuerza
    if hdri:
        t = nodo(nt, 'ShaderNodeTexEnvironment'); t.image = D.images.load(hdri); mp = nodo(nt, 'ShaderNodeMapping'); mp.inputs['Rotation'].default_value[2] = giro; nt.links.new(nodo(nt, 'ShaderNodeTexCoord').outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], t.inputs[0]); nt.links.new(t.outputs[0], b.inputs[0])
    else: b.inputs[0].default_value = (*color, 1)
