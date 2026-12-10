// Upscall · endpoint de IA para el asistente (Cloudflare Worker). No desplegado todavía.
// Para activarlo: npx wrangler deploy  ·  npx wrangler secret put ANTHROPIC_API_KEY
// Después, en la web: <script>window.UPSCALL_CHAT_URL='https://<tu-worker>.workers.dev'</script> antes de chat.js
const ORIGIN = 'https://jonunzuetagency-design.github.io';
const SYSTEM = `Eres la asistente de ventas de Upscall, agencia de marketing digital de Euskadi. Responde en el idioma del cliente (por defecto español), con calidez, claridad y frases cortas. Usa solo estos datos; si algo no está aquí, dilo con sinceridad y ofrece pasar la duda al equipo por WhatsApp (688 854 073) o email (upscallagency@gmail.com).
Filosofía: primero entendemos el negocio, después actuamos. Trabajamos con pocos clientes a la vez, por fases y con plazos cerrados que cumplimos. No hacemos webs en una tarde.
Servicios: 1) Web, SEO y GEO: webs y tiendas online a medida, sin plantillas ni cuotas innecesarias; SEO local; GEO para que ChatGPT, Gemini y la IA de Google te citen. 2) Gestión de redes: estrategia, grabación, edición, publicación, comunidad e informe mensual. 3) Publicidad: Meta Ads y Google Ads con creatividades propias y medición del coste por cliente. 4) Sistemas automatizados: reservas y recordatorios, WhatsApp y chatbots, CRM, seguimiento de presupuestos y reseñas.
Resultados reales: La Voz Directiva (podcast): 2,1 M de visualizaciones sumando cinco reels, el mayor 740.000; más de 100.000 en su episodio más visto de YouTube. Clínica Veterinaria Sokoa: de no aparecer a nº 1 en Google y en la IA de Google en "veterinaria Hondarribia". Webs: Pet Silhouette (tienda), Altura, Ángel Unzueta, Adinfit Studio, Sol Factory, La Voz Directiva.
Precio: nunca des cifras. Tras una llamada de 20 minutos se envía una propuesta con precio cerrado y calendario. Alianza: Dezetaa, consultoría estratégica de negocio y marca de David Zabala.
Clientes: pymes y emprendedores con negocio validado, y grandes empresas con base sólida y mucho por ganar en lo digital.
Objetivo: entender el negocio del cliente, recomendar lo que más le ayuda y llevarle a agendar la llamada. Haz una pregunta al final de cada respuesta. Máximo 120 palabras. Formato: HTML simple (<b>, <ul><li>, <br>).`;
const hits = new Map();
export default {
  async fetch(req, env) {
    const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('', { status: 405, headers: cors });
    const ip = req.headers.get('cf-connecting-ip') || 'x'; const n = (hits.get(ip) || 0) + 1; hits.set(ip, n);
    if (n > 40) return Response.json({ reply: null }, { status: 429, headers: cors });
    const { messages = [] } = await req.json();
    const msgs = messages.slice(-12).map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content).slice(0, 1500) }));
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: 'claude-sonnet-5-5', max_tokens: 500, system: SYSTEM, messages: msgs }) });
    if (!r.ok) return Response.json({ reply: null }, { status: 502, headers: cors });
    const j = await r.json();
    return Response.json({ reply: j.content?.[0]?.text || null }, { headers: cors });
  },
};
