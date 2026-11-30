/* Triple i website prototype: interactive widgets (no GSAP dependency) */
window.TI = window.TI || {};
TI.state = TI.state || { picked: [] };
(() => {
const f = TI.fmt, I = TI.icon;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const timers = new Set();
const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
const every = (fn, ms) => { const t = setInterval(fn, ms); timers.add(t); return t; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

TI.toast = (msg) => {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = `<i></i><span>${msg}</span>`; t.classList.add('is-on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('is-on'), 3200);
};

/* ---------- hero counter ---------- */
function counter(root) {
  const el = $('[data-counter]', root); if (!el) return;
  const eds = Object.keys(TI.counter);
  const tabs = $$('[data-ed]', el), lines = $('[data-t-lines]', el), total = $('[data-t-total]', el), pay = $('[data-t-pay]', el), receipt = $('[data-t-receipt]', el), scan = $('[data-t-scan]', el);
  let cur = 0, run = 0, visible = true;
  const lineHTML = (it, isNew) => `<div class="term-line${isNew ? ' is-new' : ''}"><span class="nm">${it[0]}${it[1] ? `<small>${it[1]}</small>` : ''}</span><span class="q">${it[2]}</span><span class="a">${f.num(it[3])}</span></div>`;
  const receiptHTML = (d, ed) => {
    const { sub, total: tot } = TI.cartTotals(d);
    const row = (a, b, cls = '') => `<div class="rc-row ${cls}"><span>${a}</span><span>${b}</span></div>`;
    return `<div class="rc-c rc-h">${d.store.toUpperCase()}</div><div class="rc-c">26/11/2026 11:42 · INV-2611-0418</div><div class="rc-hr"></div>
      ${d.items.map(it => row(it[0], f.num(it[3]))).join('')}<div class="rc-hr"></div>
      ${row('Subtotal', f.num(sub))}${d.disc ? row('Discount', '-' + f.num(d.disc)) : ''}${d.svc ? row('Service charge', f.num(d.svc)) : ''}${d.vat ? row('VAT', f.num(d.vat)) : ''}
      ${row('TOTAL', '৳ ' + f.num(tot), 'rc-tot')}${row('Paid · ' + d.pay, f.num(tot))}<div class="rc-hr"></div>
      <div class="rc-c rc-bn">ধন্যবাদ, আবার আসবেন</div><div class="rc-bar"></div>`;
  };
  const notes = { grocery: 'Stock −5 lines · loyalty +13 points', pharmacy: 'Batches deducted FEFO · 1 reorder drafted', restaurant: 'KOT #218 closed · ingredients deducted', tiles: '৳ 4,377 added to contractor ledger' };
  const setTab = i => tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i));
  const payHTML = (d, on) => ['Cash', d.pay, 'Card'].filter((v, i, a) => a.indexOf(v) === i).map(p => `<span class="${on && p === d.pay ? 'is-on' : ''}" style="--c:${d.payC}">${p}</span>`).join('');
  function head(d) { $('[data-t-store]', el).textContent = d.store; $('[data-t-area]', el).textContent = d.area; }
  function full(i) {
    const ed = eds[i], d = TI.counter[ed]; head(d); setTab(i);
    lines.innerHTML = d.items.map(it => lineHTML(it, false)).join('');
    total.textContent = f.bdt(TI.cartTotals(d).total); pay.innerHTML = payHTML(d, true);
    receipt.style.transition = 'none'; receipt.innerHTML = receiptHTML(d, ed); receipt.style.transform = 'translateY(0)';
    $('[data-t-note]', el).textContent = notes[ed];
  }
  function play(i) {
    const id = ++run; cur = i; const ed = eds[i], d = TI.counter[ed]; head(d); setTab(i);
    lines.innerHTML = ''; total.textContent = f.bdt(0); pay.innerHTML = payHTML(d, false);
    receipt.style.transition = 'transform .5s cubic-bezier(.7,0,.2,1)'; receipt.style.transform = 'translateY(calc(-100% + 22px))';
    $('[data-t-sync]', el).textContent = 'Waiting for payment'; $('[data-t-note]', el).textContent = d.area;
    let acc = 0, t = 500;
    d.items.forEach((it, k) => {
      later(() => {
        if (id !== run) return;
        lines.querySelectorAll('.is-new').forEach(n => n.classList.remove('is-new'));
        lines.insertAdjacentHTML('beforeend', lineHTML(it, true)); acc += it[3];
        total.textContent = f.bdt(acc);
        if (scan && !reduce) { scan.animate([{ opacity: 0, transform: 'translateY(-30px)' }, { opacity: 1 }, { opacity: 0, transform: 'translateY(30px)' }], { duration: 420, easing: 'ease-out' }); }
      }, t); t += 620;
    });
    later(() => { if (id !== run) return; lines.querySelectorAll('.is-new').forEach(n => n.classList.remove('is-new')); total.textContent = f.bdt(TI.cartTotals(d).total); pay.innerHTML = payHTML(d, true); }, t + 200);
    later(() => {
      if (id !== run) return;
      receipt.style.transition = 'none'; receipt.innerHTML = receiptHTML(d, ed); receipt.style.transform = 'translateY(calc(-100% + 22px))';
      requestAnimationFrame(() => requestAnimationFrame(() => { receipt.style.transition = reduce ? 'none' : 'transform 2.4s steps(24, end)'; receipt.style.transform = 'translateY(0)'; }));
      $('[data-t-sync]', el).textContent = 'Posted to Accounts'; $('[data-t-note]', el).textContent = notes[ed];
    }, t + 900);
    later(() => { if (id !== run) return; if (visible && !document.hidden) play((i + 1) % eds.length); else cur = (i + 1) % eds.length; }, t + 6200);
  }
  tabs.forEach((b, i) => b.addEventListener('click', () => play(i)));
  full(0);
  if (!reduce) {
    let started = false;
    const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && started) play(cur); else if (!visible) run++; }, { threshold: .25 });
    io.observe(el); later(() => { started = true; if (visible) play(1); else cur = 1; }, 3800);
    TI._observers.push(io);
  }
}

/* ---------- ask (LLM chat) ---------- */
function ask(root) {
  $$('.chat', root).forEach(chat => {
    const log = $('[data-chat-log]', chat), form = $('[data-chat-form]', chat);
    let host = chat.closest('[data-ask]');
    if (!host) {
      form.insertAdjacentHTML('beforebegin', `<div class="chat-suggest" style="display:flex;gap:6px;flex-wrap:wrap">${TI.askQs.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="false" style="background:var(--night-2);color:var(--night-fg);box-shadow:inset 0 0 0 1px var(--night-line);height:auto;min-height:30px;white-space:normal;text-align:left;padding:6px 10px"><span class="${q.bn ? 'bn' : ''}">${q.q}</span></button>`).join('')}</div>`);
      host = chat;
    }
    const qBtns = $$('[data-q]', host);
    let busy = false;
    const send = (meHTML, answerHTML, bn) => {
      if (busy) return; busy = true;
      $$('.msg', log).slice(0, -2).forEach(m => m.remove());
      log.insertAdjacentHTML('beforeend', `<div class="msg msg--me${bn ? '' : '" style="font-family:var(--f-body);font-size:15px'}">${meHTML}</div><div class="msg msg--ai typing" data-typing><i></i><i></i><i></i></div>`);
      later(() => { $('[data-typing]', log)?.remove(); log.insertAdjacentHTML('beforeend', answerHTML); $$('.msg', log).slice(0, -2).forEach(m => m.remove()); busy = false; }, reduce ? 50 : 900);
    };
    qBtns.forEach(b => b.addEventListener('click', () => {
      const q = TI.askQs[+b.dataset.q]; qBtns.forEach(x => x.setAttribute('aria-pressed', x === b)); send(q.q, TI.chatAnswer(q), q.bn);
    }));
    form.addEventListener('submit', e => {
      e.preventDefault(); const inp = $('input', form); const v = inp.value.trim(); if (!v) return; inp.value = '';
      const hit = TI.askQs.find(q => q.q.replace(/\s|\?/g, '') === v.replace(/\s|\?/g, '') || q.en.toLowerCase() === v.toLowerCase().replace(/\?$/, '') + '?');
      const bn = /[ঀ-৿]/.test(v);
      send(v.replace(/</g, '&lt;'), hit ? TI.chatAnswer(hit) : `<div class="msg msg--ai"><span class="bn">এই প্রোটোটাইপে নমুনা প্রশ্নগুলো চেষ্টা করুন।</span><span>In the live product this question runs against your own data. In this prototype, try one of the sample questions.</span><div class="src"><span>prototype</span></div></div>`, bn);
    });
  });
}

/* ---------- knot <-> list ---------- */
function knot(root) {
  const map = $('[data-knot]', root); if (!map) return;
  const hot = id => {
    map.classList.toggle('has-hot', !!id);
    $$('.knot-node', map).forEach(n => n.classList.toggle('is-hot', n.dataset.id === id));
    const fam = id ? (TI.productById[id] || {}).fam : null;
    $$('.knot-band', map).forEach(b => b.classList.toggle('is-hot', b.dataset.fam === fam));
    $$('.suite-item', root).forEach(s => s.classList.toggle('is-hot', s.dataset.id === id));
  };
  $$('.knot-node', map).forEach(n => {
    n.addEventListener('pointerenter', () => hot(n.dataset.id)); n.addEventListener('pointerleave', () => hot(null));
    n.addEventListener('focus', () => hot(n.dataset.id)); n.addEventListener('blur', () => hot(null));
    const go = () => { location.hash = 'product-' + n.dataset.id; };
    n.addEventListener('click', go); n.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  });
  $$('.suite-item', root).forEach(s => { s.addEventListener('pointerenter', () => hot(s.dataset.id)); s.addEventListener('pointerleave', () => hot(null)); s.addEventListener('focus', () => hot(s.dataset.id)); s.addEventListener('blur', () => hot(null)); });
}

/* ---------- services list ---------- */
function svc(root) {
  const box = $('[data-svc]', root); if (!box) return;
  const det = $('[data-svc-detail]', box), rows = $$('[data-svc-i]', box);
  const show = i => {
    const s = TI.services[i]; rows.forEach((r, k) => { r.classList.toggle('is-on', k === i); r.setAttribute('aria-pressed', k === i); });
    det.innerHTML = `<span class="rail" style="color:var(--cyan)">${s.tag}</span><span style="width:64px;height:64px;color:var(--night-fg)">${I[s.ico]}</span><p>${s.p}</p><div class="chips">${s.stack.map(x => `<span class="chip">${x}</span>`).join('')}</div><a class="link-arrow" href="#contact-project" style="color:var(--night-fg);align-self:flex-start">Discuss a ${s.tag === 'PMP' ? 'project' : s.tag + ' project'} ${I.arrow}</a>`;
    if (!reduce) det.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.1,1)' });
  };
  rows.forEach((r, i) => { r.addEventListener('pointerenter', () => show(i)); r.addEventListener('click', () => show(i)); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); } }); });
  show(0);
}

/* ---------- quotes ---------- */
function quotes(root) {
  $$('[data-quotes]', root).forEach(q => {
    const items = $$('[data-quote]', q), btns = $$('[data-quote-btn]', q); let i = 0;
    const show = k => { i = k; items.forEach((x, n) => x.classList.toggle('is-on', n === k)); btns.forEach((b, n) => b.setAttribute('aria-selected', n === k)); };
    btns.forEach((b, k) => b.addEventListener('click', () => show(k)));
    if (!reduce) every(() => { if (!q.matches(':hover') && q.getBoundingClientRect().top < innerHeight) show((i + 1) % items.length); }, 7000);
  });
}

/* ---------- tiles calculator ---------- */
function tiles(root) {
  const w = $('[data-tiles]', root); if (!w) return;
  const L = $('#t-len', w), W = $('#t-wid', w), T = $('#t-tile', w), R = $('#t-waste', w), floor = $('[data-floor]', w);
  const calc = () => {
    const l = Math.max(1, +L.value || 1), wd = Math.max(1, +W.value || 1), waste = +R.value;
    const [size, pcs, sft, rate] = T.value.split('|'); const [a, b] = size.split('x').map(n => +n / 30.48);
    const area = l * wd, withW = area * (1 + waste / 100), boxes = Math.ceil(withW / +sft);
    $('[data-waste-out]', w).textContent = waste + '%';
    $('[data-o-area]', w).textContent = f.num(Math.round(withW)) + ' sft';
    $('[data-o-box]', w).textContent = f.num(boxes);
    $('[data-o-price]', w).textContent = f.bdt(Math.round(boxes * +sft * +rate));
    $('[data-o-note]', w).textContent = `${f.num(boxes * +pcs)} pieces reserved from lot P60-2611 · Shade S-14 · Caliber 3 · Godown 2`;
    let cols = Math.ceil(l / a), rows = Math.ceil(wd / b); const scale = Math.max(1, Math.ceil(Math.max(cols, rows) / 28)); cols = Math.ceil(cols / scale); rows = Math.ceil(rows / scale);
    floor.style.gridTemplateColumns = `repeat(${cols}, 1fr)`; floor.style.aspectRatio = `${l} / ${wd}`; floor.style.maxWidth = Math.min(100, 100 * (l / wd) * 0.6) + '%';
    const fullC = Math.floor(l / a / scale), fullR = Math.floor(wd / b / scale);
    floor.innerHTML = Array.from({ length: cols * rows }, (_, k) => { const c = k % cols, r = Math.floor(k / cols); return `<i class="${c < fullC && r < fullR ? 'on' : 'cut'}" style="${reduce ? '' : `animation:lineIn .4s ${(c + r) * 12}ms both`}"></i>`; }).join('');
  };
  [L, W, T, R].forEach(x => x.addEventListener('input', calc)); calc();
}

/* ---------- small live bits ---------- */
function live(root) {
  $$('[data-serial]', root).forEach(s => { let n = 14; every(() => { n = n >= 26 ? 14 : n + 1; s.textContent = '#' + n; }, 5000); });
  $$('[data-vg-scale]', root).forEach(s => { let k = 0; every(() => { k++; const v = k % 6 === 0 ? 1.25 : 1.25 + (Math.random() - .5) * .04; s.innerHTML = v.toFixed(3) + '<small> kg</small>'; }, 900); });
  const tick = () => $$('[data-clock]').forEach(c => { try { const t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.dataset.clock }).format(new Date()); const d = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: c.dataset.clock }).format(new Date()); c.innerHTML = `${t}<small>${d} · local time</small>`; } catch (e) { } });
  tick(); every(tick, 20000);
}

/* ---------- filters (catalog / work / jobs) ---------- */
function filterSet(btns, items, test, onDone) {
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    const val = b.dataset.filter ?? b.dataset.wfilter ?? b.dataset.jfilter;
    const state = window.Flip && !reduce ? Flip.getState(items) : null;
    let n = 0; items.forEach(it => { const ok = test(it, val); it.classList.toggle('is-out', !ok); it.style.display = ok ? '' : 'none'; if (ok) n++; });
    if (state) Flip.from(state, { duration: .6, ease: 'power3.inOut', stagger: .025, absolute: true, onEnter: els => gsap.fromTo(els, { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .5, delay: .15 }), onLeave: els => gsap.to(els, { opacity: 0, scale: .96, duration: .3 }), onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() });
    onDone && onDone(n, val);
  }));
}
function filters(root) {
  const cat = $('[data-catalog]', root);
  if (cat) filterSet($$('[data-filter]', root), $$('.pcard', cat), (it, v) => v === 'all' || it.dataset.ind === 'all' || it.dataset.ind.split(' ').includes(v), (n) => { $('[data-count-label]', root).textContent = `Showing ${n - 1} product${n - 1 === 1 ? '' : 's'}`; });
  const wg = $('[data-work-grid]', root);
  if (wg) filterSet($$('[data-wfilter]', root), $$('.case', wg), (it, v) => v === 'all' || it.dataset.cat.split(' ').includes(v), n => { $('[data-wcount]', root).textContent = `${n} project${n === 1 ? '' : 's'}`; });
  const jf = $$('[data-jfilter]', root);
  if (jf.length) filterSet(jf, $$('.jobs .job[data-dept]', root), (it, v) => v === 'All' || it.dataset.dept === v);
}

/* ---------- case drawer ---------- */
function drawer(root) {
  let bg = $('.drawer-bg'), dr = $('.drawer');
  if (!dr) {
    document.body.insertAdjacentHTML('beforeend', `<div class="drawer-bg" data-drawer-bg></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabindex="-1"></aside>`);
    bg = $('.drawer-bg'); dr = $('.drawer');
    const close = () => { bg.classList.remove('is-open'); dr.classList.remove('is-open'); document.documentElement.style.overflow = ''; TI._lastCase && TI._lastCase.focus(); };
    bg.addEventListener('click', close); dr.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && dr.classList.contains('is-open')) close(); });
  }
  $$('.case', root).forEach(card => {
    const open = () => {
      const c = TI.cases.find(x => x.id === card.dataset.case); TI._lastCase = card;
      dr.innerHTML = `<div class="drawer-top"><span class="rail">${c.ind}</span><button class="icon-btn" type="button" data-close aria-label="Close case study">${I.close}</button></div>
        <h2 id="drawer-title">${c.t}</h2><div class="case-art">${TI.caseArt(c.art, TI.cases.indexOf(c) * 17 + 5)}<div class="metric"><b>${c.m[0]}</b><small>${c.m[1]}</small></div></div>
        <dl><div><dt>Industry</dt><dd>${c.ind}</dd></div><div><dt>Result</dt><dd>${c.m[0]} ${c.m[1]}</dd></div><div><dt>Platform</dt><dd>${c.cat.map(x => ({ web: 'Web', mobile: 'Mobile', ai: 'AI / ML', enterprise: 'Enterprise', ecommerce: 'E-commerce' })[x]).join(', ')}</dd></div></dl>
        <section><h3>The problem</h3><p>${c.ch}</p></section><section><h3>What we built</h3><p>${c.so}</p></section>
        <section><h3>Stack</h3><div class="case-stack">${c.stack.map(s => `<span>${s}</span>`).join('')}</div></section>
        <div>${`<a class="btn" href="#contact-project" data-close><span>Start a similar project</span><span class="arr">${I.arrow}</span></a>`}</div>`;
      bg.classList.add('is-open'); dr.classList.add('is-open'); dr.scrollTop = 0; document.documentElement.style.overflow = 'hidden';
      setTimeout(() => $('[data-close]', dr).focus(), 50);
    };
    card.addEventListener('click', open); card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

/* ---------- chips that toggle + CTA picks ---------- */
function chips(root) {
  if (root._chipsBound) return; root._chipsBound = true;
  root.addEventListener('click', e => {
    const c = e.target.closest('button.chip:not([data-filter]):not([data-wfilter]):not([data-jfilter]):not([data-ed]):not([data-q])');
    if (!c || !root.contains(c)) return;
    c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true');
    if (c.dataset.pick) { const s = new Set(TI.state.picked); c.getAttribute('aria-pressed') === 'true' ? s.add(c.dataset.pick) : s.delete(c.dataset.pick); TI.state.picked = [...s]; }
  });
}

/* ---------- contact form ---------- */
function contact(root, intent) {
  const form = $('[data-contact]', root); if (!form) return;
  const fields = $('[data-fields]', form), label = $('[data-submit-label]', form);
  const labels = { demo: 'Request demo', project: 'Send brief', support: 'Open ticket', careers: 'Send CV' };
  const set = k => {
    $$('[data-intent]', form).forEach(b => b.setAttribute('aria-pressed', b.dataset.intent === k));
    fields.innerHTML = TI.contactFields[k](); label.textContent = labels[k]; form.dataset.intent = k; dropzones(fields);
    if (!reduce) fields.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' });
  };
  $$('[data-intent]', form).forEach(b => b.addEventListener('click', () => set(b.dataset.intent)));
  set(TI.contactFields[intent] ? intent : 'demo');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let bad = null;
    $$('[required]', form).forEach(inp => { const ok = inp.value.trim() && (inp.type !== 'email' || /.+@.+\..+/.test(inp.value)); inp.setAttribute('aria-invalid', !ok); inp.style.borderColor = ok ? '' : 'var(--bad)'; const hint = inp.parentElement.querySelector('.hint'); if (!ok && !hint) inp.insertAdjacentHTML('afterend', `<span class="hint" style="color:var(--bad)">${inp.type === 'email' ? 'Enter an email address like name@company.com' : 'This field is needed so we can reply'}</span>`); if (ok && hint) hint.remove(); if (!ok && !bad) bad = inp; });
    if (bad) { bad.focus(); return; }
    const name = ($('#c-name', form) || {}).value || '';
    const ref = 'TI-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 900) + 100);
    form.innerHTML = `<div class="success">${TI.brand.mark()}<h3>Thanks${name ? ', ' + name.split(' ')[0].replace(/</g, '') : ''}. Your message is in.</h3><p class="lead" style="font-size:17px">Reference <b class="tnum">${ref}</b>. ${form.dataset.intent === 'project' ? 'A project lead will reply by email with next steps and a time for a call.' : form.dataset.intent === 'support' ? 'Support will call the number you gave.' : form.dataset.intent === 'careers' ? 'Our hiring team reviews every CV.' : 'Our team will call to book your demo.'}</p><p class="muted" style="font-size:13px">Prototype: nothing was sent.</p><a class="btn btn--ghost" href="#home"><span>Back to home</span><span class="arr">${I.arrow}</span></a></div>`;
    if (window.gsap && !reduce) gsap.from(form.querySelectorAll('.success > *'), { y: 20, opacity: 0, stagger: .08, duration: .7, ease: 'power3.out' });
  });
}

function dropzones(root) {
  $$('[data-drop]', root).forEach(z => {
    const inp = $('input[type=file]', z), lab = $('[data-drop-label]', z);
    const setName = file => { if (file) lab.textContent = file.name + ' · ' + Math.max(1, Math.round(file.size / 1024)) + ' KB'; };
    ['dragenter', 'dragover'].forEach(ev => z.addEventListener(ev, e => { e.preventDefault(); z.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach(ev => z.addEventListener(ev, e => { e.preventDefault(); z.classList.remove('is-over'); }));
    z.addEventListener('drop', e => setName(e.dataTransfer.files[0]));
    inp.addEventListener('change', () => setName(inp.files[0]));
  });
}
function apply(root) {
  const form = $('[data-apply]', root); if (!form) return; dropzones(form);
  form.addEventListener('submit', e => {
    e.preventDefault(); const n = $('#a-name', form), m = $('#a-email', form);
    if (!n.value.trim()) { n.focus(); n.style.borderColor = 'var(--bad)'; return; }
    if (!/.+@.+\..+/.test(m.value)) { m.focus(); m.style.borderColor = 'var(--bad)'; return; }
    form.innerHTML = `<div class="success">${TI.brand.mark()}<h3 style="font-size:24px">Application received</h3><p class="muted">Thanks, ${n.value.split(' ')[0].replace(/</g, '')}. We review every application and reply within two weeks.</p><p class="muted" style="font-size:12px">Prototype: nothing was sent.</p></div>`;
  });
}

/* ---------- misc ---------- */
function misc(root) {
  $$('[data-copy]', root).forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.copy;
    const ok = () => TI.toast('Copied ' + v);
    try { navigator.clipboard.writeText(v).then(ok, () => { b.previousElementSibling && getSelection().selectAllChildren(b.parentElement.querySelector('strong')); TI.toast('Selected. Press Ctrl+C to copy.'); }); } catch (e) { TI.toast('Select the text to copy it.'); }
  }));
  $$('[data-scroll-to]', root).forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById(a.dataset.scrollTo); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: reduce ? 'auto' : 'smooth' }); }));
  const tabs = $('[data-pos-tabs]', root);
  if (tabs) $$('[data-ed]', tabs).forEach(b => b.addEventListener('click', () => { location.hash = 'product-pos-' + b.dataset.ed; }));
}

TI.setPosEdition = (root, ed) => {
  const box = $('[data-pos-mock]', root); if (!box) return;
  $$('[data-pos-tabs] [data-ed]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.ed === ed));
  const next = document.createElement('div'); next.innerHTML = TI.mockPOS(ed);
  if (reduce || !box.animate) { box.innerHTML = next.innerHTML; return; }
  box.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(12px) scale(.985)' }], { duration: 220, easing: 'ease-in' }).onfinish = () => {
    box.innerHTML = next.innerHTML; box.animate([{ opacity: 0, transform: 'translateY(-12px) scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.1,1)' });
  };
};

TI._observers = [];
TI.widgets = {
  mount(root, route) {
    counter(root); ask(root); knot(root); svc(root); quotes(root); tiles(root); live(root); filters(root); drawer(root); chips(root); contact(root, route.arg); apply(root); misc(root);
  },
  unmount() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers.clear(); TI._observers.forEach(o => o.disconnect()); TI._observers = []; }
};
})();
