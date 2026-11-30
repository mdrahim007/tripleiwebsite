/* Triple i website prototype: motion layer (GSAP + ScrollTrigger + Flip from cdnjs).
   Everything renders complete without this file; motion only adds entrances and scroll stories. */
window.TI = window.TI || {};
(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const ok = !!(G && ST) && !reduce;
if (G && ST) { G.registerPlugin(ST); if (window.Flip) G.registerPlugin(window.Flip); }
if (ok) document.documentElement.classList.add('has-motion');
let ctx = null, mm = null;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const below = el => el.getBoundingClientRect().top > innerHeight * .96;

function mount(root, route) {
  if (!ok) return;
  ctx = G.context(() => {
    /* headline line reveals */
    $$('[data-split]', root).forEach(h => {
      const parts = $$('.ln > span', h);
      if (!parts.length) return;
      if (below(h)) { G.set(parts, { yPercent: 118 }); ST.create({ trigger: h, start: 'top 88%', once: true, onEnter: () => G.to(parts, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: .09 }) }); }
      else G.from(parts, { yPercent: 118, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .12 });
    });
    /* block reveals */
    const rev = $$('[data-reveal]', root);
    const now = rev.filter(el => !below(el)), later = rev.filter(below);
    if (now.length) G.from(now, { y: 26, opacity: 0, duration: 1, ease: 'power3.out', stagger: .07, delay: .35, clearProps: 'transform,opacity' });
    if (later.length) {
      G.set(later, { y: 44, opacity: 0 });
      ST.batch(later, { start: 'top 92%', once: true, onEnter: b => G.to(b, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: .08, clearProps: 'transform,opacity' }) });
    }
    /* number counters */
    $$('[data-count]', root).forEach(el => {
      const n = +el.dataset.count, o = { v: 0 };
      const run = () => G.to(o, { v: n, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); } });
      if (below(el)) { el.textContent = '0'; ST.create({ trigger: el, start: 'top 92%', once: true, onEnter: run }); } else { el.textContent = '0'; run(); }
    });
    /* marquee: constant drift, speeds up with scroll velocity */
    $$('[data-marquee]', root).forEach(tr => {
      const tw = G.to(tr, { xPercent: -50, duration: 46, ease: 'none', repeat: -1 });
      ST.create({ trigger: tr, start: 'top bottom', end: 'bottom top', onUpdate: s => { const v = Math.min(Math.abs(s.getVelocity()) / 260, 6); G.to(tw, { timeScale: 1 + v, duration: .25, overwrite: true, onComplete: () => G.to(tw, { timeScale: 1, duration: 1.4 }) }); } });
    });
    /* hero stage entrance */
    const stage = root.querySelector('[data-hero-stage]');
    if (stage) {
      G.from(stage.querySelector('.term'), { y: 70, rotate: -2.5, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .25 });
      G.from(stage.querySelector('.counter-note'), { x: -30, opacity: 0, duration: 1, ease: 'power3.out', delay: 1 });
      G.from(stage.querySelector('.receipt-wrap'), { opacity: 0, duration: .6, delay: .9 });
    }
    /* knot: rings draw, nodes pop, spokes fade */
    const knot = root.querySelector('[data-knot]');
    if (knot) {
      const tl = G.timeline({ paused: true });
      tl.from($$('.knot-ring', knot), { strokeDashoffset: 1, duration: 1.8, ease: 'power2.inOut', stagger: .22 }, 0)
        .fromTo($$('.knot-band', knot), { opacity: 0 }, { opacity: .1, duration: 1.2, stagger: .2, clearProps: 'opacity' }, .3)
        .from($$('.knot-spokes line', knot), { opacity: 0, duration: .8, stagger: .04 }, .9)
        .fromTo($$('.knot-node', knot), { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: .7, ease: 'back.out(2.2)', stagger: .06, clearProps: 'opacity,scale,transform' }, .7);
      if (below(knot)) ST.create({ trigger: knot, start: 'top 78%', once: true, onEnter: () => tl.play() }); else tl.play();
    }
    /* process bars fill in sequence */
    $$('[data-process]', root).forEach(p => G.to($$('.proc', p), { '--p': '100%', duration: 1.1, ease: 'power2.inOut', stagger: .35, scrollTrigger: { trigger: p, start: 'top 80%', once: true } }));
    /* parallax */
    $$('[data-parallax]', root).forEach(el => G.to(el, { y: +el.dataset.parallax, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    /* case art drift */
    $$('.case-art svg', root).forEach(s => G.fromTo(s, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } }));
    /* dark-band leader mark spins slowly with scroll */
    $$('.leader-photo .ti-mark', root).forEach(m => G.to(m, { rotate: 40, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } }));
    /* glyph dots bounce in on About */
    $$('.ii .glyph', root).forEach((g, i) => G.from(g, { '--dy': '-60px', duration: 1, ease: 'bounce.out', delay: i * .15, scrollTrigger: { trigger: g, start: 'top 85%', once: true } }));
  }, root);

  /* pinned scroll stories (only on screens with room for them) */
  mm = G.matchMedia();
  mm.add('(min-width: 1001px) and (min-height: 680px)', () => {
    const flow = root.querySelector('[data-flow]');
    if (flow) {
      flow.classList.add('is-pinned');
      const steps = $$('.flow-step', flow), cards = $$('.flow-card', flow), bar = flow.querySelector('[data-flow-bar]'), n = steps.length;
      let curI = -1;
      const set = i => {
        if (i === curI) return; curI = i;
        steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
        cards.forEach((c, k) => { c.classList.toggle('is-on', k === i); c.classList.toggle('is-past', k < i); });
        const card = cards[i]; const rows = card.querySelectorAll('tr.is-new');
        rows.forEach(r => { r.classList.remove('is-new'); void r.offsetWidth; r.classList.add('is-new'); });
        const ring = card.querySelector('.ring-82'); if (ring) G.fromTo(ring, { strokeDashoffset: 314 }, { strokeDashoffset: 314 * (1 - .82), duration: 1.2, ease: 'power3.out' });
      };
      set(0);
      ST.create({ trigger: flow.querySelector('.flow-pin'), start: 'top top', end: () => '+=' + innerHeight * (n - .4), pin: true, scrub: true, anticipatePin: 1,
        onUpdate: s => { set(Math.min(n - 1, Math.floor(s.progress * n * .999))); bar.style.width = (s.progress * 100).toFixed(1) + '%'; } });
      return () => flow.classList.remove('is-pinned');
    }
  });
  mm.add('(min-width: 1001px) and (min-height: 720px)', () => {
    const wh = root.querySelector('[data-work-h]');
    if (!wh) return;
    const track = wh.querySelector('[data-work-track]');
    wh.classList.add('is-pinned');
    const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: wh, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1 } });
    return () => wh.classList.remove('is-pinned');
  });
  requestAnimationFrame(() => ST.refresh());
}

function unmount() {
  if (!ok) return;
  mm && mm.revert(); mm = null;
  ctx && ctx.revert(); ctx = null;
  ST.getAll().forEach(t => { if (!t.vars.id || t.vars.id.indexOf('global') !== 0) t.kill(); });
}

/* global (once): header behaviour, scroll progress, magnetic buttons, footer lockup */
function global() {
  const hdr = document.querySelector('[data-hdr]'), prog = document.querySelector('[data-progress]');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('is-scrolled', y > 8);
    if (!document.body.classList.contains('menu-open')) hdr.classList.toggle('is-hidden', y > lastY && y > 420 && !hdr.matches(':hover, :focus-within'));
    if (y < lastY - 4) hdr.classList.remove('is-hidden');
    lastY = y;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (!ok) return;
  /* header mark draws in on first load */
  G.from('.hdr-logo .ti-lockup-mark path', { scale: 0, transformOrigin: '50% 50%', opacity: 0, duration: .8, ease: 'back.out(2)', stagger: .03, delay: .1 });
  G.from('.hdr-logo .ti-word', { opacity: 0, x: -12, duration: .8, ease: 'power3.out', delay: .35 });
  /* magnetic buttons */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', e => {
      const b = e.target.closest && e.target.closest('[data-magnetic]'); if (!b) return;
      const r = b.getBoundingClientRect(); G.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4, ease: 'power3.out' });
    });
    document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('[data-magnetic]'); if (b && !b.contains(e.relatedTarget)) G.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1, .4)' }); });
  }
  /* footer lockup assembles */
  const big = document.querySelector('.ftr-big');
  if (big) {
    const parts = big.querySelectorAll('.ti-lockup-mark path'), word = big.querySelectorAll('.ti-word path');
    G.from(parts, { x: () => G.utils.random(-120, 120), y: () => G.utils.random(-80, 80), rotate: () => G.utils.random(-90, 90), opacity: 0, transformOrigin: '50% 50%', duration: 1.4, ease: 'expo.out', stagger: .03, scrollTrigger: { id: 'global-ftr', trigger: big, start: 'top 92%', toggleActions: 'play none none reverse' } });
    G.from(word, { yPercent: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .05, delay: .2, scrollTrigger: { id: 'global-ftr2', trigger: big, start: 'top 92%', toggleActions: 'play none none reverse' } });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
  addEventListener('load', () => ST.refresh());
}

/* page transition: three brand bands sweep across */
function transition(swap) {
  const pt = document.querySelector('.pt');
  if (!ok || !pt) { swap(); return Promise.resolve(); }
  const bands = pt.querySelectorAll('i'), mark = pt.querySelector('.pt-mark');
  return new Promise(res => {
    G.timeline({ onComplete: res })
      .set(bands, { transformOrigin: 'left center' })
      .to(bands, { scaleX: 1, duration: .5, ease: 'power3.inOut', stagger: .07 })
      .to(mark, { opacity: 1, duration: .2 }, '-=.2')
      .add(() => { swap(); })
      .set(bands, { transformOrigin: 'right center' })
      .to(mark, { opacity: 0, duration: .2 }, '+=.08')
      .to(bands, { scaleX: 0, duration: .55, ease: 'power3.inOut', stagger: .07 }, '<');
  });
}

TI.motion = { mount, unmount, global, transition, ok };
})();
