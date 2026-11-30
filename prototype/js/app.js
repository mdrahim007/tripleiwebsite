/* Triple i website prototype: shell (header, menus, footer) + hash router */
(() => {
const I = TI.icon, P = TI.products;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const prodName = p => p.name.replace('Triple i ', '');
const famC = fam => TI.families[fam].c;

/* ---------- shell ---------- */
const megaCol = fam => `<div><h4><i style="--c:${famC(fam)}"></i>${TI.families[fam].name}</h4>${P.filter(p => p.fam === fam).map(p => `<a class="mega-item" href="#product-${p.id}"><span class="code" data-f="${p.fam}">${p.code}</span><strong>${prodName(p)}</strong><span>${p.short}</span></a>`).join('')}</div>`;
const header = `
<button class="skip" type="button" data-skip>Skip to content</button>
<header class="hdr" data-hdr>
  <div class="wrap" style="position:relative">
    <a class="hdr-logo" href="#home" aria-label="Triple i home">${TI.brand.lockup()}</a>
    <ul class="nav" role="list">
      <li style="position:static"><button class="nav-link" type="button" aria-expanded="false" aria-controls="mega" data-nav="products" data-mega-btn>Products ${I.chev}</button>
        <div class="mega" id="mega" data-mega>
          ${megaCol('commerce')}${megaCol('ops')}${megaCol('inst')}
          <a class="mega-feature" href="#product-llm"><span class="code" data-f="ai" style="background:var(--night-fg);color:var(--night)">LLM</span><strong>Ask your business a question in Bangla.</strong><p>Triple i LLM answers from your own sales, stock and ledger data.</p><span class="link-arrow" style="align-self:flex-start;margin-top:auto">Meet Triple i LLM ${I.arrow}</span>${TI.brand.mark()}</a>
          <div class="mega-foot"><span>Ten products, one shared ledger. Built and supported in Dhaka.</span><a class="link-arrow" href="#products">All products ${I.arrow}</a></div>
        </div></li>
      <li><a class="nav-link" href="#services" data-nav="services">Services</a></li>
      <li><a class="nav-link" href="#work" data-nav="work">Work</a></li>
      <li><button class="nav-link" type="button" aria-expanded="false" aria-controls="drop-co" data-nav="company" data-drop-btn>Company ${I.chev}</button>
        <div class="drop" id="drop-co" data-drop-menu><a href="#about">About<span>Story, leadership, offices</span></a><a href="#careers">Careers<span>${TI.jobs.length} open roles</span></a></div></li>
      <li><a class="nav-link" href="#contact" data-nav="contact">Contact</a></li>
    </ul>
    <div class="hdr-tools">
      <div class="lang" role="group" aria-label="Language"><button type="button" aria-pressed="true">EN</button><button type="button" aria-pressed="false" class="bn" data-bn>বাং</button></div>
      <button class="icon-btn" type="button" data-theme-btn aria-label="Switch theme"></button>
      <a class="btn btn--sm" href="#contact" data-magnetic><span>Book a demo</span><span class="arr">${I.arrow}</span></a>
      <button class="icon-btn burger" type="button" data-burger aria-label="Open menu" aria-expanded="false" aria-controls="mnav">${I.menu}</button>
    </div>
  </div>
  <span class="progress" data-progress></span>
</header>
<nav class="mnav" id="mnav" aria-label="Mobile">
  <div class="mnav-top"><a href="#home" aria-label="Triple i home">${TI.brand.lockup()}</a><button class="icon-btn" type="button" data-burger-close aria-label="Close menu">${I.close}</button></div>
  <div class="mnav-links">${[['Products', '#products', '10'], ['Services', '#services', '8'], ['Work', '#work', '6'], ['About', '#about', ''], ['Careers', '#careers', String(TI.jobs.length)], ['Contact', '#contact', '']].map(l => `<a href="${l[1]}">${l[0]}<small>${l[2]}</small></a>`).join('')}</div>
  <div class="mnav-prods">${P.map(p => `<a href="#product-${p.id}"><span class="code" data-f="${p.fam}">${p.code}</span>${prodName(p)}</a>`).join('')}</div>
  <a class="btn" href="#contact" style="align-self:flex-start"><span>Book a demo</span><span class="arr">${I.arrow}</span></a>
</nav>
<main id="main" tabindex="-1"></main>
<footer class="ftr">
  <div class="wrap">
    <div class="ftr-top">
      <div class="ftr-brand"><span style="color:var(--night-fg)">${TI.brand.lockup()}</span><p>Innovative, ingenious, intelligent software for businesses in Bangladesh and teams worldwide.</p></div>
      <div class="ftr-col"><h4>Commerce</h4>${P.filter(p => p.fam === 'commerce').map(p => `<a href="#product-${p.id}">${p.name}</a>`).join('')}${TI.productById.pos.editions.map(e => `<a href="#product-pos-${e.id}" style="opacity:.6;font-size:13px">· ${e.name}</a>`).join('')}</div>
      <div class="ftr-col"><h4>Operations</h4>${P.filter(p => p.fam === 'ops').map(p => `<a href="#product-${p.id}">${p.name}</a>`).join('')}</div>
      <div class="ftr-col"><h4>Institutions &amp; AI</h4>${P.filter(p => p.fam === 'inst' || p.fam === 'ai').map(p => `<a href="#product-${p.id}">${p.name}</a>`).join('')}</div>
      <div class="ftr-col"><h4>Company</h4>${[['Services', '#services'], ['Work', '#work'], ['About', '#about'], ['Careers', '#careers'], ['Contact', '#contact']].map(l => `<a href="${l[1]}">${l[0]}</a>`).join('')}</div>
    </div>
    <div class="ftr-offices">${TI.offices.map(o => TI.officeCard(o, false)).join('')}</div>
    <div class="ftr-big" aria-hidden="true">${TI.brand.lockup()}</div>
    <div class="ftr-base"><span>© 2026 Triple i. All rights reserved.</span><nav aria-label="Legal and social"><a href="#home" data-soon>Privacy</a><a href="#home" data-soon>Terms</a><a href="https://facebook.com/tripleibd" target="_blank" rel="noopener">Facebook</a><a href="https://linkedin.com/company/tripleibd" target="_blank" rel="noopener">LinkedIn</a></nav></div>
  </div>
</footer>
<div class="pt" aria-hidden="true"><i></i><i></i><i></i><div class="pt-mark">${TI.brand.mark()}</div></div>`;

document.getElementById('app').innerHTML = header;
const main = $('#main');

/* ---------- theme ---------- */
const root = document.documentElement, themeBtn = $('[data-theme-btn]');
const effective = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const paintThemeBtn = () => { const d = effective() === 'dark'; themeBtn.innerHTML = d ? I.sun : I.moon; themeBtn.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme'); };
try { const t = localStorage.getItem('ti-theme'); if (t) root.dataset.theme = t; } catch (e) { }
paintThemeBtn();
themeBtn.addEventListener('click', () => { const next = effective() === 'dark' ? 'light' : 'dark'; root.dataset.theme = next; try { localStorage.setItem('ti-theme', next); } catch (e) { } paintThemeBtn(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintThemeBtn);

/* ---------- menus ---------- */
const mega = $('[data-mega]'), megaBtn = $('[data-mega-btn]'), drop = $('[data-drop-menu]'), dropBtn = $('[data-drop-btn]');
let closeT;
const setMenu = (btn, panel, open) => { btn.setAttribute('aria-expanded', open); panel.classList.toggle('is-open', open); };
const closeAll = () => { setMenu(megaBtn, mega, false); setMenu(dropBtn, drop, false); };
[[megaBtn, mega], [dropBtn, drop]].forEach(([b, p]) => {
  const li = b.parentElement;
  b.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') !== 'true'; closeAll(); setMenu(b, p, o); });
  if (matchMedia('(hover: hover)').matches) {
    li.addEventListener('pointerenter', () => { clearTimeout(closeT); closeAll(); setMenu(b, p, true); });
    li.addEventListener('pointerleave', () => { closeT = setTimeout(() => setMenu(b, p, false), 180); });
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); closeMnav(); } });
document.addEventListener('click', e => { if (!e.target.closest('.nav')) closeAll(); });
const mnav = $('#mnav'), burger = $('[data-burger]');
const openMnav = () => { mnav.classList.add('is-open'); burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('menu-open'); root.style.overflow = 'hidden'; setTimeout(() => $('[data-burger-close]').focus(), 300); };
const closeMnav = () => { if (!mnav.classList.contains('is-open')) return; mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); root.style.overflow = ''; };
burger.addEventListener('click', openMnav); $('[data-burger-close]').addEventListener('click', closeMnav);
$$('a', mnav).forEach(a => a.addEventListener('click', closeMnav));
$('[data-bn]').addEventListener('click', () => TI.toast('<span class="bn">বাংলা সংস্করণ</span> is part of the build plan. This prototype is in English.'));
$$('[data-soon]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); TI.toast('Privacy and Terms pages are not part of this prototype.'); }));
$('[data-skip]').addEventListener('click', () => main.focus());

/* ---------- router ---------- */
function parse(h) {
  h = (h || '').replace(/^#/, '') || 'home';
  if (['home', 'products', 'services', 'work', 'about', 'careers'].includes(h)) return { view: h };
  if (h === 'contact' || h.startsWith('contact-')) return { view: 'contact', arg: h.split('-')[1] || 'demo' };
  if (h.startsWith('product-')) { const [, id, ed] = h.split('-'); return TI.productById[id] ? { view: 'product', arg: id, arg2: ed } : { view: 'products' }; }
  if (h.startsWith('job-')) return { view: 'job', arg: h.slice(4) };
  return { view: 'home' };
}
const navKey = r => ({ products: 'products', product: 'products', services: 'services', work: 'work', about: 'company', careers: 'company', job: 'company', contact: 'contact' })[r.view] || '';
let current = null;
function render(r) {
  TI.widgets.unmount(); TI.motion.unmount();
  main.innerHTML = r.view === 'product' ? TI.views.product(r.arg, r.arg2) : r.view === 'job' ? TI.views.job(r.arg) : r.view === 'contact' ? TI.views.contact(r.arg) : (TI.views[r.view] || TI.views.home)();
  window.scrollTo(0, 0);
  $$('.nav-link').forEach(a => a.classList.toggle('is-active', a.dataset.nav === navKey(r)));
  closeAll(); closeMnav();
  TI.widgets.mount(main, r); TI.motion.mount(main, r);
  current = r;
}
async function go() {
  const r = parse(location.hash);
  if (current && current.view === 'product' && r.view === 'product' && current.arg === 'pos' && r.arg === 'pos') {
    TI.setPosEdition(main, r.arg2 || 'grocery'); current = r;
    const vis = $('[data-pos-mock]', main); if (vis && vis.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (!current) { render(r); return; }
  await TI.motion.transition(() => render(r));
  main.focus({ preventScroll: true });
}
addEventListener('hashchange', go);
TI.motion.global();
go();
})();
