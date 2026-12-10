/* Upscall · demo web — animaciones con GSAP + Lenis */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
gsap.registerPlugin(ScrollTrigger);

/* Scroll suave (solo ratón) */
let lenis = null;
if (fine && !reduced && window.Lenis) {
  lenis = new Lenis({ duration: 1.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const goTo = (el) => (lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }));

/* Enlaces internos y menú móvil */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const t = $(a.getAttribute('href'));
  if (!t) return;
  e.preventDefault();
  document.body.classList.remove('menu-open');
  goTo(t);
  if (a.dataset.s) { const sv = $(`.sv[data-i="${a.dataset.s}"]`); setTimeout(() => { sv.classList.add('flash'); setTimeout(() => sv.classList.remove('flash'), 1600); }, 900); }
});
$('.burger').addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  $('.burger').setAttribute('aria-expanded', open);
});

/* Cabecera */
const hdr = $('.hdr');
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => {
  const y = s.scroll();
  hdr.classList.toggle('is-s', y > 30);
  hdr.classList.toggle('is-h', s.direction === 1 && y > 600 && !document.body.classList.contains('menu-open'));
} });

/* Filtros de proyectos */
$$('.filters button').forEach((b) => b.addEventListener('click', () => {
  $$('.filters button').forEach((x) => x.classList.toggle('on', x === b));
  $$('.pc').forEach((c) => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.f !== b.dataset.f));
  ScrollTrigger.refresh();
}));

/* Cursor «Ver demo» sobre proyectos */
if (fine && !reduced) {
  const cur = $('.cursor');
  const x = gsap.quickTo(cur, 'x', { duration: 0.45, ease: 'power3' });
  const y = gsap.quickTo(cur, 'y', { duration: 0.45, ease: 'power3' });
  addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); });
  $$('.pc').forEach((c) => {
    c.addEventListener('pointerenter', () => gsap.to(cur, { scale: 1, duration: 0.4, ease: 'back.out(2)' }));
    c.addEventListener('pointerleave', () => gsap.to(cur, { scale: 0, duration: 0.3 }));
  });
}

/* Manifiesto palabra a palabra */
const mt = $('[data-words]');
const wrapWords = (node) => {
  [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((w) => {
        if (!w.trim()) return frag.append(w);
        const s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.append(s);
      });
      n.replaceWith(frag);
    } else wrapWords(n);
  });
};
wrapWords(mt);

if (reduced) {
  $$('.w').forEach((w) => (w.style.opacity = 1));
} else {
  /* Entrada del hero */
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__t .ln > span', { yPercent: 110, duration: 1.3, stagger: 0.1 })
    .from('.hero__eb', { opacity: 0, y: 10, duration: 0.8 }, 0.2)
    .from('.hero__u', { opacity: 0, scale: 0.92, rotate: -4, duration: 2, transformOrigin: '60% 40%' }, 0)
    .from(['.hero__sub', '.hero__cta > *'], { opacity: 0, y: 20, duration: 1, stagger: 0.08 }, 0.5)
    .from('.chip, .chips__l', { opacity: 0, y: 14, duration: 0.8, stagger: 0.05 }, 0.7)
    .from('.hero__strip', { opacity: 0, y: 40, duration: 1.4 }, 0.8);

  /* Cinta de proyectos del hero: avanza sola y acelera con el scroll */
  const loop = gsap.to('.hero__track', { xPercent: -50, duration: 60, ease: 'none', repeat: -1 });
  const ts = gsap.quickTo(loop, 'timeScale', { duration: 0.5 });
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: (s) => ts(1 + Math.min(Math.abs(s.getVelocity()) / 400, 5)) });
  gsap.to('.hero__u', { yPercent: 18, rotate: 4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* Manifiesto */
  gsap.to('.mani__t .w', { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: '.mani__t', start: 'top 80%', end: 'bottom 50%', scrub: true } });

  /* Titulares y bloques */
  $$('.shead, .ally__in, .faq__in > div:first-child').forEach((el) => gsap.from(el.children, { y: 40, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 82%' } }));

  /* Servicios */
  $$('.sv').forEach((sv) => {
    gsap.from(sv, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: sv, start: 'top 88%' } });
    const v = $('.sv__vis', sv);
    gsap.from(v, { clipPath: 'inset(0 0 0 100% round 16px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: sv, start: 'top 80%' } });
  });
  gsap.from('.v0 span', { scaleX: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.v0', start: 'top 80%' } });
  gsap.from('.v3 span', { scaleY: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.v3', start: 'top 85%' } });

  /* Proyectos: aparición y parallax interno */
  $$('.pc').forEach((c) => {
    gsap.from(c, { y: 70, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 90%' } });
    const img = $('.pc__img img', c);
    if (img) gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* Método */
  gsap.from('.steps li', { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.steps', start: 'top 80%' } });
  gsap.to('.steps__bar span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 40%', scrub: true } });

  /* Para quién y FAQ */
  gsap.from('.wc', { y: 60, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.who__g', start: 'top 85%' } });
  gsap.from('.acc details', { y: 24, opacity: 0, duration: 0.9, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: '.acc', start: 'top 85%' } });

  /* Cierre */
  gsap.from('.cta__t', { yPercent: 30, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.cta', start: 'top 70%' } });
  gsap.from('.cta__u', { yPercent: 20, rotate: -6, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}
addEventListener('load', () => ScrollTrigger.refresh());
