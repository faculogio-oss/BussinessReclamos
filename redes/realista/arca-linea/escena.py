"""Planos del video "La línea" (ARCA, percepción del 30 %).
blender -b -P escena.py -- plano salida [--cuadros a,b,c | --desde a --hasta b] [--ancho 1080] [--muestras 64] [--hilos 2]"""
import sys, os, json, math, bpy, argparse
AQ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQ, '../../../.claude/skills/video-realista/scripts'))
from estudio import *
from mathutils import Vector, Euler
A = argparse.ArgumentParser(); A.add_argument('plano'); A.add_argument('salida'); A.add_argument('--cuadros'); A.add_argument('--desde', type=int); A.add_argument('--hasta', type=int); A.add_argument('--ancho', type=int, default=1080); A.add_argument('--muestras', type=int, default=64); A.add_argument('--hilos', type=int, default=0); A.add_argument('--papeles', default=os.environ.get('PAPELES', '')); A.add_argument('--humano', default=os.environ.get('HUMANO', ''))
O = A.parse_args(sys.argv[sys.argv.index('--')+1:]); T = lambda n: os.path.join(O.papeles, n+'.png')
PL = json.load(open(os.path.join(AQ, 'planos.json'))); F0, F1 = PL[O.plano]; C = lambda s: s*24-F0   # segundo del video -> cuadro del plano
N = F1-F0; s = limpiar(); ajustes(s, O.ancho, O.ancho*16//9, O.muestras, O.hilos); mundo(s, (.018, .024, .036), 1.0)
ROJO = '#A5121A'; TINTA = plastico('tinta', ROJO, .5)

def persianas(fuerza=1, x=-95, y=70, z=95, mira=(0, 0, 0)):
    """Luz de la calle que entra por la persiana: las franjas del policial negro"""
    luz('calle', 'SPOT', (x, y, z), mira, 420000*fuerza, kelvin(4000), 1.6, spot=(42, .5))
    d = (Vector(mira)-Vector((x, y, z))).normalized(); c = Vector((x, y, z))+d*42; q = d.to_track_quat('-Z', 'Y'); m = plastico('tablilla', '#101010', .8)
    for i in range(-14, 15):
        o = caja('tab', 70, 1.55, .12, m, 0); o.location = c+q @ Vector((0, i*2.5, 0)); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q
def base(lampara=1, calle=.55, mesa=True, foco=(0, 0, 0), pos=(34, 40, 52)):
    if mesa: o = caja('mesa', 260, 130, 4, madera(), .4); o.location = (0, 20, -2)
    luz('lampara', 'AREA', pos, foco, 52000*lampara, kelvin(2700), 13); luz('relleno', 'AREA', (-60, -50, 70), foco, 9000*lampara, kelvin(9000), 70)
    if calle: persianas(calle)
def ventana(y, fuerza=.75, ancho=170):
    v = D.materials.new('ventana'); v.use_nodes = True; q = v.node_tree.nodes['Principled BSDF']; q.inputs['Emission Color'].default_value = (.30, .47, .78, 1); q.inputs['Emission Strength'].default_value = fuerza
    p = caja('ventana', ancho, .1, 140, v, 0); p.location = (0, y, 60); m = plastico('tablilla', '#0B0B0C', .7)
    for i in range(30): o = caja('tab', ancho+10, 3.6, .15, m, 0); o.location = (0, y-18, -4+i*4.6); o.rotation_euler[0] = .75
def sombrero(pos, giro=.4, col='#2A2522'):
    m = tela('fieltro', col, 5); g = poner(D.objects.new('sombrero', None))
    n = 96; k = 30; v = []; f = []
    for j in range(k+1):
        u = j/k
        for i in range(n):
            a = i/n*2*math.pi; ca, sa = math.cos(a), math.sin(a)
            if u < .36: t = u/.36; r = 16.2-6.6*t; z = 1.9*(1-t)**1.7*(.5+.5*abs(ca)**1.6)-.6*max(0, -sa)*(1-t)
            elif u < .8: t = (u-.36)/.44; r = 9.6-1.7*t**1.5; z = 10.2*t
            else: t = (u-.8)/.2; r = 7.9*(1-t)**.75; z = 10.2+1.0*math.sin(t*math.pi/2)
            x, y = r*ca*.86, r*sa*1.08
            if u > .36: h = max(0, (z-3)/8); z -= h*2.6*math.exp(-(x/2.6)**2); x *= 1-.16*h*max(0, -sa)**2*(1 if abs(ca) > .15 else .4)
            v.append((x, y, z))
    for j in range(k):
        for i in range(n): f.append((j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i))
    o = malla('copa', v, f, mat=m); o.parent = g; md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = .28; sb = o.modifiers.new('ss', 'SUBSURF'); sb.levels = sb.render_levels = 1
    c = torno('cinta', [(9.72, .3), (9.66, .35), (9.5, 2.9), (9.3, 2.95), (9.2, .3)], tela('cinta', '#0E0C0C', 14), 96, True); c.scale = (.875, 1.095, 1); c.parent = g
    g.location = pos; g.rotation_euler[2] = giro; return g
def resumen(pos=(0, 0, 0), giro=0, **k):
    o = hoja('resumen', 21, 29.7, papel('p_resumen', T('resumen')), **{'curva': .18, 'sem': 2, **k}); o.location = pos; o.rotation_euler[2] = giro; return o
def tarjeta(pos=(0, 0, .1), giro=0):
    m = plastico('tarjeta', '#17181B', .28, **{'Coat Weight': .5}); g = caja('tarjeta', 8.56, 5.4, .09, m, .03)
    f = malla('frente', [(-4.2, -2.62, .05), (4.2, -2.62, .05), (4.2, 2.62, .05), (-4.2, 2.62, .05)], [(0, 1, 2, 3)], [(.01, .015), (.99, .015), (.99, .985), (.01, .985)], None); mm, nt, p = base_img('tj', T('tarjeta'), .3); f.data.materials.append(mm); f.parent = g
    ch = caja('chip', 1.15, .9, .03, metal('chip', '#C8A968', .25), .02); ch.location = (-2.9, .55, .06); ch.parent = g
    g.location = pos; g.rotation_euler[2] = giro; return g
def base_img(n, im, rug):
    m, nt, p = globals()['_b'](n, Roughness=rug); t = nodo(nt, 'ShaderNodeTexImage'); t.image = D.images.load(im); nt.links.new(t.outputs[0], p.inputs['Base Color']); return m, nt, p
import estudio; _b = estudio.base
def telefono(imgs, tiempos, pos, giro=0):
    """Celular con pantallas que cambian en los cuadros dados"""
    g = poner(D.objects.new('tel', None)); w, h = 7.2, 15.05
    cu = caja('cuerpo', w+.42, h+.42, .8, metal('titanio', '#3A3B3E', .3), .3); cu.parent = g; cu.location.z = .4
    vi = caja('vidrio', w+.3, h+.3, .04, plastico('negro', '#050506', .06), .02); vi.parent = g; vi.location.z = .81
    for i, im in enumerate(imgs):
        o = malla('p', [(-w/2, -h/2, .835+i*.0005), (w/2, -h/2, .835+i*.0005), (w/2, h/2, .835+i*.0005), (-w/2, h/2, .835+i*.0005)], [(0, 1, 2, 3)], [(0, 0), (1, 0), (1, 1), (0, 1)], pantalla('pt%d' % i, T(im), 1.15)); o.parent = g
        if i: o.hide_render = True; o.keyframe_insert('hide_render', frame=0); o.hide_render = False; o.keyframe_insert('hide_render', frame=int(tiempos[i-1]))
    g.location = pos; g.rotation_euler[2] = giro; return g
def persona(pos, giro=0):
    """Silueta de hombre con sombrero: siempre a contraluz o fuera de foco"""
    with D.libraries.load(O.humano) as (a, b): b.objects = ['GEO-body_male_realistic']
    o = b.objects[0]; poner(o); o.parent = None; o.matrix_world = Matrix(); o.data.materials.clear(); tr = tela('traje', '#15161A', 6); pi = plastico('piel', '#8A5A42', .5); pi.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value = .1
    zs = [v.co.z for v in o.data.vertices]; h = max(zs)-min(zs); o.data.materials.append(tr); o.data.materials.append(pi)
    for p in o.data.polygons: p.material_index = 1 if p.center.z > min(zs)+h*.865 else 0
    k = 176/h; o.scale = (k,)*3; g = poner(D.objects.new('persona', None)); o.parent = g
    top = max(o.data.vertices, key=lambda v: v.co.z).co*k; sb = sombrero((0, 0, 0)); sb.parent = g; sb.location = (top.x, top.y-.6, top.z-11.6); sb.rotation_euler = (.2, 0, 0); sb.scale = (1.08, 1.08, 1.05); g['alto'] = top.z; g['persona'] = o.name
    v = []; f = []; n = 60; P = [(7.2, 0), (9.6, 3.5), (10.8, 8.5), (12.6, 12.5)]    # cuello levantado del sobretodo, abierto adelante
    for i in range(n+1):
        a = -math.pi/2+.42+(2*math.pi-.84)*i/n
        for r, z in P: v.append((r*math.cos(a)*1.05, r*math.sin(a)*.95, z-2.2*(1-abs(math.sin(a/2+math.pi/4)))))
    for i in range(n):
        for j in range(3): f.append((i*4+j, i*4+4+j, i*4+5+j, i*4+1+j))
    so = malla('cuello', v, f, mat=tr); md = so.modifiers.new('s', 'SOLIDIFY'); md.thickness = .6; so.parent = g; so.location = (0, top.y+2.0, top.z-33)
    dp = o.modifiers.new('abrigo', 'DISPLACE'); vg = o.vertex_groups.new(name='ropa'); vg.add([v.index for v in o.data.vertices if v.co.z < min(zs)+h*.85], 1, 'REPLACE'); dp.vertex_group = 'ropa'; dp.strength = .016*h/1.69; dp.mid_level = 0
    cs = o.modifiers.new('liso', 'SMOOTH'); cs.vertex_group = 'ropa'; cs.iterations = 40; cs.factor = .8
    g.location = pos; g.rotation_euler[2] = giro; return g

# ---------- planos ----------
def gancho():
    base(.75, .0, foco=(0, 0, 0), pos=(26, 10, 40)); t = tarjeta((0, 0, .06), -.22)
    hornear(t, 'location', 0, N, lambda f: (-(1-sale(f/16))*17, -(1-sale(f/16))*9, .06)); hornear(t, 'rotation_euler', 0, N, lambda f: (0, 0, -.22+(1-sale(f/16))*.9))
    resumen((9, 19, 0), -.32, curva=.03); pe = persona((7, 118, -128), .16); hornear(pe, 'rotation_euler', 0, N, lambda f: (.035*suave(f/N)+.004*math.sin(f*.09), 0, .24-.13*suave(f/N)))
    ventana(190)
    luz('contra', 'AREA', (-55, 160, 70), (6, 118, 38), 160000, kelvin(6500), 30)
    c = camara(36, 1.6); rodar(c, 0, N, lambda u, f: dict(pos=(-3.5+3.0*u, -25+3*u, 10.5-.6*u), mira=(1.0, 12, 6.6), foco=(0, -1, .1)))
def treinta():
    base(1, .5, pos=(30, 30, 46)); r = resumen(); tarjeta((-13.5, 13, .1), .5)
    tz = manuscrita('+30%', 0, 0, 3.3, 3); X, Y = .1, 4.2; tz = [[(a+X-3, b+Y-5.0) for a, b in t] for t in tz]; a = C(3.72); b = C(4.75); k = len(tz)
    escribir(tz, [(a+(b-a)*i/k, a+(b-a)*(i+.82)/k) for i in range(k)], TINTA, .13, r)
    c = camara(44, 3.2); rodar(c, 0, N, lambda u, f: dict(pos=(-6+3*u, -21+2.0*u, 25-2.5*u), mira=(1.6, .3, 0), giro=.05), sem=2)
def linea():
    base(1.05, .45, pos=(30, 34, 50)); resumen(curva=.05); L = lupa(4.4); cx, cy = -5.6, -.49; h = 5.2
    def bl(f):   # punto del papel que se quiere ver a través del lente
        a = suave((f-C(7.0))/(C(8.35)-C(7.0))); b = suave(f/22); return Vector((-4.0*(1-a)+cx*a+(1-b)*12+math.sin(a*math.pi)*.9, 7.6*(1-a)+cy*a-(1-b)*8, 0)), a, b
    def ca(f): q, a, b = bl(f); e = suave((f-C(8.5))/64); return Vector((q.x*.7+1.6-1.6*a, q.y*.85-9.5+3.2*a, 45-7*a-6*e))
    def pl(f): q, a, b = bl(f); z = h+(1-b)*2+.06*math.sin(f*.11); c = ca(f); return q+(c-q)*(z/c.z)
    hornear(L, 'location', 0, N, pl); hornear(L, 'rotation_euler', 0, N, lambda f: (.025*math.sin(f*.07), .025*math.cos(f*.05), .62+.25*(1-suave(f/40))))
    def cam(u, f): q, a, b = bl(f); return dict(pos=ca(f), mira=(q.x*.8+.2, q.y*.95-.5, 0), foco=(*pl(f).xy, -2.5))
    c = camara(56, 5.6); rodar(c, 0, N, cam, mano=.02, sem=4)
def percepcion():
    base(1.05, .4, pos=(26, 26, 40)); r = resumen(curva=.05); a, b = C(11.72), C(12.62); escribir([rodear(-5.75, -.47, 4.35, 1.15, 1)], [(a, b)], TINTA, .05, r)
    c = camara(50, 2.4); rodar(c, 0, N, lambda u, f: dict(pos=(-8.8+2.2*u, -11.5+.8*u, 9.5-.4*u), mira=(-5.4+.3*u, -.5, 0), giro=.06), sem=6)
def cuenta():
    base(1, .5, pos=(28, 30, 44)); resumen((8, 13, 0), -.3, curva=.02); f = hoja('ficha', 15, 9, papel('p_ficha', T('ficha')), curva=.2, sem=5, z=.16); f.rotation_euler[2] = .05
    n1 = manuscrita('$500.000', -6.3, 1.35, 1.75, 1); n2 = manuscrita('x30%', -6.3, -1.1, 1.5, 2); n3 = manuscrita('=$150.000', -6.6, -3.75, 1.95, 3); g = plastico('grafito', '#0A0B0D', .5)
    def tt(n, a, b): return [(a+(b-a)*i/len(n), a+(b-a)*(i+.85)/len(n)) for i in range(len(n))]
    escribir(n1, tt(n1, C(13.95), C(14.95)), g, .075, f); escribir(n2, tt(n2, C(14.98), C(15.35)), g, .07, f); escribir(n3, tt(n3, C(15.4), C(16.25)), TINTA, .075, f)
    l = lapicera(); l.rotation_euler = (math.pi/2, 0, 1.68); l.location = (-6.2, -7.0, .55)
    c = camara(36, 3.2); rodar(c, 0, N, lambda u, f: dict(pos=(-3+2.2*u, -19+1.5*u, 21-1.8*u), mira=(-.6, -.6, 0), giro=.04), sem=8)
def quien():
    m, nt, p = _b('corcho', Roughness=.95); co = nodo(nt, 'ShaderNodeTexCoord'); n = nodo(nt, 'ShaderNodeTexVoronoi', i_Scale=5); n2 = nodo(nt, 'ShaderNodeTexNoise', i_Scale=3.4, i_Detail=8); [nt.links.new(co.outputs['Object'], x.inputs['Vector']) for x in (n, n2)]
    mx = nodo(nt, 'ShaderNodeMix', data_type='RGBA'); mx.inputs[0].default_value = .8; nt.links.new(n.outputs['Color'], mx.inputs[6]); nt.links.new(n2.outputs[0], mx.inputs[7]); r = rampa(nt, [(.36, sin_gamma('#4E3A28')), (.5, sin_gamma('#83684C')), (.66, sin_gamma('#9B8062'))]); nt.links.new(mx.outputs[2], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs['Base Color']); b = nodo(nt, 'ShaderNodeBump', i_Strength=.5, i_Distance=.06); nt.links.new(n2.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
    o = caja('corcho', 200, 140, 2, m, .1); o.location.z = -1; luz('lampara', 'SPOT', (22, 34, 46), (4, 0, 0), 190000, kelvin(2700), 3, spot=(62, .9)); luz('rel', 'AREA', (-50, -40, 60), (0, 0, 0), 9000, kelvin(9000), 60); persianas(.5)
    r = resumen((-6.5, -7.5, .1), .06, curva=.5, sem=9); k = hoja('arca', 11, 6.7, papel('p_arca', T('arca')), curva=.35, sem=4); k.location = (5.5, 12.8, .3); k.rotation_euler[2] = -.05
    h = hoja('inf', 15, 17.9, papel('p_inf', T('informe')), curva=.5, sem=3); h.location = (21, -6, .05); h.rotation_euler[2] = -.12
    ro = plastico('chinche', ROJO, .22, **{'Coat Weight': .6}); P, Q = Vector((-8.2, -7.9, 1.25)), Vector((2.2, 10.3, 1.25))
    for z in (P, Q): t = torno('ch', [(0, 0), (.09, .0), (.09, .7), (.62, .8), (.62, .95), (.36, 1.1), (.32, 1.7), (.55, 1.95), (.5, 2.1), (0, 2.15)], ro, 40); t.location = (z.x, z.y, .1)
    cu = D.curves.new('hilo', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .085; cu.bevel_resolution = 3; sp = cu.splines.new('POLY'); M = 60; sp.points.add(M); [setattr(sp.points[i], 'co', (*(P.lerp(Q, i/M)+Vector((0, 0, -.35*math.sin(math.pi*i/M)))), 1)) for i in range(M+1)]
    hh = poner(D.objects.new('hilo', cu)); mh = tela('lana', '#B3141C', 30); cu.materials.append(mh); a, b = C(17.0), C(18.25)
    for f in range(0, N+1): cu.bevel_factor_end = max(.001, suave((f-a)/(b-a))); cu.keyframe_insert('bevel_factor_end', frame=f)
    def cam(u, f): e = suave((f-a-1)/(b-a)); q = P.lerp(Q, e); return dict(pos=(q.x*.75-5+3*u, q.y*.8-15, 27-4*e), mira=(q.x*.85+1.6*e, q.y*.9+.5, .4), foco=(q.x, q.y, .6), giro=.03)
    c = camara(38, 2.8); rodar(c, 0, N, cam, sem=10)
def prueba():
    base(1, .5, pos=(28, 30, 44)); h = hoja('inf', 21, 25, papel('p_inf', T('informe')), curva=.22, sem=3, z=.16); y = 3.2
    resaltar(h, -9.0, 3.5, y, 1.75, C(20.15), C(21.4))
    sombrero((19, 25, .2), .5); resumen((-17, 17, 0), .35, curva=.02)
    c = camara(35, 3.2); rodar(c, 0, N, lambda u, f: dict(pos=(-7+5*u, -20+2*u, 23-2.5*u), mira=(-2.6+.8*u, y+.2, 0), giro=.04), sem=12)
def puede():
    base(1, .5, pos=(28, 30, 44)); h = hoja('req', 16, 20, papel('p_req', T('requisitos')), curva=.22, sem=6, z=.16); g = lapicera(); g.rotation_euler = (math.pi/2, 0, 1.68); g.location = (-5.5, -12.0, .55); resumen((14, 17, 0), -.4, curva=.02)
    yy = [10-(64+30+16+3+58+26+4+150*i)/40 for i in range(3)]; t0 = [C(24.45), C(25.85), C(26.75)]; tz = [tilde(-5.95, q-.55, 1.5) for q in yy]; escribir(tz, [(a, a+7) for a in t0], TINTA, .085, h)
    def cam(u, f): e = suave((f-C(23.6))/(C(26.9)-C(23.6))); q = yy[0]-5.2+(yy[2]-yy[0]+3.4)*e; return dict(pos=(-4+3*u, q-15.0, 20), mira=(-.6, q, 0), foco=(-3, q+4, .2), giro=.03)
    c = camara(38, 2.8); rodar(c, 0, N, cam, sem=14)
def fecha():
    base(.95, .6, foco=(0, 3, 8), pos=(28, -6, 42)); ventana(95, .35); m = plastico('base', '#141416', .35); W, H = 12.6, 13.44; g = poner(D.objects.new('cal', None)); inc = 1.31
    b = caja('sop', W+1, .5, H+1.2, m, .15); b.parent = g; b.location = (0, .4, H/2-.1); pe = caja('pie', W+1, 7, .5, m, .15); pe.location = (0, 3.2, .25)
    def hj(n, im, y): o = malla(n, [(i/24*W-W/2, y, j/40*H) for j in range(41) for i in range(25)], [(j*25+i, j*25+i+1, j*25+i+26, j*25+i+25) for j in range(40) for i in range(24)], [(i/24, j/40) for j in range(41) for i in range(25)], papel(n, T(im))); o.parent = g; return o
    hj('ene', 'ene', .1); d = hj('dic', 'dic', .0); d.shape_key_add(name='base'); a, bb = C(28.4), C(29.35)
    K = 14
    for k in range(1, K+1):     # la hoja se arranca desde abajo y se enrosca hacia arriba
        q = d.shape_key_add(name=str(k)); t = k/K
        for v, dv in zip(d.data.vertices, q.data):
            z = v.co.z; dd = max(0, t*1.55*H-(H-z)*0-z*.62-(v.co.x+W/2)*.16); R = 3.4; th = min(dd/R, 2.7); l = dd
            zz = z+(dd*.55 if t < .6 else dd*.55+(t-.6)*22); dv.co = (v.co.x+t*t*5, -R*(1-math.cos(th))-t*t*9*(1-z/H*.4), zz+t**3*16)
        for f in range(0, N+1): w = suave((f-a)/(bb-a))*K; q.value = max(0, 1-abs(w-k)); q.keyframe_insert('value', frame=f)
    d.hide_render = False; d.keyframe_insert('hide_render', frame=0); d.hide_render = True; d.keyframe_insert('hide_render', frame=int(bb)+1)
    g.rotation_euler = (-.17, 0, 0); g.location = (0, 0, .6); L = lupa(4.2); L.location = (13, 1, .75); L.rotation_euler = (0, 0, .5); sombrero((-20, 26, .1), .3)
    c = camara(42, 2.8); rodar(c, 0, N, lambda u, f: dict(pos=(-9+5*u, -27+2.5*u, 11.5), mira=(0, 0, 5.2), foco=(0, 0, 7)), sem=16)
def pasos():
    base(.55, .5, pos=(30, 32, 46)); t = [C(30.25+i*.21) for i in range(8)]; telefono(['tel%d' % i for i in range(9)], t, (0, 0, 0), .1); resumen((-14, 11, 0), .3, curva=.03)
    c = camara(42, 3.2); rodar(c, 0, N, lambda u, f: dict(pos=(-4.0+3.2*u, -19.5+1.5*u, 21.5-2.0*suave(u)), mira=(.4, -3.6+.4*u, .8), foco=(0, .5, .9), giro=.05), sem=18)
def clave():
    base(.55, .5, pos=(30, 32, 46)); telefono(['telclave'], [], (0, 0, 0), .1); k = llave(); hornear(k, 'location', 0, N, lambda f: (-7.0+4.2*sale((f-2)/16), -10.6, .3)); hornear(k, 'rotation_euler', 0, N, lambda f: (0, 0, 1.95-.3*sale((f-2)/18)))
    resumen((-14, 11, 0), .3, curva=.03); c = camara(38, 3.0); rodar(c, 0, N, lambda u, f: dict(pos=(4-3*u, -21+1*u, 19-.8*u), mira=(-.1, -5.4, .8), foco=(0, .3, .9), giro=-.03), sem=20)
def llave():
    m = metal('laton', '#B8924C', .24); g = poner(D.objects.new('llave', None)); a = torno('anilla', [(1.05+.2*math.cos(i/12*6.283), .2*math.sin(i/12*6.283)) for i in range(12)], m, 72, True); a.scale = (1, 1.25, 1); c = torno('cana', [(0, 0), (.3, 0), (.34, .15), (.2, .4), (.19, 4.4), (.24, 4.5), (.19, 4.6), (.19, 5.1), (0, 5.15)], m, 40); c.rotation_euler = (math.pi/2, 0, 0); c.location = (0, -1.25, 0)
    for o in (a, c): o.parent = g
    for x, y, w, h in ((.5, -5.6, .75, .3), (.42, -5.0, .6, .3), (.62, -5.95, .5, .22)): d = caja('diente', w, h, .16, m, .03); d.location = (x, y, 0); d.parent = g
    return g
def comenta():
    base(1, .6, pos=(28, 30, 44)); p = papel('p_carp', T('carpeta'), rug=.2)
    for i in range(3): h = hoja('int%d' % i, 21, 29.7*.7, papel('pi%d' % i, None), curva=.2, sem=i, z=.1+i*.06); h.location = (.8-i*.3, .5+i*.2, 0); h.rotation_euler[2] = .03*i-.02
    k = hoja('carpeta', 24, 17.07, p, curva=.25, sem=8, z=.5); sombrero((13, 25, .1), .9); L = lupa(4.2); L.location = (-11, -9.5, 1.1); L.rotation_euler = (0, .06, .9)
    c = camara(37, 3.0); rodar(c, 0, N, lambda u, f: dict(pos=(-5+3*u, -23+2.5*suave(u), 20-1.0*u), mira=(-.2, 1.6, .5), foco=(0, 0, .5), giro=.03), sem=22)

globals()[O.plano](); s.frame_start = 0; s.frame_end = N-1
os.makedirs(O.salida, exist_ok=True)
L = [int(x) for x in O.cuadros.split(',')] if O.cuadros else range(O.desde or 0, (O.hasta if O.hasta is not None else N))
import time
for f in L:
    ds = os.path.join(O.salida, f'{F0+f:05d}.jpg')
    if os.path.exists(ds) and not O.cuadros: continue
    t = time.time(); s.frame_set(f); s.render.filepath = ds; bpy.ops.render.render(write_still=True); print('CUADRO', O.plano, f, round(time.time()-t, 1), flush=True)
