/* Spot de publicidad (texto cinético) y pausa de vídeos fuera de pantalla para que todo vaya fluido */
(() => {
  // Vídeos en bucle: solo se reproducen cuando se ven
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px' });
  document.querySelectorAll('video[autoplay]').forEach((v) => { v.removeAttribute('autoplay'); io.observe(v); });

  // Texto del spot sincronizado con el vídeo (solo mientras se reproduce)
  const CUES = [[0, 'a'], [1.05, 'w1'], [2.55, 'w2'], [4.05, 'w3'], [6.05, 'w4'], [7.6, 'end']];
  document.querySelectorAll('[data-spot]').forEach((box) => {
    const v = box.querySelector('video'); let cur = '', raf = 0;
    const tick = () => {
      const t = v.currentTime; let k = 'a';
      for (const [c, n] of CUES) if (t >= c) k = n;
      if (k !== cur) { cur = k; box.dataset.k = k; }
      raf = v.paused ? 0 : requestAnimationFrame(tick);
    };
    v.addEventListener('play', () => { if (!raf) raf = requestAnimationFrame(tick); });
  });
})();
