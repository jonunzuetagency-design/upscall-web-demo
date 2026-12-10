# Genera index.html a partir de index.tpl.html (símbolos del logo + proyectos)
import re, html
man = open('/Users/jonunzuetaalaba/clientes/upscall/identidad/identidad-upscall.html').read()
sym = re.search(r'<symbol id="U".*?</symbol>\s*<symbol id="W".*?</symbol>', man, re.S).group(0)
P = [
 ('lvd','La Voz Directiva','Podcast de negocios · web con videoteca conectada a YouTube','https://jonunzuetagency-design.github.io/la-voz-directiva-demo/','web','l','Podcast · Web','Una web a la altura de un podcast con invitados de primer nivel: videoteca que se actualiza sola con YouTube, fichas de invitados y una portada con mosaico animado.'),
 ('pet','Pet Silhouette','Tienda online · esculturas personalizadas de mascotas','https://jonunzuetagency-design.github.io/pet-silhouette-demo/','shop','s','Tienda online','Tienda propia sin cuotas: personalizador del pedido, pago con tarjeta y PayPal y una estética de galería de arte.'),
 ('solf','Sol Factory','Centro de estética avanzada en Irun · web y reservas','https://sol-factory-flax.vercel.app','web','s','Web y reservas','Web de un centro de estética avanzada con tratamientos explicados y reserva de cita en pocos clics.'),
 ('angel','Ángel Unzueta','Portfolio de dibujante de cómic · Marvel, DC, Star Wars','https://jonunzuetagency-design.github.io/angel-unzueta-demo/','web','l','Portfolio','El portfolio de un dibujante que ha trabajado para Marvel, DC y Star Wars: su obra en primer plano y su Instagram conectado.'),
 ('adinfit','Adinfit Studio','Estudio de entrenamiento +50 en Donostia · landing de captación','https://jonunzuetagency-design.github.io/adinfit-demo/','web','l','Landing de captación','Landing para captar alumnos de más de 50 años: mensaje claro, testimonios y una llamada a la acción que no se pierde.'),
 (None,'Lumacell','Tienda online · bienestar con luz roja','','shop','s','Próximamente',''),
 ('sokoa','Clínica Veterinaria Sokoa','Veterinaria en Hondarribia · de no aparecer a nº 1 en Google y en su IA','https://sokoa-web.vercel.app','web','l','Web · SEO nº 1','Antes no aparecía en Google. Hoy es el primer resultado y la clínica que recomienda la IA de Google al buscar «veterinaria Hondarribia».'),
 ('altura','Altura Skydive','Experiencia de paracaidismo · web cinematográfica y tienda','https://jonunzuetagency-design.github.io/altura-skydive-demo/','web','s','Web cinematográfica','Una experiencia que se siente como el salto: secuencia de vídeo controlada con el scroll, reservas y tienda.'),
]
cards = []
for img, name, desc, url, f, size, tag, long in P:
    e = html.escape
    if img:
        cards.append(f'<a class="pc pc--{size}" data-f="{f}" href="{url}" target="_blank" rel="noopener"><div class="pc__img"><img src="img/demos/{img}.webp?v=6" alt="Web de {e(name)}" loading="lazy" /><span class="pc__tag"><i></i>{e(tag)}</span></div><div class="pc__meta"><div><h3>{e(name)}</h3><p>{e(desc)}</p></div><span class="pc__go">Ver proyecto ↗</span></div></a>')
    else:
        cards.append(f'<div class="pc pc--{size} pc--soon" data-f="{f}"><div class="pc__img"><div class="soon"><b>LUMACELL</b><span>Próximamente</span></div><span class="pc__tag"><i></i>{e(tag)}</span></div><div class="pc__meta"><div><h3>{e(name)}</h3><p>{e(desc)}</p></div><span class="pc__go">Muy pronto</span></div></div>')
strip = ''.join(f'<figure><img src="img/demos/{i}-s.webp?v=6" alt="" /></figure>' for i in ['lvd','pet','altura','angel','adinfit','solf','sokoa'])
exec(open('_parts.py').read())
s = open('index.tpl.html').read().replace('%%SCARDS%%', SCARDS).replace('%%FTR%%', FTR).replace('%%SYMBOLS%%', sym).replace('%%PROJECTS%%', ''.join(cards[:4])).replace('%%STRIP%%', strip)
open('index.html', 'w').write(s)
print('ok', len(s))

# ---- páginas interiores ----
import json
exec(open('_parts.py').read())
lvd = json.load(open('/Users/jonunzuetaalaba/clientes/la-voz-directiva/web/public/data/videos.json'))
byid = {v['id']: v for v in lvd['videos']}
for pl in lvd['playlists']:
    for v in pl['videos']: byid.setdefault(v['id'], v)
E = html.escape
pods_ids = [('9bEnrQZ6wf8','100K'),('lJarHybdQXs','97K'),('r6VGNv7x1To','47K'),('lFz-TnrRS3s','10K'),('tky8JvgfJcg','9K'),('ZqMsBo_nd9M',''),('LSiIcg4eig0','')]
pods = ''.join(f'<a class="pod" href="https://www.youtube.com/watch?v={i}" target="_blank" rel="noopener"><div class="pod__img"><img src="https://i.ytimg.com/vi/{i}/maxresdefault.jpg" alt="" loading="lazy" />' + (f'<em>{v} visualizaciones</em>' if v else '') + f'</div><p>{E(byid.get(i,{}).get("title","Episodio de La Voz Directiva"))}</p></a>' for i, v in pods_ids)
IG = [('De4yIifBwi1','740K'),('DfStK-UhDYS','576K'),('DfpT2ynhNDc','427K'),('DfJ80skgBv6','183K'),('DfDK_UEpZiU','182K')]
reels = ''.join(f'<a class="rc" href="https://www.instagram.com/reel/{i}/" target="_blank" rel="noopener" data-r><img src="img/reels/lvd-{i}.webp" alt="Reel de La Voz Directiva" loading="lazy" /><i>REEL</i><span><b>{v}</b>visualizaciones</span></a>' for i, v in IG)
areels = ''.join(f'<a class="rc" href="https://www.instagram.com/adinfit_studio/" target="_blank" rel="noopener" data-r><video src="img/reels/adinfit-{n}.mp4" poster="img/reels/adinfit-{n}.webp" muted loop playsinline data-auto preload="none"></video><i>REEL</i><span>{t}</span></a>' for n, t in [(1,'Reto de equilibrio'),(2,'3 frases de gimnasio'),(3,'5 ejercicios +60')])
mreels = ''.join(f'<a href="https://www.instagram.com/reel/{i}/" target="_blank" rel="noopener"><img src="img/reels/lvd-{i}.webp" alt="" loading="lazy" /><b>{v}</b></a>' for i, v in IG) + ''.join(f'<a href="https://www.instagram.com/adinfit_studio/"><video src="img/reels/adinfit-{n}.mp4" poster="img/reels/adinfit-{n}.webp" muted loop playsinline data-auto preload="none"></video><b class="ad">Adinfit</b></a>' for n in (1,2))
mpods = ''.join(f'<a href="https://www.youtube.com/watch?v={i}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/{i}/maxresdefault.jpg" alt="" loading="lazy" /><b>{v} en YouTube</b></a>' for i, v in pods_ids[:3])
def frame(img, name, url, cls=''):
    return f'<a class="bframe {cls}" href="{url}" target="_blank" rel="noopener"><div class="bframe__bar"><i></i><i></i><i></i><span>{E(name)}</span></div><div class="bframe__vp"><img src="img/full/{img}.webp?v=6" alt="Web de {E(name)}" loading="lazy" /></div></a>'
byimg = {p[0]: p for p in P if p[0]}
frames = ''.join(frame(k, byimg[k][1], byimg[k][3]) for k in ['sokoa','lvd','pet'])
prows = ''.join(f'<article class="prow" data-r><div class="prow__txt"><span class="prow__n">{n:02d}</span><p class="eyebrow">{E(tag)}</p><h2>{E(name)}</h2><p class="prow__d">{E(long)}</p><a class="btn" href="{url}" target="_blank" rel="noopener">Visitar la web <span aria-hidden="true">↗</span></a></div>{frame(img, name, url, "bframe--l")}</article>' for n, (img, name, desc, url, f, size, tag, long) in enumerate([p for p in P if p[0] and p[0] != 'altura'], 1))
_alt = [p for p in P if p[0] == 'altura'][0]
prows += '<div class="pdemo" data-r><p class="eyebrow">Demos</p><h2 class="h2">Proyectos <em>de muestra.</em></h2><p class="lead">Webs que diseñamos para enseñar lo que se puede conseguir en un sector. No pertenecen a ningún negocio real.</p></div>'
prows += f'<article class="prow" data-r><div class="prow__txt"><span class="prow__n">Demo</span><p class="eyebrow">{E(_alt[6])}</p><h2>{E(_alt[1])}</h2><p class="prow__d">{E(_alt[7])}</p><a class="btn" href="{_alt[3]}" target="_blank" rel="noopener">Ver la demo <span aria-hidden="true">↗</span></a></div>{frame(_alt[0], _alt[1], _alt[3], "bframe--l")}</article>'

LEG = {}
import os
OF = '/private/tmp/claude-501/-Users-jonunzuetaalaba/74393ee2-88e7-415e-9769-b05854f17524/scratchpad/of/'
for src, dst in [('legal-notice.html','aviso-legal.html'),('privacy-policy.html','privacidad.html'),('cookies.html','cookies.html')]:
    if os.path.exists(OF + src):
        t = open(OF + src).read()
        h1 = re.search(r'<h1>(.*?)</h1>', t).group(1); up = re.search(r'<p class="updated">(.*?)</p>', t).group(1)
        body = re.search(r'<div class="legal-body">(.*)</div>\s*</div>\s*</main>', t, re.S).group(1)
        body = body.replace('Agencia de automatización digital para negocios', 'Agencia de marketing digital').replace('href="privacy-policy.html"', 'href="privacidad.html"').replace('href="legal-notice.html"', 'href="aviso-legal.html"').replace('href="index.html"', 'href="index.html"')
        open(dst + '.body', 'w').write(f'<main id="top" class="sub legal"><section class="phero"><div class="wrap"><a class="back" href="index.html">← Inicio</a><h1 class="phero__t">{h1}</h1><p class="lead">{up}</p></div></section><section class="legal__b"><div class="wrap"><div class="legal__in">{body}</div></div></section>\n')
def page(body, title, desc):
    h = HEAD.replace('<title>Upscall · Agencia de marketing digital</title>', f'<title>{title}</title>')
    h = re.sub(r'<meta name="description" content="[^"]*"', f'<meta name="description" content="{desc}"', h)
    h = h.replace('%%SYMBOLS%%', sym)
    scripts = '<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>\n<script src="sub.js"></script>\n</body>\n</html>\n'
    b = open(body).read().replace('%%CTA%%', CTA).replace('%%PODS%%', pods + pods).replace('%%REELS%%', reels).replace('%%AREELS%%', areels).replace('%%MREELS%%', mreels).replace('%%MPODS%%', mpods).replace('%%FRAMES%%', frames).replace('%%PROWS%%', prows).replace('%%SCARDS%%', SCARDS_IN)
    if 'id="contacto"' not in b: b += CTA
    return h + HDR + b + '</main>\n\n' + FTR + scripts
open('servicios.html','w').write(page('servicios.body.html','Servicios · Upscall','Web, SEO y GEO, gestión de redes sociales, publicidad y automatización.'))
open('redes-sociales.html','w').write(page('redes.body.html','Gestión de redes sociales · Upscall','Community management y contenido: estrategia, reels, edición y gestión de redes. Caso La Voz Directiva.'))
print('interiores ok')
open('proyectos.html','w').write(page('proyectos.body.html','Proyectos · Upscall','Webs, tiendas online y experiencias digitales diseñadas a medida.'))
for d, t in [('aviso-legal.html','Aviso legal'),('privacidad.html','Política de privacidad'),('cookies.html','Política de cookies')]:
    open(d,'w').write(page(d + '.body', t + ' · Upscall', t + ' de Upscall.'))
open('preguntas.html','w').write(page('preguntas.body.html','Preguntas frecuentes · Upscall','Respuestas sobre precios, plazos, webs, redes, publicidad y sistemas automatizados.'))
open('publicidad.html','w').write(page('publicidad.body.html','Publicidad · Upscall','Campañas en Meta Ads y Google Ads con creatividades propias y cada euro medido.'))
open('quienes-somos.html','w').write(page('quienes.body.html','Quiénes somos · Upscall','Las personas detrás de Upscall.'))
open('automatizacion.html','w').write(page('automatizacion.body.html','Sistemas automatizados · Upscall','Asistentes de venta 24/7, WhatsApp, reservas, CRM y seguimiento automático.'))
print('proyectos y legales ok')

# Evita que el navegador use CSS/JS antiguos: versión por contenido en cada página
import hashlib, glob
def _v(f): return hashlib.md5(open(f,'rb').read()).hexdigest()[:8]
for h in [x for x in glob.glob('*.html') if '.body.' not in x and '.tpl.' not in x]:
    t = open(h).read()
    for f in ('style.css','main.js','sub.js'):
        t = re.sub(r'(["\'])' + re.escape(f) + r'(\?v=[0-9a-f]+)?\1', lambda m, f=f: m.group(1) + f + '?v=' + _v(f) + m.group(1), t)
    open(h,'w').write(t)
print('versiones ok')
