/* Upscall · páginas interiores */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (fine && !reduced && window.Lenis) { lenis = new Lenis({ duration: 1.1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const t = $(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); document.body.classList.remove('menu-open');
  lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' });
});
$('.burger').addEventListener('click', () => $('.burger').setAttribute('aria-expanded', document.body.classList.toggle('menu-open')));
const hdr = $('.hdr');
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => { const y = s.scroll(); hdr.classList.toggle('is-s', y > 30); hdr.classList.toggle('is-h', s.direction === 1 && y > 600 && !document.body.classList.contains('menu-open')); } });
if (!reduced) {
  $$('[data-r]').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  if ($('.scards')) gsap.from('.scard', { y: 60, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.scards', start: 'top 90%' } });
  const pt = $('.pods__track');
  if (pt) { const loop = gsap.to(pt, { xPercent: -50, duration: 50, ease: 'none', repeat: -1 }); pt.addEventListener('pointerenter', () => loop.timeScale(0.2)); pt.addEventListener('pointerleave', () => loop.timeScale(1)); }
  $$('.rc').forEach((c, i) => gsap.fromTo(c, { y: i % 2 ? 60 : 0 }, { y: i % 2 ? -20 : 30, ease: 'none', scrollTrigger: { trigger: '.rgrid', start: 'top bottom', end: 'bottom top', scrub: true } }));
}
addEventListener('load', () => ScrollTrigger.refresh());
