/* Agente de llamadas: demo interactiva de un restaurante ficticio */
(() => {
  const host = document.querySelector('[data-phone]');
  if (!host) return;
  const NAME = 'Restaurante Itsasondo';
  host.innerHTML = `
  <div class="ph">
    <div class="ph__notch"></div>
    <div class="ph__scr">
      <div class="ph__top"><span>9:41</span><span class="ph__ic">●●● ▮</span></div>
      <div class="ph__idle">
        <div class="ph__av">IT</div>
        <b>${NAME}</b>
        <small>Restaurante ficticio · demo</small>
        <button class="ph__call" type="button" aria-label="Llamar"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></button>
        <span class="ph__hint">Pulsa para llamar. Activa el sonido 🔊</span>
      </div>
      <div class="ph__live">
        <div class="ph__who"><small>Llamada en curso · <i class="ph__t">00:00</i></small><b>${NAME}</b><span class="ph__ag">Agente de voz IA</span></div>
        <div class="ph__wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <p class="ph__sub" aria-live="polite"></p>
        <div class="ph__pad">${['1','2','3','4','5','6','7','8','9','*','0','#'].map((k) => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div>
        <button class="ph__end" type="button" aria-label="Colgar"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 9c-1.6 0-3.15.25-4.6.72v3.1a1 1 0 0 1-.56.9c-.98.49-1.87 1.12-2.66 1.85a1 1 0 0 1-1.41-.02L.29 13.08a1 1 0 0 1 0-1.41C3.34 8.77 7.46 7 12 7s8.66 1.77 11.71 4.67a1 1 0 0 1 0 1.41l-2.48 2.48a1 1 0 0 1-1.41.02 11.3 11.3 0 0 0-2.66-1.85 1 1 0 0 1-.56-.9v-3.1A15 15 0 0 0 12 9z"/></svg></button>
      </div>
      <div class="ph__wa"><b>WhatsApp · ${NAME}</b><span class="ph__wat"></span></div>
    </div>
  </div>`;
  const $ = (s) => host.querySelector(s);
  const scr = $('.ph__scr'), sub = $('.ph__sub'), tEl = $('.ph__t'), wa = $('.ph__wa'), wat = $('.ph__wat');
  const audio = new Audio(); audio.preload = 'auto';
  let token = 0;
  const say = (id, txt, next) => {
    const my = ++token; sub.textContent = txt; scr.classList.add('talk');
    const done = () => { if (my !== token) return; scr.classList.remove('talk'); next && next(); };
    audio.pause(); audio.onended = done; audio.onerror = () => setTimeout(done, 900 + txt.length * 45);
    audio.src = `img/voz/${id}.mp3?v=2`; audio.currentTime = 0;
    audio.play().catch(() => setTimeout(done, 900 + txt.length * 45));
  };
  let state = 'idle', timer = null, secs = 0, data = {};
  const pre = (ids) => ids.forEach((id) => { const a = new Audio(); a.preload = 'auto'; a.src = `img/voz/${id}.mp3?v=2`; });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { pre(['menu', 'pax', 'info', 'team']); o.disconnect(); } }, { rootMargin: '300px' }).observe(host);
  const DAYS = { 1: 'hoy', 2: 'mañana', 3: 'el sábado' };
  const HOURS = { 1: '13:30', 2: '14:30', 3: '21:00', 4: '22:00' };
  const menu = () => { state = 'menu'; say('menu', `¡Hola! Has llamado al ${NAME}. Soy su asistente. Si quieres reservar mesa, pulsa 1. Para horarios y dirección, pulsa 2. Y para hablar con el equipo, pulsa 3.`); };
  function key(k) {
    if (state === 'idle' || state === 'done') return;
    host.querySelector(`[data-k="${k}"]`)?.animate([{ transform: 'scale(.88)' }, { transform: 'none' }], 180);
    if (state === 'menu') {
      if (k === '1') { pre(['1','2','3','4','5','6','7','8','9'].map((n) => 'day_' + n)); state = 'pax'; return say('pax', '¡Genial! ¿Para cuántas personas? Marca un número del 1 al 9.'); }
      if (k === '2') return say('info', 'Abrimos de martes a domingo, de 13:00 a 16:00 y de 20:00 a 23:30. Estamos junto al puerto. Si quieres reservar, pulsa 1.');
      if (k === '3') { state = 'done'; return say('team', 'Ahora mismo el equipo está atendiendo en sala. Te dejo apuntado y te llamamos en menos de una hora. Te envío un WhatsApp para que lo tengas. ¡Gracias por llamar!', () => { notify('📞 Te llamamos en menos de una hora. ¡Gracias por llamar!'); setTimeout(hang, 3800); }); }
      return say('err_menu', 'Perdona, no te he entendido. Pulsa 1 para reservar, 2 para horarios o 3 para hablar con el equipo.');
    }
    if (state === 'pax') {
      if (!/[1-9]/.test(k)) return say('err_pax', 'Marca un número del 1 al 9, por favor.');
      data.pax = +k; pre(['hour_1', 'hour_2', 'hour_3']); state = 'day';
      return say(`day_${k}`, `Perfecto, ${k === '1' ? 'una persona' : k + ' personas'}. ¿Qué día te viene bien? Pulsa 1 para hoy, 2 para mañana o 3 para el sábado.`);
    }
    if (state === 'day') {
      if (!DAYS[k]) return say('err_day', 'Pulsa 1 para hoy, 2 para mañana o 3 para el sábado.');
      data.day = DAYS[k]; data.d = k; pre([1, 2, 3, 4].map((h) => `ok_${data.pax}_${k}_${h}`)); state = 'hour';
      return say(`hour_${k}`, `Hay mesa ${data.day}. ¿A qué hora? Pulsa 1 para las 13:30, 2 para las 14:30, 3 para las 21:00 o 4 para las 22:00.`);
    }
    if (state === 'hour') {
      if (!HOURS[k]) return say('err_hour', 'Pulsa 1, 2, 3 o 4 para elegir la hora.');
      data.hour = HOURS[k]; data.h = k; state = 'done';
      return say(`ok_${data.pax}_${data.d}_${data.h}`, `¡Listo! Mesa para ${data.pax === 1 ? 'una persona' : data.pax + ' personas'}, ${data.day} a las ${data.hour}. Te acabo de enviar la confirmación por WhatsApp. ¡Te esperamos!`, () => {
        notify(`✅ Reserva confirmada: ${data.pax} ${data.pax === 1 ? 'persona' : 'personas'}, ${data.day} a las ${data.hour}. Si necesitas cambiarla, responde a este mensaje.`);
        setTimeout(hang, 4200);
      });
    }
  }
  const notify = (t) => { wat.textContent = t; wa.classList.add('on'); };
  function call() {
    audio.src = 'img/voz/menu.mp3?v=2'; audio.play().then(() => audio.pause()).catch(() => {}); // desbloquea el audio en móvil
    scr.classList.add('live'); state = 'ring'; data = {}; secs = 0; tEl.textContent = '00:00'; sub.textContent = 'Llamando…'; wa.classList.remove('on');
    timer = setInterval(() => { secs++; tEl.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`; }, 1000);
    setTimeout(() => { if (state === 'ring') menu(); }, 1200);
  }
  function hang() {
    token++; audio.pause(); clearInterval(timer); state = 'idle';
    scr.classList.remove('live', 'talk'); setTimeout(() => wa.classList.remove('on'), 5000);
  }
  $('.ph__call').addEventListener('click', call);
  $('.ph__end').addEventListener('click', hang);
  host.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => key(b.dataset.k)));
  addEventListener('keydown', (e) => { if (scr.classList.contains('live') && /^[0-9*#]$/.test(e.key)) key(e.key); });
})();
