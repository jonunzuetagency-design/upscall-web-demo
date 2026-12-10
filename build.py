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
 ('solf','Sol Factory','Centro de estética avanzada en Irun · web y reservas','https://sol-factory-flax.vercel.app','web','s','Prototipo'),
 ('sokoa','Clínica Veterinaria Sokoa','Veterinaria en Hondarribia · web con citas y urgencias','https://sokoa-web.vercel.app','web','l','Prototipo'),
 ('scalp','ScalpTrack','Producto digital · diagnóstico y rutina para la salud capilar','https://scalptrack.vercel.app','web','full','Producto digital'),
]
cards = []
for img, name, desc, url, f, size, tag in P:
    e = html.escape
    if img:
        cards.append(f'<a class="pc pc--{size}" data-f="{f}" href="{url}" target="_blank" rel="noopener"><div class="pc__img"><img src="img/demos/{img}.jpg" alt="Web de {e(name)}" loading="lazy" /><span class="pc__tag"><i></i>{e(tag)}</span></div><div class="pc__meta"><div><h3>{e(name)}</h3><p>{e(desc)}</p></div><span class="pc__go">Ver demo ↗</span></div></a>')
    else:
        cards.append(f'<div class="pc pc--{size} pc--soon" data-f="{f}"><div class="pc__img"><div class="soon"><b>LUMACELL</b><span>Próximamente</span></div><span class="pc__tag"><i></i>{e(tag)}</span></div><div class="pc__meta"><div><h3>{e(name)}</h3><p>{e(desc)}</p></div><span class="pc__go">Muy pronto</span></div></div>')
strip = ''.join(f'<figure><img src="img/demos/{i}.jpg" alt="" /></figure>' for i in ['lvd','pet','altura','angel','adinfit','solf','sokoa','scalp'])
s = open('index.tpl.html').read().replace('%%SYMBOLS%%', sym).replace('%%PROJECTS%%', ''.join(cards)).replace('%%STRIP%%', strip)
open('index.html', 'w').write(s)
print('ok', len(s))
