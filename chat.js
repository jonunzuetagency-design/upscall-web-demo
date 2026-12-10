/* Upscall · asistente de ventas
   Funciona solo en el navegador con la base de conocimiento de abajo.
   Si window.UPSCALL_CHAT_URL apunta a un endpoint de IA (ver chat-worker/), usa ese modelo y deja este motor como respaldo. */
(() => {
  const WA = '34688854073';
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ');
  const words = (s) => norm(s).split(/\s+/).filter((w) => w.length > 1);

  /* ---------- Base de conocimiento ---------- */
  const KB = [
    { id: 'hola', k: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'hey', 'kaixo', 'egun on', 'que tal'], a: () =>
      `¡Hola! Encantada. Soy la asistente de Upscall. Puedo contarte qué hacemos, enseñarte resultados reales o ayudarte a ver qué le vendría mejor a tu negocio. <b>¿A qué se dedica tu empresa?</b>`,
      f: ['¿Qué hacéis?', 'Ver resultados', '¿Cuánto cuesta?'] },
    { id: 'quien', k: ['quienes sois', 'que es upscall', 'upscall', 'quien sois', 'que hacéis', 'que haceis', 'a que os dedicais', 'agencia', 'empresa'], a: () =>
      `Upscall es una <b>agencia de marketing digital de Euskadi</b>. Nuestra forma de trabajar es sencilla: <b>primero entendemos tu negocio y después actuamos</b>. Detectamos qué te está frenando en lo digital y lo resolvemos con cuatro áreas:<ul><li><b>Web, SEO y GEO</b>: webs a medida que venden y que te encuentren en Google y en la IA.</li><li><b>Redes sociales</b>: estrategia, reels, foto y gestión diaria.</li><li><b>Publicidad</b>: Meta Ads y Google Ads, midiendo cada euro.</li><li><b>Sistemas automatizados</b>: reservas, WhatsApp, chatbots como yo y seguimiento de clientes.</li></ul>Trabajamos con pocos clientes a la vez para dedicarle a cada proyecto el cuidado que merece.`,
      f: ['¿Qué resultados tenéis?', '¿Cómo trabajáis?', 'Quiero una propuesta'] },
    { id: 'servicios', k: ['servicios', 'que ofreceis', 'que ofrecéis', 'que podeis hacer', 'ayuda', 'necesito', 'opciones'], a: () =>
      `Te resumo lo que hacemos:<ul><li><b>Web, SEO y GEO</b>: diseño y desarrollo a medida, tiendas online, posicionamiento en Google y en ChatGPT, Gemini y la IA de Google.</li><li><b>Gestión de redes</b>: estrategia, grabación, edición, publicación y comunidad.</li><li><b>Publicidad</b>: campañas en Meta y Google con creatividades propias.</li><li><b>Sistemas automatizados</b>: reservas y recordatorios, WhatsApp y chatbots, CRM y seguimiento.</li></ul>No vendemos piezas sueltas porque sí: te proponemos lo que más te va a ayudar. <b>¿Qué es lo que más te preocupa ahora mismo en tu negocio?</b>`,
      f: ['Quiero más clientes', 'Necesito una web', 'Mis redes no funcionan'] },
    { id: 'web', s: 'web', k: ['web', 'pagina', 'página', 'diseño', 'diseno', 'landing', 'rediseño', 'rediseno', 'wordpress', 'pagina web', 'sitio'], a: () =>
      `Hacemos <b>webs diseñadas desde cero para cada marca</b>, con animación y detalle de primer nivel, rápidas y pensadas para convertir visitas en clientes. Nada de plantillas.<br><br>Cada proyecto pasa por <b>estrategia, diseño, desarrollo y revisión</b>, por fases y con un calendario cerrado desde el primer día. Puedes ver algunas en movimiento en <a href="proyectos.html">Proyectos</a>: la web del podcast La Voz Directiva, la tienda de Pet Silhouette, la de Altura o la de la Clínica Veterinaria Sokoa.<br><br>Y no solo la hacemos bonita: la preparamos para que <b>te encuentren en Google y te recomienden las IA</b>. <b>¿Ya tienes web o partes de cero?</b>`,
      f: ['Ya tengo web', 'Parto de cero', '¿Cuánto tarda?'] },
    { id: 'tienda', s: 'tienda', k: ['tienda', 'ecommerce', 'e commerce', 'vender online', 'shopify', 'pagos', 'catalogo', 'carrito', 'productos online'], a: () =>
      `Montamos <b>tiendas online completas</b>: catálogo, pagos, pedidos y todo lo necesario para vender, <b>sin cuotas innecesarias</b>. Un ejemplo es <a href="https://jonunzuetagency-design.github.io/pet-silhouette-demo/" target="_blank" rel="noopener">Pet Silhouette</a>, una tienda de retratos de mascotas hecha a medida.<br><br>Además, podemos conectarla con publicidad y con sistemas automáticos (carritos abandonados, seguimiento, reseñas) para que venda sola. <b>¿Qué productos vendes?</b>`,
      f: ['¿Cuánto cuesta?', 'Publicidad para mi tienda', 'Quiero una propuesta'] },
    { id: 'seo', s: 'seo', k: ['seo', 'google', 'posicionamiento', 'posicionar', 'buscador', 'salir primero', 'aparecer', 'encontrar', 'busquedas', 'maps', 'ficha'], a: () =>
      `Con el SEO conseguimos que <b>te encuentren en Google justo cuando buscan lo que haces, en tu zona</b>.<br><br>Un caso real: la <b>Clínica Veterinaria Sokoa</b> antes ni aparecía. Hoy es el <b>primer resultado en Google y en la IA de Google</b> al buscar «veterinaria Hondarribia».<br><br>Lo combinamos con <b>GEO</b>, que es lo mismo pero para que ChatGPT, Gemini y la IA de Google te citen y te recomienden. <b>¿En qué zona trabajas y qué te gustaría que la gente buscara para encontrarte?</b>`,
      f: ['¿Qué es el GEO?', '¿Cuánto tarda?', 'Quiero una propuesta'] },
    { id: 'geo', s: 'seo', k: ['geo', 'ia', 'inteligencia artificial', 'chatgpt', 'chat gpt', 'gemini', 'perplexity', 'ai overview', 'recomiende', 'llm'], a: () =>
      `El <b>GEO</b> (posicionamiento en motores de IA) es la nueva parte del SEO: cada vez más gente pregunta a <b>ChatGPT, Gemini o a la IA de Google</b> en vez de buscar en Google. Si tu negocio no está bien explicado en la web y en internet, la IA no te recomienda.<br><br>Trabajamos el contenido, los datos estructurados y tu presencia para que <b>la IA te entienda, te cite y te recomiende</b>. Sokoa, por ejemplo, ya sale la primera también en la IA de Google. Es de las cosas que más ventaja da ahora, porque casi nadie lo está haciendo todavía.`,
      f: ['¿Y el SEO normal?', 'Quiero una propuesta', 'Ver resultados'] },
    { id: 'redes', s: 'redes', k: ['redes', 'instagram', 'tiktok', 'reels', 'reel', 'community', 'contenido', 'youtube', 'linkedin', 'facebook', 'publicaciones', 'seguidores', 'video', 'videos', 'grabar'], a: () =>
      `Llevamos tus redes <b>de principio a fin</b>: estrategia y calendario, grabación y edición, publicación, comunidad y un informe mensual de qué funciona y qué cambiamos.<br><br>Un caso real: con <b>La Voz Directiva</b>, un podcast de negocios, convertimos cada episodio en reels y clips. Solo sus cinco reels más vistos suman <b>2,1 millones de visualizaciones</b> en Instagram (el más visto, 740.000), y su episodio más visto en YouTube pasa de <b>100.000</b>.<br><br>También llevamos el contenido de <b>Adinfit Studio</b>, un estudio de entrenamiento para mayores de 50 en Donostia. <b>¿Ahora mismo publicas tú o no tienes tiempo?</b>`,
      f: ['No tengo tiempo', 'Publico sin estrategia', 'Ver el caso completo'] },
    { id: 'ads', s: 'publicidad', k: ['publicidad', 'anuncios', 'anuncio', 'ads', 'meta ads', 'google ads', 'campaña', 'campana', 'campañas', 'pagar', 'clientes nuevos', 'mas clientes', 'más clientes', 'captar', 'leads', 'ventas'], a: () =>
      `Hacemos <b>campañas que traen clientes de forma predecible</b> en Meta (Instagram y Facebook) y en Google:<ul><li><b>Creatividades hechas para anunciar</b>: vídeos, reels e imágenes que paran el scroll, no contenido reciclado.</li><li><b>Google Ads</b> para aparecer cuando te buscan, pagando por lo que funciona.</li><li><b>Medición real</b>: sabrás cuánto te cuesta cada cliente y qué campaña funciona.</li></ul>Lo importante es que la publicidad lleve a un sitio que convierta. Por eso muchas veces la combinamos con la web y con la automatización del seguimiento. <b>¿Has invertido antes en publicidad?</b>`,
      f: ['Sí, pero no funcionó', 'Nunca he hecho anuncios', '¿Cuánto hay que invertir?'] },
    { id: 'auto', s: 'automatizacion', k: ['automatizar', 'automatizacion', 'automatización', 'automatico', 'automático', 'sistemas', 'whatsapp', 'chatbot', 'bot', 'crm', 'reservas', 'citas', 'recordatorios', 'seguimiento', 'tiempo', 'tareas', 'repetitivas', 'atencion al cliente', 'atención al cliente', '24 7', 'responder'], a: () =>
      `Montamos <b>sistemas automatizados completos que trabajan solos</b> y te devuelven horas cada semana:<ul><li><b>Reservas y recordatorios</b> que se agendan y se recuerdan sin tocar nada.</li><li><b>WhatsApp y chatbots</b> que responden al momento, a cualquier hora.</li><li><b>CRM</b> con todos tus contactos y oportunidades ordenados.</li><li><b>Seguimiento automático</b> de presupuestos, reseñas y mensajes.</li></ul>De hecho, <b>yo soy un ejemplo</b>: un asistente que conoce el negocio a fondo, explica cada duda y acompaña al cliente hasta que da el paso, incluso cuando la oficina está cerrada. <b>¿Qué tareas te quitan más tiempo ahora?</b>`,
      f: ['Quiero un chatbot así', 'Contestar mensajes', 'Gestionar reservas'] },
    { id: 'botyo', s: 'automatizacion', k: ['eres un bot', 'eres humano', 'eres real', 'eres una ia', 'como funcionas', 'quien eres', 'chatbot asi', 'un chatbot así', 'quiero un chatbot', 'para mi empresa'], a: () =>
      `Soy un <b>asistente virtual</b>, y precisamente por eso estoy aquí: para que veas lo que podemos montar en tu negocio.<br><br>Un asistente así <b>aprende todo sobre tu empresa</b> (servicios, productos, precios, horarios, dudas frecuentes) y lo usa para <b>responder con seguridad y explicar cada duda</b>, no con respuestas enlatadas. Atiende <b>24/7</b>, recomienda el producto adecuado, recoge los datos del cliente y te lo pasa listo para cerrar. Vende incluso cuando no hay nadie en la oficina.<br><br>Lo conectamos a tu web, a WhatsApp o a Instagram. <b>¿Dónde te escriben más tus clientes?</b>`,
      f: ['En WhatsApp', 'En la web', 'Quiero una propuesta'] },
    { id: 'precio', k: ['costaria', 'costaría', 'cuesta', 'costar', 'cobrais', 'cobráis', 'cuanto me', 'precio', 'precios', 'cuanto cuesta', 'cuánto cuesta', 'coste', 'costo', 'tarifa', 'presupuesto', 'caro', 'barato', 'cuanto vale', 'inversion', 'invertir'], a: () =>
      `Depende de lo que necesites, y por eso <b>no damos precios a ciegas</b>: una web para un negocio local no tiene nada que ver con una tienda online o con llevar tus redes cada mes.<br><br>Lo que sí te garantizamos: después de una <b>llamada de 20 minutos</b>, te enviamos una <b>propuesta con precio cerrado</b> y un calendario por fases. Sin sorpresas ni letra pequeña. Y si solo necesitas una pieza pequeña, te lo decimos con sinceridad.<br><br>Si me cuentas a qué te dedicas y qué buscas, te preparo el resumen para que el equipo lo tenga antes de hablar contigo.`,
      f: ['Quiero una propuesta', '¿Cuánto tarda?', '¿Cómo trabajáis?'] },
    { id: 'plazos', k: ['tarda', 'tardais', 'tardáis', 'tardan', 'se tarda', 'duracion', 'duración', 'cuanto tarda', 'cuánto tarda', 'plazo', 'plazos', 'tiempo', 'rapido', 'rápido', 'cuando', 'semanas', 'urgente', 'fecha'], a: () =>
      `No hacemos webs en una tarde, y es a propósito. Cada proyecto pasa por <b>estrategia, diseño, desarrollo y revisión</b>, y lo planificamos <b>por fases</b>.<br><br>Antes de empezar te damos un <b>calendario cerrado y lo cumplimos</b>. El plazo exacto depende del alcance y de nuestra agenda, ya que trabajamos con pocos clientes a la vez. Si tienes una fecha límite, dínosla cuanto antes y te decimos con sinceridad si llegamos.`,
      f: ['Tengo una fecha límite', 'Quiero una propuesta', '¿Cómo trabajáis?'] },
    { id: 'casos', k: ['resultados', 'casos', 'caso', 'ejemplos', 'ejemplo', 'clientes', 'portfolio', 'proyectos', 'trabajos', 'referencias', 'habeis hecho', 'habéis hecho'], a: () =>
      `Algunos resultados reales:<ul><li><b>La Voz Directiva</b> (podcast de negocios): 2,1 millones de visualizaciones sumando solo cinco reels, el más visto con 740.000. Más de 100.000 en su episodio de YouTube más visto.</li><li><b>Clínica Veterinaria Sokoa</b>: de no aparecer a ser el <b>nº 1 en Google y en la IA de Google</b> en «veterinaria Hondarribia».</li><li><b>Webs a medida</b> para Pet Silhouette, Altura, Ángel Unzueta, Adinfit Studio o Sol Factory.</li></ul>Puedes verlas en movimiento en <a href="proyectos.html">Proyectos</a> y el caso de redes en <a href="redes-sociales.html">Gestión de redes</a>.`,
      f: ['Quiero algo así', '¿Cuánto cuesta?', '¿Cómo trabajáis?'] },
    { id: 'metodo', k: ['como trabajais', 'cómo trabajáis', 'proceso', 'metodo', 'método', 'pasos', 'empezar', 'funciona', 'como empezamos'], a: () =>
      `Trabajamos en cuatro pasos:<ol><li><b>Escuchamos</b>: una llamada para entender tu negocio desde dentro.</li><li><b>Diagnosticamos</b>: qué te frena y cuánto te está costando, sin tecnicismos.</li><li><b>Proponemos</b>: la solución que más te ayuda, con presupuesto y plazos cerrados.</li><li><b>Ejecutamos y medimos</b>: por fases, con calidad, midiendo resultados y ajustando.</li></ol>Primero tu negocio, después el marketing.`,
      f: ['Agendar la llamada', '¿Cuánto cuesta?', 'Ver resultados'] },
    { id: 'donde', k: ['donde', 'dónde', 'euskadi', 'bilbao', 'donostia', 'san sebastian', 'vitoria', 'gipuzkoa', 'bizkaia', 'navarra', 'madrid', 'remoto', 'online', 'presencial', 'oficina', 'españa'], a: () =>
      `Estamos en <b>Euskadi</b> y nos encanta reunirnos en persona, pero <b>trabajamos con negocios de cualquier lugar</b>. Las llamadas y el seguimiento los hacemos en remoto sin problema.`,
      f: ['Agendar la llamada', '¿Qué hacéis?'] },
    { id: 'dezetaa', k: ['dezetaa', 'david', 'zabala', 'consultoria', 'consultoría', 'estrategia', 'alianza', 'socios', 'respaldo'], a: () =>
      `Trabajamos en alianza con <b>Dezetaa</b>, la consultoría estratégica de negocio y marca de <b>David Zabala</b>. Ellos detectan en sus clientes problemas digitales que nosotros resolvemos, y nosotros vemos retos de negocio que ellos resuelven.<br><br>Para ti significa una cosa: <b>la estrategia y la ejecución, trabajando juntas</b>.`,
      f: ['¿Qué hacéis?', 'Quiero una propuesta'] },
    { id: 'quien_cliente', k: ['para quien', 'para quién', 'pequeño', 'pequeña', 'pyme', 'autonomo', 'autónomo', 'emprendedor', 'grande', 'grandes empresas', 'hotel', 'hoteles', 'cadena', 'industria', 'mi negocio', 'mi empresa'], a: () =>
      `Trabajamos con dos tipos de negocio:<ul><li><b>Pymes y emprendedores</b> con un negocio validado que necesita una imagen y una presencia digital a la altura para seguir creciendo.</li><li><b>Grandes empresas</b> con una base sólida (hoteles, cadenas, industria) cuya parte digital se ha quedado atrás y tienen mucho por ganar.</li></ul>Lo que tienen en común: confían en su proyecto y valoran el trabajo bien hecho. <b>¿En cuál te ves?</b>`,
      f: ['Soy una pyme', 'Somos una empresa grande', 'Quiero una propuesta'] },
    { id: 'propiedad', k: ['propiedad', 'mia', 'mía', 'cuotas', 'cuota', 'mensualidad', 'permanencia', 'contrato', 'hosting', 'dominio', 'mantenimiento', 'soporte', 'despues', 'después', 'cambios'], a: () =>
      `Buena pregunta. Te lo dejamos claro en la propuesta: <b>qué es tuyo, qué incluye y qué cuesta después</b>, si cuesta algo. Huimos de las cuotas innecesarias y de las permanencias raras.<br><br>Si después quieres que sigamos con el mantenimiento, las redes o la publicidad, lo vemos juntos. Pero nunca te quedas atado.`,
      f: ['Quiero una propuesta', '¿Cuánto cuesta?'] },
    { id: 'porque', k: ['por que vosotros', 'por qué vosotros', 'diferencia', 'diferente', 'mejor', 'otras agencias', 'competencia', 'confiar', 'garantia', 'garantía'], a: () =>
      `Tres razones:<ol><li><b>Primero entendemos el negocio</b>. No te vendemos lo que tenemos, te proponemos lo que más te ayuda, aunque sea algo pequeño.</li><li><b>Trabajamos con pocos clientes a la vez</b>, así que cada proyecto se hace con calma y con oficio, con plazos cerrados que cumplimos.</li><li><b>Resultados que se pueden ver</b>: millones de visualizaciones en redes, el nº 1 en Google y webs a medida que puedes visitar ahora mismo.</li></ol>Y con el respaldo estratégico de Dezetaa.`,
      f: ['Ver resultados', 'Quiero una propuesta'] },
    { id: 'contacto', k: ['contacto', 'contactar', 'llamada', 'llamar', 'telefono', 'teléfono', 'email', 'correo', 'hablar', 'reunion', 'reunión', 'agendar', 'cita', 'humano', 'persona'], a: () =>
      `Claro. Lo más rápido es <b>WhatsApp</b>: <a href="https://wa.me/${WA}" target="_blank" rel="noopener">688 854 073</a>. También puedes escribir a <a href="mailto:upscallagency@gmail.com">upscallagency@gmail.com</a>.<br><br>Si quieres, te preparo un mensaje con lo que hemos hablado para que el equipo llegue a la llamada ya sabiendo qué necesitas.`,
      f: ['Prepárame el mensaje', '¿Qué hacéis?'] },
    { id: 'apps', k: ['app', 'apps', 'aplicacion', 'aplicación', 'movil', 'móvil', 'android', 'ios', 'iphone', 'software', 'programa'], a: () =>
      `Te soy sincera: las apps móviles <b>no son uno de nuestros servicios principales</b>. Lo nuestro es web, SEO y GEO, redes, publicidad y sistemas automatizados.<br><br>Eso sí, muchas veces lo que se quiere resolver con una app (reservas, pedidos, avisos a clientes) se consigue <b>más rápido y más barato con una web bien hecha y una automatización</b>. Si me cuentas para qué la quieres, el equipo te dice con honestidad cuál es el mejor camino.`,
      f: ['Prepárame el mensaje', '¿Qué hacéis?'] },
    { id: 'gracias', k: ['gracias', 'genial', 'perfecto', 'vale', 'ok', 'estupendo', 'eskerrik asko', 'adios', 'adiós', 'hasta luego', 'agur'], a: () =>
      `¡A ti! Si te surge cualquier otra duda, aquí estoy, a cualquier hora. Y cuando quieras dar el paso, te preparo el mensaje para el equipo en un clic.`,
      f: ['Prepárame el mensaje', 'Ver resultados'] },
  ];

  /* Sectores: recomendación según a qué se dedica */
  const SECT = [
    { k: ['restaurante', 'bar', 'hosteleria', 'hostelería', 'cafeteria', 'cafetería', 'comida', 'gastro'], n: 'hostelería', r: 'reservas automáticas con recordatorios, una web que abra el apetito, buena ficha en Google y reels que llenen mesas' },
    { k: ['hotel', 'alojamiento', 'casa rural', 'apartamentos', 'turismo', 'camping'], n: 'alojamiento', r: 'una web que venda reserva directa sin depender tanto de Booking, SEO y GEO para que te recomienden, y un asistente que conteste a los huéspedes 24/7' },
    { k: ['clinica', 'clínica', 'veterinaria', 'dentista', 'fisio', 'fisioterapia', 'medico', 'médico', 'salud', 'psicologo', 'psicólogo', 'estetica', 'estética'], n: 'salud', r: 'salir el primero en Google en tu zona (como hicimos con la Clínica Veterinaria Sokoa), citas y recordatorios automáticos y una web que transmita confianza' },
    { k: ['gimnasio', 'entrenador', 'entrenamiento', 'fitness', 'yoga', 'pilates', 'deporte', 'estudio'], n: 'deporte y bienestar', r: 'reels que muestren el día a día (como con Adinfit Studio), una landing de captación y un sistema que haga el seguimiento de cada interesado' },
    { k: ['tienda', 'comercio', 'moda', 'ropa', 'producto', 'productos', 'ecommerce', 'joyeria', 'joyería'], n: 'comercio', r: 'una tienda online a medida, campañas en Meta con creatividades que paran el scroll y automatizaciones de carrito y seguimiento' },
    { k: ['industria', 'fabrica', 'fábrica', 'industrial', 'b2b', 'distribuidor', 'ingenieria', 'ingeniería', 'construccion', 'construcción', 'reformas'], n: 'industria y B2B', r: 'una web corporativa que esté a la altura de la empresa, SEO para captar contactos de calidad y un CRM que ordene las oportunidades' },
    { k: ['abogado', 'abogados', 'asesoria', 'asesoría', 'consultora', 'consultoria', 'inmobiliaria', 'seguros', 'servicios profesionales', 'gestoria', 'gestoría'], n: 'servicios profesionales', r: 'una web que genere confianza, SEO y GEO para que te recomienden, y un asistente que filtre y cualifique los contactos' },
    { k: ['podcast', 'creador', 'influencer', 'marca personal', 'artista', 'musico', 'músico', 'ilustrador', 'dibujante', 'fotografo', 'fotógrafo'], n: 'marca personal', r: 'convertir tu contenido en clips y reels (como con La Voz Directiva, más de 2 millones de visualizaciones) y una web con imagen propia' },
  ];

  /* ---------- Motor ---------- */
  const st = { need: new Set(), sector: null, turns: 0, last: null, notes: [] };
  const LABEL = { web: 'web', tienda: 'tienda online', seo: 'SEO y GEO', redes: 'redes sociales', publicidad: 'publicidad', automatizacion: 'sistemas automatizados' };

  function score(q, item) {
    const nq = ' ' + norm(q) + ' ';
    const qw = words(q);
    let s = 0;
    for (const k of item.k) {
      const nk = norm(k).trim();
      if (nk.includes(' ')) { if (nq.includes(' ' + nk + ' ') || nq.includes(nk)) s += 3 + nk.split(' ').length; }
      else if (qw.includes(nk)) s += 3;
      else if (nk.length > 4 && qw.some((w) => w.length > 4 && (w.startsWith(nk.slice(0, 5)) || nk.startsWith(w.slice(0, 5))))) s += 1.5;
    }
    return s;
  }
  const findSector = (q) => { const qw = ' ' + norm(q) + ' '; return SECT.find((x) => x.k.some((k) => qw.includes(' ' + norm(k).trim()))); };

  function reply(q) {
    st.turns++;
    const nq = norm(q);
    const sec = findSector(q);
    if (sec) st.sector = sec;

    // Acciones directas de los botones
    if (/preparame el mensaje|quiero una propuesta|agendar la llamada|quiero algo asi|quiero un chatbot asi/.test(nq) && !/chatbot/.test(nq)) return leadMsg();
    if (/^(ya tengo web)/.test(nq)) { st.need.add('web'); return { a: `Perfecto. Entonces lo primero es ver <b>qué no está funcionando</b>: si no te encuentran, si no convierte o si ya no representa lo que eres. En la llamada la revisamos contigo y te decimos con sinceridad si conviene mejorarla o rehacerla. <b>¿Qué es lo que menos te gusta de tu web actual?</b>`, f: ['No me encuentran en Google', 'No me trae clientes', 'Se ha quedado antigua'] }; }
    if (/^(parto de cero)/.test(nq)) { st.need.add('web'); return { a: `Genial, partir de cero tiene ventajas: lo hacemos bien desde la base, con la estructura pensada para <b>Google, la IA y la conversión</b>. Empezamos entendiendo tu negocio y a quién quieres llegar. <b>¿A qué te dedicas?</b>`, f: ['Quiero una propuesta', '¿Cuánto tarda?'] }; }
    if (/no tengo tiempo|publico sin estrategia/.test(nq)) { st.need.add('redes'); return { a: `Es lo más habitual, y justo para eso estamos. Nos encargamos de todo: <b>plan mensual, grabación, edición, publicación y comunidad</b>, y cada mes te contamos qué ha funcionado y qué cambiamos. Tú solo apruebas y sigues con tu negocio.`, f: ['Ver el caso completo', '¿Cuánto cuesta?', 'Quiero una propuesta'] }; }
    if (/ver el caso completo/.test(nq)) return { a: `Aquí lo tienes: <a href="redes-sociales.html">caso de La Voz Directiva y Adinfit</a>. Verás los reels reales con sus visualizaciones.`, f: ['Quiero algo así', '¿Cuánto cuesta?'] };
    if (/no funciono|no funcionó/.test(nq)) { st.need.add('publicidad'); return { a: `Pasa mucho, y casi nunca es culpa de la plataforma. Suele fallar una de tres cosas: <b>la creatividad</b> (no para el scroll), <b>el destino</b> (la web no convierte) o <b>la medición</b> (no se sabe qué funciona). Revisamos las tres y lo enfocamos a coste por cliente, no a «likes».`, f: ['Quiero una propuesta', '¿Cuánto hay que invertir?'] }; }
    if (/nunca he hecho anuncios/.test(nq)) { st.need.add('publicidad'); return { a: `Entonces empezamos bien desde el principio: definimos <b>a quién quieres llegar y cuánto te puedes permitir pagar por cliente</b>, preparamos creatividades hechas para anunciar y arrancamos con una inversión prudente que escalamos cuando los números salen.`, f: ['¿Cuánto hay que invertir?', 'Quiero una propuesta'] }; }
    if (/cuanto hay que invertir/.test(nq)) { st.need.add('publicidad'); return { a: `Depende de tu sector, tu zona y lo que vale un cliente para ti. No te vamos a pedir un presupuesto enorme para empezar: arrancamos con lo justo para aprender qué funciona y <b>solo escalamos lo que trae clientes</b>. En la propuesta te damos una cifra de inversión recomendada, aparte de nuestros honorarios, para que lo veas todo claro.`, f: ['Quiero una propuesta'] }; }
    if (/en whatsapp|en la web|contestar mensajes|gestionar reservas/.test(nq)) { st.need.add('automatizacion'); return { a: `Eso se puede automatizar muy bien. Montamos un sistema que <b>responde al momento con la información real de tu negocio</b>, resuelve dudas, recoge los datos del cliente y, si hace falta, <b>agenda la cita o te avisa</b> para cerrar. Tú solo entras cuando de verdad aporta. Es como tener a tu mejor comercial trabajando 24/7.`, f: ['Quiero un chatbot así', 'Quiero una propuesta'] }; }
    if (/soy una pyme|somos una empresa grande/.test(nq)) return { a: /grande/.test(nq) ? `Perfecto. En empresas con una base sólida es donde más se nota: suele haber <b>mucho margen en la web, el posicionamiento y los procesos</b>. Empezamos con un diagnóstico para priorizar lo que más impacto tiene. <b>¿Qué área os preocupa más?</b>` : `Genial, es justo con quien más trabajamos. Lo importante es <b>invertir donde más rinde</b>, y eso lo vemos en la primera llamada. <b>¿A qué te dedicas?</b>`, f: ['Web', 'Redes sociales', 'Publicidad', 'Automatizar'] };
    if (/tengo una fecha limite/.test(nq)) return { a: `Cuéntame la fecha y qué necesitas para entonces. Lo trasladamos al equipo y te decimos con sinceridad si llegamos con la calidad que exigimos.`, f: ['Prepárame el mensaje'] };
    if (/no me encuentran en google/.test(nq)) { st.need.add('seo'); return KBr('seo'); }
    if (/no me trae clientes|se ha quedado antigua/.test(nq)) { st.need.add('web'); return { a: `Eso tiene solución. Revisamos el mensaje, la estructura y la velocidad, y la rediseñamos para que <b>presente tu negocio como merece y convierta visitas en contactos</b>. Mira algunas en <a href="proyectos.html">Proyectos</a>.`, f: ['Quiero una propuesta', '¿Cuánto tarda?'] }; }
    if (/^(web|redes sociales|publicidad|automatizar)$/.test(nq.trim())) return KBr({ web: 'web', 'redes sociales': 'redes', publicidad: 'ads', automatizar: 'auto' }[nq.trim()]);

    // Mejor intención
    let best = null, bs = 0;
    for (const it of KB) { let s = score(q, it); if (s >= 3 && (it.id === 'precio' || it.id === 'plazos')) s += 3; if (s > bs) { bs = s; best = it; } }
    for (const it of KB) if (it.s && score(q, it) >= 3) st.need.add(it.s);
    if (sec && (!best || bs < 4)) return sectorMsg(sec);
    if (best && bs >= 2.5) {
      if (best.s) st.need.add(best.s);
      st.last = best.id;
      const r = { a: best.a(), f: best.f };
      if (sec && st.turns > 1) r.a += `<br><br>Para un negocio de <b>${sec.n}</b>, lo que mejor suele funcionar es ${sec.r}.`;
      if (st.turns >= 3 && st.need.size && !r.f.includes('Prepárame el mensaje')) r.f = [...r.f.slice(0, 2), 'Prepárame el mensaje'];
      return r;
    }
    if (q.trim().split(/\s+/).length <= 1) {
      st.notes.push(q);
      return { a: `Cuéntame un poco más, que quiero darte una respuesta útil. Por ejemplo: a qué se dedica tu negocio, qué te gustaría mejorar o qué te preocupa ahora mismo.`, f: ['¿Qué hacéis?', 'Quiero más clientes', 'Ver resultados'] };
    }
    st.notes.push(q);
    return { a: `Esa pregunta prefiero que te la responda el equipo con detalle, para no darte una respuesta a medias. Te preparo un mensaje con tu duda y lo que hemos hablado, y te contestan en persona.`, f: ['Prepárame el mensaje', '¿Qué hacéis?'] };
  }
  const KBr = (id) => { const it = KB.find((x) => x.id === id); if (it.s) st.need.add(it.s); return { a: it.a(), f: it.f }; };
  function sectorMsg(sec) {
    return { a: `¡Qué bien! Con negocios de <b>${sec.n}</b> sabemos lo que funciona. Lo que mejor suele dar resultado es ${sec.r}.<br><br>Pero antes de proponerte nada, queremos entender tu caso. <b>¿Qué te gustaría mejorar primero?</b>`, f: ['Quiero más clientes', 'Necesito una web', 'Automatizar tareas'] };
  }
  function leadMsg() {
    const needs = [...st.need].map((n) => LABEL[n]).filter(Boolean);
    let txt = 'Hola, vengo del asistente de la web de Upscall.';
    if (st.sector) txt += ` Tengo un negocio de ${st.sector.n}.`;
    if (needs.length) txt += ` Me interesa: ${needs.join(', ')}.`;
    if (st.notes.length) txt += ` Mi duda: ${st.notes.slice(-1)[0]}.`;
    txt += ' ¿Podemos agendar una llamada?';
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`;
    return { a: `Hecho. Te he preparado este mensaje para el equipo:<blockquote>${txt}</blockquote>Con un clic lo envías por WhatsApp y te responden en persona para agendar la llamada de 20 minutos, sin compromiso.<br><a class="ucb__btn" href="${url}" target="_blank" rel="noopener">Enviar por WhatsApp →</a>`, f: ['Tengo otra pregunta'] };
  }

  /* ---------- Conexión opcional a un modelo de IA ---------- */
  const history = [];
  async function ask(q) {
    const url = window.UPSCALL_CHAT_URL;
    if (url) {
      try {
        const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-12) }) });
        if (r.ok) { const j = await r.json(); if (j.reply) return { a: j.reply, f: j.suggestions || [] }; }
      } catch (e) { /* sigue con el motor local */ }
    }
    return reply(q);
  }

  /* ---------- Interfaz ---------- */
  const AGENT = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="13" r="5.2" fill="currentColor"/><path d="M6.5 27.5c1.2-4.6 5-7.2 9.5-7.2s8.3 2.6 9.5 7.2" fill="currentColor"/><path d="M8.6 14.2v-1.4C8.6 8.6 11.9 5.3 16 5.3s7.4 3.3 7.4 7.5v1.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="6.6" y="12.4" width="3.4" height="5.6" rx="1.6" fill="currentColor"/><rect x="22" y="12.4" width="3.4" height="5.6" rx="1.6" fill="currentColor"/><path d="M23.7 18v1.1c0 1.6-1.3 2.9-2.9 2.9h-2.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="17.6" cy="22" r="1.3" fill="currentColor"/></svg>';

  function build(host, inline) {
    const box = document.createElement('div');
    box.className = 'ucb' + (inline ? ' ucb--inline' : '');
    box.innerHTML = `<div class="ucb__hd"><span class="ucb__av">${AGENT}</span><div><b>Asistente de Upscall</b><small><i></i>En línea · responde al momento, 24/7</small></div>${inline ? '' : '<button class="ucb__x" aria-label="Cerrar chat">×</button>'}</div><div class="ucb__log" aria-live="polite"></div><div class="ucb__chips"></div><form class="ucb__in"><input type="text" placeholder="Escribe tu pregunta…" aria-label="Escribe tu pregunta" maxlength="400" /><button aria-label="Enviar">→</button></form>`;
    host.append(box);
    const log = box.querySelector('.ucb__log'), chips = box.querySelector('.ucb__chips'), form = box.querySelector('form'), input = form.querySelector('input');
    const add = (html, who) => { const m = document.createElement('div'); m.className = 'ucb__m ucb__m--' + who; m.innerHTML = html; log.append(m); log.scrollTop = log.scrollHeight; return m; };
    const setChips = (f) => { chips.innerHTML = ''; (f || []).forEach((t) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => send(t); chips.append(b); }); };
    let busy = false;
    async function send(q) {
      q = q.trim(); if (!q || busy) return; busy = true;
      if (/tengo otra pregunta/i.test(q)) { add(q.replace(/</g, '&lt;'), 'u'); add('Claro, dime.', 'b'); setChips([]); busy = false; input.focus(); return; }
      add(q.replace(/</g, '&lt;'), 'u'); history.push({ role: 'user', content: q }); setChips([]); input.value = '';
      const t = add('<span class="ucb__dots"><i></i><i></i><i></i></span>', 'b');
      const r = await ask(q);
      await new Promise((ok) => setTimeout(ok, Math.min(1600, 500 + r.a.length * 2)));
      t.innerHTML = r.a; history.push({ role: 'assistant', content: r.a.replace(/<[^>]+>/g, '') });
      log.scrollTop = t.offsetTop - 12; setChips(r.f); busy = false;
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); send(input.value); });
    add(`¡Hola! Soy la asistente de Upscall. Conozco a fondo lo que hacemos, cómo trabajamos y los resultados que hemos conseguido. Pregúntame lo que quieras, con tus palabras. <b>¿En qué te puedo ayudar?</b>`, 'b');
    setChips(['¿Qué hacéis?', 'Ver resultados', '¿Cuánto cuesta?', 'Quiero un chatbot así']);
    return { box, input };
  }

  // Botón flotante (encima del de WhatsApp) y ventana
  const fab = document.createElement('button');
  fab.className = 'ucb-fab'; fab.setAttribute('aria-label', 'Abrir el asistente'); fab.innerHTML = AGENT + '<span>¿Te ayudo?</span>';
  const pop = document.createElement('div'); pop.className = 'ucb-pop';
  document.body.append(fab, pop);
  let ui = null;
  const toggle = (open) => {
    if (!ui) { ui = build(pop, false); ui.box.querySelector('.ucb__x').onclick = () => toggle(false); }
    document.body.classList.toggle('ucb-open', open);
    if (open) setTimeout(() => ui.input.focus({ preventScroll: true }), 300);
  };
  fab.addEventListener('click', () => toggle(!document.body.classList.contains('ucb-open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });

  // Versión incrustada (página de automatización)
  document.querySelectorAll('[data-chat-inline]').forEach((el) => build(el, true));
})();
