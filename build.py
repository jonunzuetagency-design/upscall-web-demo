# Genera index.html a partir de index.tpl.html (símbolos del logo + proyectos)
import re, html
man = open('/Users/jonunzuetaalaba/clientes/upscall/identidad/identidad-upscall.html').read()
sym = re.search(r'<symbol id="U".*?</symbol>\s*<symbol id="W".*?</symbol>', man, re.S).group(0)
P = [
 ('lvd','La Voz Directiva','Podcast de negocios · web con videoteca conectada a YouTube','https://jonunzuetagency-design.github.io/la-voz-directiva-demo/','web','l','A la espera de lanzamiento'),
 ('pet','Pet Silhouette','Tienda online · esculturas personalizadas de mascotas','https://jonunzuetagency-design.github.io/pet-silhouette-demo/','shop','s','Tienda online'),
 ('altura','Altura Skydive','Experiencia de paracaidismo · web cinematográfica y tienda','https://jonunzuetagency-design.github.io/altura-skydive-demo/','web','s','Concepto'),
 ('angel','Angel Unzueta','Portfolio de dibujante de cómic · Marvel, DC, Star Wars','https://jonunzuetagency-design.github.io/angel-unzueta-demo/','web','l','A la espera de lanzamiento'),
 ('adinfit','Adinfit Studio','Estudio de entrenamiento +50 en Donostia · landing de captación','https://jonunzuetagency-design.github.io/adinfit-demo/','web','l','Landing'),
 (None,'Lumacell','Tienda online · bienestar con luz roja','','shop','s','Próximamente'),
 ('solf','Sol Factory','Centro de estética avanzada en Irun · web y reservas','https://sol-factory-flax.vercel.app','web','s','Web en marcha'),
 ('sokoa','Clínica Veterinaria Sokoa','Veterinaria en Hondarribia · de no aparecer a nº 1 en Google y en su IA','https://sokoa-web.vercel.app','web','l','Web en marcha · SEO'),
]
cards = []
for img, name, desc, url, f, size, tag in P:
    e = html.escape
    if img:
        cards.append(f'<a class="pc pc--{size}" data-f="{f}" href="{url}" target="_blank" rel="noopener"><div class="pc__img"><img src="img/demos/{img}.jpg" alt="Web de {e(name)}" loading="lazy" /><span class="pc__tag"><i></i>{e(tag)}</span></div><div class="pc__meta"><div><h3>{e(name)}</h3><p>{e(desc)}</p></div><span class="pc__go">Ver demo ↗</span></div></a>')
    else:
        cards.append(f'<div class="pc pc--{size} pc--soon" data-f="{f}"><div class="pc__img"><div class="soon"><b>LUMACELL</b><span>Próximamente</span></div><span class="pc__tag"><i></i>{e(tag)}</span></div><div class="pc__meta"><div><h3>{e(name)}</h3><p>{e(desc)}</p></div><span class="pc__go">Muy pronto</span></div></div>')
strip = ''.join(f'<figure><img src="img/demos/{i}.jpg" alt="" /></figure>' for i in ['lvd','pet','altura','angel','adinfit','solf','sokoa'])
s = open('index.tpl.html').read().replace('%%SYMBOLS%%', sym).replace('%%PROJECTS%%', ''.join(cards)).replace('%%STRIP%%', strip)
open('index.html', 'w').write(s)
print('ok', len(s))

# ---- páginas interiores ----
import json
exec(open('_parts.py').read())
lvd = json.load(open('/Users/jonunzuetaalaba/clientes/la-voz-directiva/web/public/data/videos.json'))
byid = {v['id']: v for v in lvd['videos']}
for pl in lvd['playlists']:
    for v in pl['videos']: byid.setdefault(v['id'], v)
pods_ids = ['9bEnrQZ6wf8','r6VGNv7x1To','ZqMsBo_nd9M','tky8JvgfJcg','lJarHybdQXs','LSiIcg4eig0','72owFEaqhQE']
pods = ''.join(f'<a class="pod" href="https://www.youtube.com/watch?v={i}" target="_blank" rel="noopener"><div class="pod__img"><img src="https://i.ytimg.com/vi/{i}/maxresdefault.jpg" alt="" loading="lazy" /></div><p>{html.escape(byid.get(i,{}).get("title","Episodio de La Voz Directiva"))}</p></a>' for i in pods_ids)
clips = [v['id'] for v in next(p for p in lvd['playlists'] if p['title'].startswith('Clips'))['videos'][:6]]
reels = ''.join(f'<a class="rc" href="https://www.youtube.com/watch?v={i}" target="_blank" rel="noopener" data-r><img src="https://i.ytimg.com/vi/{i}/maxresdefault.jpg" alt="" loading="lazy" /><i>REEL</i><span><b>[X] K</b>visualizaciones</span></a>' for i in clips)
def page(body, title, desc):
    h = HEAD.replace('<title>Upscall · Agencia de marketing digital</title>', f'<title>{title}</title>')
    h = re.sub(r'<meta name="description" content="[^"]*"', f'<meta name="description" content="{desc}"', h)
    h = h.replace('%%SYMBOLS%%', sym)
    scripts = '<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>\n<script src="sub.js"></script>\n</body>\n</html>\n'
    b = open(body).read().replace('%%CTA%%', CTA).replace('%%PODS%%', pods + pods).replace('%%REELS%%', reels)
    return h + HDR + b + '</main>\n\n' + FTR + scripts
open('servicios.html','w').write(page('servicios.body.html','Servicios · Upscall','Diagnóstico y estrategia, web y posicionamiento, gestión de redes sociales, publicidad y automatización.'))
open('redes-sociales.html','w').write(page('redes.body.html','Gestión de redes sociales · Upscall','Community management y contenido: estrategia, reels, edición y gestión de redes. Caso La Voz Directiva.'))
print('interiores ok')
