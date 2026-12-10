/* Spot de publicidad: texto cinético sincronizado con el vídeo */
(() => {
  const CUES = [[0, 'a'], [1.05, 'w1'], [2.55, 'w2'], [4.05, 'w3'], [6.05, 'w4'], [7.6, 'end']];
  document.querySelectorAll('[data-spot]').forEach((box) => {
    const v = box.querySelector('video'); let cur = '';
    const tick = () => {
      const t = v.currentTime; let k = 'a';
      for (const [c, n] of CUES) if (t >= c) k = n;
      if (k !== cur) { cur = k; box.dataset.k = k; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
})();
