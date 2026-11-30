/* Triple i website prototype: page templates (hash-routed) */
window.TI = window.TI || {};
(() => {
const I = TI.icon, f = TI.fmt, P = TI.productById;

const btn = (label, href, cls = '') => `<a class="btn ${cls}" href="${href}" data-magnetic><span>${label}</span><span class="arr">${I.arrow}</span></a>`;
const rail = (html, c = '') => `<span class="rail"${c ? ` data-c="${c}"` : ''}>${html}</span>`;
const lines = arr => arr.map(l => `<span class="ln"><span>${l}</span></span>`).join('');
const famC = fam => TI.families[fam].c;
const code = p => `<span class="code" data-f="${p.fam}">${p.code}</span>`;
const prodName = p => p.name.replace('Triple i ', '');
const pageHero = ({ crumbs, h1, lead, aside = '' }) => `
<section class="phero"><div class="wrap phero-grid">
  <nav class="crumbs" aria-label="Breadcrumb">${crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c[1]}">${c[0]}</a><span>/</span>` : `<span>${c[0]}</span>`).join('')}</nav>
  <h1 data-split>${lines(h1)}</h1>
  ${lead ? `<p class="lead" data-reveal>${lead}</p>` : ''}
  ${aside ? `<div class="aside" data-reveal>${aside}</div>` : ''}
</div></section>`;

const ctaBand = (h = 'See it running on your own data.') => `
<section class="section" data-cta><div class="wrap cta">
  <h2 data-split>${lines(h.split('|'))}</h2>
  <div class="cta-box" data-reveal>
    <label for="cta-chips">What should we show you?</label>
    <div class="chips" id="cta-chips" role="group" aria-label="Products to demo">${TI.products.map(p => `<button class="chip" type="button" aria-pressed="false" data-pick="${p.id}"><i class="dot" style="--c:${famC(p.fam)}"></i>${prodName(p)}</button>`).join('')}</div>
    <div class="row">${btn('Book a 30-minute demo', '#contact', '')}<small>or call <span class="tnum" style="user-select:all">+880 1308-229690</span></small></div>
  </div>
</div></section>`;

const faqBlock = (items, title = 'Questions owners ask before they switch') => `
<section class="section section--tight"><div class="wrap faq-grid">
  <div>${rail('FAQ')}<h2 style="font-size:var(--t-2xl);margin-top:18px">${title}</h2></div>
  <div class="faq">${items.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}<i aria-hidden="true"></i></summary><div class="ans">${a}</div></details>`).join('')}</div>
</div></section>`;

/* ---------- knot (suite map) ---------- */
TI.knot = () => {
  const C = { commerce: [300, 196], ops: [212, 346], inst: [388, 346] }; const R = 150;
  const place = { pos: ['commerce', -152], inv: ['commerce', -90], crm: ['commerce', -28], acc: ['ops', 222], hrm: ['ops', 180], erp: ['ops', 140], prj: ['ops', 100], edu: ['inst', 20], hms: ['inst', 62] };
  const col = { commerce: 'var(--red)', ops: 'var(--blue)', inst: 'var(--green)' };
  let rings = '', nodes = '', spokes = '', motion = '';
  Object.entries(C).forEach(([k, [x, y]], i) => {
    rings += `<circle class="knot-band" data-fam="${k}" cx="${x}" cy="${y}" r="${R}" stroke="${col[k]}"/>`;
    rings += `<circle class="knot-ring" data-fam="${k}" cx="${x}" cy="${y}" r="${R}" stroke="${col[k]}" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:0"/>`;
    motion += `<circle r="4" fill="${col[k]}"><animateMotion dur="${14 + i * 3}s" repeatCount="indefinite" path="M${x - R},${y} a${R},${R} 0 1,${i % 2} ${R * 2},0 a${R},${R} 0 1,${i % 2} -${R * 2},0"/></circle>`;
  });
  Object.entries(place).forEach(([id, [fam, deg]]) => {
    const [cx, cy] = C[fam]; const a = deg * Math.PI / 180; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const right = Math.cos(a) > 0.2, left = Math.cos(a) < -0.2; const anchor = right ? 'start' : left ? 'end' : 'middle';
    const dx = right ? 16 : left ? -16 : 0; const dy = (!right && !left) ? (Math.sin(a) < 0 ? -18 : 28) : 4;
    const p = P[id];
    spokes += `<line x1="300" y1="296" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--line-2)" stroke-dasharray="2 5"/>`;
    nodes += `<g class="knot-node" data-id="${id}" data-fam="${fam}" tabindex="0" role="link" aria-label="${p.name}"><circle class="k-halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="18" fill="var(--bg)"/><circle class="k-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${col[fam]}" stroke="var(--bg)" stroke-width="3"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}">${prodName(p)}</text><text class="k-code" x="${(x + dx).toFixed(1)}" y="${(y + dy + 13).toFixed(1)}" text-anchor="${anchor}">${p.code}</text></g>`;
  });
  return `<svg viewBox="0 0 600 560" role="img" aria-label="Triple i products arranged as three interlocking families with Triple i LLM at the centre">
    <g class="knot-spokes">${spokes}</g>${rings}<g class="knot-motion">${motion}</g>
    <g class="knot-core knot-node" data-id="llm" data-fam="ai" tabindex="0" role="link" aria-label="Triple i LLM"><circle cx="300" cy="296" r="50" fill="var(--ink)"/><circle cx="300" cy="296" r="50" fill="none" stroke="var(--ink)" stroke-opacity=".25" class="knot-pulse"/><text x="300" y="296" text-anchor="middle" font-size="20" style="fill:var(--bg)">LLM</text><text x="300" y="314" text-anchor="middle" font-size="10" style="fill:var(--bg);font-family:var(--f-bn);font-weight:500;opacity:.8">বাংলায় প্রশ্ন</text></g>
    ${nodes}
  </svg>`;
};

const suiteList = () => ['commerce', 'ops', 'inst', 'ai'].map(fam => `
  <div class="suite-fam" data-reveal><h3><i style="--c:${famC(fam)}"></i>${TI.families[fam].name} · ${TI.families[fam].blurb}</h3>
  ${TI.products.filter(p => p.fam === fam).map(p => `<a class="suite-item" href="#product-${p.id}" data-id="${p.id}">${code(p)}<span><strong>${prodName(p)}</strong><span>${p.tagline}</span></span>${I.arrow}</a>`).join('')}</div>`).join('');

/* ---------- case card ---------- */
const caseCard = (c, i) => `<article class="case" data-case="${c.id}" data-cat="${c.cat.join(' ')}" tabindex="0" role="button" aria-label="Open case study: ${c.t}">
  <div class="case-art">${TI.caseArt(c.art, i * 17 + 5)}<div class="metric"><b>${c.m[0]}</b><small>${c.m[1]}</small></div></div>
  <div class="case-meta"><span>${c.ind}</span><span>${c.cat.map(x => ({ web: 'Web', mobile: 'Mobile', ai: 'AI / ML', enterprise: 'Enterprise', ecommerce: 'E-commerce' })[x]).join(' · ')}</span></div>
  <h3>${c.t}</h3><p>${c.p}</p>
  <div class="case-stack">${c.stack.map(s => `<span>${s}</span>`).join('')}</div>
</article>`;

/* ---------- counter (hero signature) ---------- */
const counter = () => `
<div class="counter" data-counter>
  <div class="term">
    <div class="term-tabs" role="tablist" aria-label="Triple i POS editions">
      ${P.pos.editions.map((e, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-ed="${e.id}" data-short="" style="--c:${e.c}"><i></i><span>${e.short}</span></button>`).join('')}
    </div>
    <div class="term-screen">
      <div class="term-head"><span>TRIPLE i POS</span><span class="live">OFFLINE-READY</span></div>
      <div class="term-store"><span data-t-store></span><small data-t-area></small></div>
      <div class="term-lines" data-t-lines aria-live="polite"></div>
      <div class="term-foot">
        <div class="term-total"><small>TOTAL</small><strong data-t-total>৳ 0</strong></div>
        <div class="term-pay" data-t-pay></div>
      </div>
    </div>
    <div class="term-scan" data-t-scan></div>
  </div>
  <div class="term-slot"></div>
  <div class="receipt-wrap"><div class="receipt" data-t-receipt></div></div>
  <div class="counter-note"><b>Back office</b><span class="sync"><i></i><span data-t-sync>Posted to Accounts</span></span><span class="muted" data-t-note></span></div>
</div>`;

/* =================================================================== */
TI.views = {};

TI.views.home = () => `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${rail('Software company · <b>Gulshan, Dhaka</b> &amp; <b>Austin, TX</b>', 'red')}
      <h1 class="hero-title" data-split>${lines(['<em class="t-run">Run</em> the counter.', '<em class="t-build">Build</em> the platform.'])}</h1>
      <p class="hero-sub" data-reveal>Triple i makes ready-to-run software for Bangladeshi shops, pharmacies, restaurants, schools, clinics and factories. We also build custom web, mobile and AI products for companies worldwide.</p>
      <div class="hero-cta" data-reveal>${btn('Explore 10 products', '#products')}${btn('Start a custom project', '#services', 'btn--ghost')}</div>
      <div class="hero-meta" data-reveal><span><b><span data-count="50">50</span>+</b>projects delivered</span><span><b>10</b>business products</span><span><b>2</b>offices, 12 hours apart</span></div>
    </div>
    <div class="hero-stage" data-hero-stage>${counter()}</div>
  </div>
</section>

<div class="marquee" aria-label="Industries we build for"><div class="marquee-track" data-marquee>${[0, 1].map(k => TI.industries.map(x => `<span class="marquee-item"${k ? ' aria-hidden="true"' : ''}><span>${x.en}</span><span class="bn">${x.bn}</span><i class="sep" style="--c:${x.c}"></i></span>`).join('')).join('')}</div></div>

<section class="section"><div class="wrap">
  <div class="shead">${rail('Two ways to work with us')}<h2 data-split>${lines(['Software you can switch on tomorrow,', 'or software nobody has built yet.'])}</h2><p data-reveal>Bangladeshi businesses buy our products. Companies abroad hire our teams. Both get the same engineers and the same project discipline.</p></div>
  <div class="doors">
    <a class="door door--prod" href="#products" data-reveal>
      ${rail('For businesses in Bangladesh', 'red')}
      <h3>Ready-made business software</h3>
      <p>Ten products for retail, pharmacy, restaurants, tile showrooms, factories, schools and hospitals. Set up in days, supported in Bangla.</p>
      <div class="door-list">${TI.products.map(p => `<span class="chip"><i class="dot" style="--c:${famC(p.fam)}"></i>${prodName(p)}</span>`).join('')}</div>
      <span class="door-go">${I.arrow}</span>
      <div class="door-art" aria-hidden="true" data-parallax="-40">${TI.brand.mark()}</div>
    </a>
    <a class="door door--svc" href="#services" data-reveal>
      ${rail('For companies worldwide', 'blue')}
      <h3>Custom engineering, PMP-led</h3>
      <p>Web, mobile and AI products built by engineers in Dhaka, with a certified project manager and a weekly demo on every engagement.</p>
      <div class="door-stack" aria-hidden="true"><span>sprint 14 · demo Thu 10:00 CST</span><span>risk register · 2 open · 0 red</span><span>main → production · deployed 09:12</span></div>
      <div class="door-list">${['Web apps', 'Mobile apps', 'AI & ML', 'Cloud & DevOps', 'UI/UX', 'QA'].map(s => `<span class="chip">${s}</span>`).join('')}</div>
      <span class="door-go">${I.arrow}</span>
    </a>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="shead">${rail('The suite · <b>10 products</b>', 'red')}<h2 data-split>${lines(['Ten products,', 'tied into one knot.'])}</h2><p data-reveal>Each product works on its own. Together they share one ledger, so a sale at the counter updates stock, books and payroll without anyone re-typing it.</p></div>
  <div class="suite">
    <div class="suite-list">${suiteList()}</div>
    <div class="suite-map" data-knot>${TI.knot()}</div>
  </div>
</div></section>

<section class="flow" data-flow><div class="wrap">
  <div class="flow-pin">
    <div class="flow-head" style="grid-column:1/-1;order:-1;display:none"></div>
    <div class="flow-steps">
      <div style="display:flex;flex-direction:column;gap:18px;margin-bottom:34px" class="flow-title">${rail('Follow one sale · <b>৳ 327</b>', 'red')}<h2 style="font-size:var(--t-2xl)">One sale.<br>Five modules.<br>Nobody re-types it.</h2></div>
      ${TI.saleFlow.map((s, i) => `<div class="flow-step${i === 0 ? ' is-on' : ''}" style="--c:${s.c};order:${i * 2 + 1}" data-step="${i}"><span class="t"><span class="code" data-f="${['commerce', 'commerce', 'ops', 'ops', 'inst'][i]}">${s.code}</span>${s.t}</span><h3>${s.h}</h3><p>${s.p}</p></div>`).join('')}
    </div>
    <div class="flow-stage">
      <div class="flow-amount"><i></i><span>৳ 327 · bKash · INV-2611-0418</span></div>
      ${TI.flowCards().map((c, i) => `<div class="flow-card${i === 0 ? ' is-on' : ''}" style="order:${i * 2 + 2}" data-card="${i}">${c}</div>`).join('')}
      <div class="flow-progress"><span data-flow-bar></span></div>
    </div>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="shead">${rail('Triple i POS · <b>4 editions</b>', 'red')}<h2 data-split>${lines(['One POS,', 'four very different counters.'])}</h2><p data-reveal>A grocery counter weighs dal. A pharmacy tracks batches. A restaurant sends tickets to the kitchen. A tile showroom sells square feet in boxes.</p></div>
  <div class="posfam">${posCards()}</div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap ask" data-ask>
  <div class="ask-copy">
    ${rail('Triple i LLM · <b>private AI</b>', 'green')}
    <h2 data-split>${lines(['Ask your business', 'a question. <span class="bn">বাংলায়।</span>'])}</h2>
    <p class="lead" data-reveal>Owners ask in Bangla or English. Triple i LLM answers from your own sales, stock, ledger and attendance data, on a server you control, and shows where each number came from.</p>
    <div class="ask-qs" data-reveal>${TI.askQs.map((q, i) => `<button class="ask-q" type="button" data-q="${i}" aria-pressed="${i === 0}"><span><span class="${q.bn ? 'bn' : ''}">${q.q}</span><small>${q.bn ? q.en : q.en}</small></span>${I.arrow}</button>`).join('')}</div>
  </div>
  <div class="chat" data-reveal>
    <div class="chat-top">${TI.brand.mark()}<b>Triple i LLM</b><small>PRIVATE · YOUR SERVER</small></div>
    <div class="chat-log" data-chat-log><div class="msg msg--me">${TI.askQs[0].q}</div>${TI.chatAnswer(TI.askQs[0])}</div>
    <form class="chat-input" data-chat-form><label class="vh" for="chat-q-home">Ask a question</label><input id="chat-q-home" placeholder="প্রশ্ন লিখুন… or type in English" autocomplete="off"><button type="submit">Ask</button></form>
  </div>
</div></section>

<section class="band section"><span class="tear-top"></span><div class="wrap">
  <div class="shead">${rail('Custom engineering · <b>for teams worldwide</b>', 'blue')}<h2 data-split>${lines(['Custom software, run the way', 'a PMP runs a project.'])}</h2><p data-reveal>Engineers in Dhaka, partnerships in Austin, and a certified project manager on every engagement. You get a weekly demo, a live risk register and a date we keep.</p></div>
  <div class="svc" data-svc>
    <div class="svc-list">${TI.services.map((s, i) => `<div class="svc-row${i === 0 ? ' is-on' : ''}" data-svc-i="${i}" tabindex="0" role="button" aria-pressed="${i === 0}"><h3>${s.t}</h3><span class="tag">${s.tag}</span></div>`).join('')}</div>
    <div class="svc-detail" data-svc-detail></div>
  </div>
  <div class="stats">${TI.stats.map(s => `<div class="stat"><strong><span data-count="${s.n}">${s.n}</span>${s.s}</strong><span>${s.l}</span></div>`).join('')}</div>
  <div class="process" data-process>${TI.process.map((p, i) => `<div class="proc"><span class="n">STEP ${i + 1} OF 4</span><h4>${p.t}</h4><p>${p.p}</p><span class="dur">${p.dur}</span></div>`).join('')}</div>
  <div class="mt-l">${btn('See how we deliver', '#services')}</div>
<span class="tear-bot"></span></div></section>

<section class="section" data-work-h>
  <div class="wrap"><div class="shead">${rail('Selected work · <b>6 projects</b>', 'blue')}<h2 data-split>${lines(['Platforms we have shipped', 'for clients.'])}</h2><p data-reveal><a class="link-arrow" href="#work">All case studies ${I.arrow}</a></p></div></div>
  <div class="work-h"><div class="work-track" data-work-track>${TI.cases.map(caseCard).join('')}</div></div>
</section>

${quotesBlock()}
${ctaBand('See it running on|your own data.')}`;

function posCards() {
  const vis = {
    grocery: `<div class="vg-scale"><span class="ln"><span>PLU 2041 · MASOOR DAL</span><span>@ ৳140/kg</span></span><span class="rd tnum" data-vg-scale>1.250<small> kg</small></span><span class="ln"><span>SCALE · COUNTER 3</span><span>৳ 175</span></span></div>`,
    pharmacy: `<div class="vg-exp">${[['OM1182 · exp 01/27', 28, 'var(--warn)'], ['OM1240 · exp 09/27', 74, 'var(--ok)'], ['OM0977 · exp 12/26', 8, 'var(--bad)']].map(b => `<div><span class="mono" style="font-size:10.5px">${b[0]}</span><span class="pill" style="height:18px">${b[1]}%</span><span class="bar-mini" style="--c:${b[2]}"><span style="width:${b[1]}%;background:${b[2]}"></span></span></div>`).join('')}</div>`,
    restaurant: `<div class="vg-tables">${['busy', '', 'busy', 'bill', '', 'busy', 'busy', ''].map((s, i) => `<span class="${s}">T${i + 1}</span>`).join('')}</div>`,
    tiles: `<div class="vg-tiles"><div class="floor">${Array.from({ length: 36 }, (_, i) => `<i class="${i % 6 < 5 && i < 30 ? 'on' : ''}"></i>`).join('')}</div><div class="calc">12 × 12 ft<br>+5% waste<b>10 boxes</b>S-14 · Cal 3</div></div>`
  };
  return P.pos.editions.map((e, i) => `<article class="posc" style="--c:${e.c}" data-reveal>
    <span class="num"><span>EDITION ${i + 1} OF 4</span><span>POS</span></span>
    <h3>${e.name}</h3><p>${e.pitch}</p>
    <ul>${e.feats.slice(0, 4).map(x => `<li>${x}</li>`).join('')}</ul>
    <div class="posc-vis" style="--c:${e.c}">${vis[e.id]}</div>
    <a class="posc-go" href="#product-pos-${e.id}" aria-label="${e.name} POS"></a>
  </article>`).join('');
}

function quotesBlock() {
  return `<section class="section" style="padding-top:0"><div class="wrap">
  <div class="shead">${rail('Clients on the record')}<h2 data-split>${lines(['What clients say', 'after launch.'])}</h2></div>
  <div class="quotes" data-quotes>
    <div class="quote-main">${TI.quotes.map((q, i) => `<figure class="quote${i === 0 ? ' is-on' : ''}" data-quote="${i}"><blockquote>${q.q}</blockquote><figcaption><span class="avatar" style="--c:${q.c}">${q.n.split(' ').map(w => w[0]).join('')}</span><span><strong>${q.n}</strong><span>${q.r}</span></span></figcaption></figure>`).join('')}</div>
    <div class="quote-nav" role="tablist" aria-label="Testimonials">${TI.quotes.map((q, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-quote-btn="${i}">${q.r.split(', ')[1]}</button>`).join('')}</div>
  </div></div></section>`;
}

/* ---------- products ---------- */
TI.views.products = () => `
${pageHero({ crumbs: [['Home', '#home'], ['Products', '']], h1: ['Ten products.', 'One ledger.'], lead: 'Business software built in Bangladesh for the way Bangladeshi businesses sell, stock, pay and report. Start with one product and add the rest when you are ready.', aside: `<div style="display:flex;flex-wrap:wrap;gap:6px">${['commerce', 'ops', 'inst', 'ai'].map(k => `<span class="chip"><i class="dot" style="--c:${famC(k)}"></i>${TI.families[k].name} · ${TI.products.filter(p => p.fam === k).length}</span>`).join('')}</div>${btn('Book a demo', '#contact')}` })}
<section class="section--tight" style="padding-top:0"><div class="wrap">
  <div class="filters" data-filters role="group" aria-label="Filter products by industry">
    <span class="lbl">Industry</span>
    <button class="chip" type="button" aria-pressed="true" data-filter="all">All</button>
    ${TI.industries.map(x => `<button class="chip" type="button" aria-pressed="false" data-filter="${x.id}">${x.en}</button>`).join('')}
    <span class="count" data-count-label>Showing 10 products</span>
  </div>
  <div class="catalog" data-catalog>
    ${TI.products.map(p => `<article class="pcard${p.id === 'llm' ? ' pcard--wide' : ''}" data-ind="${p.ind.join(' ')}" style="--fam-c:${famC(p.fam)}">
      <div class="pcard-top">${code(p)}<span class="fam">${TI.families[p.fam].name}</span></div>
      <h3>${prodName(p)}<small>${p.tagline}</small></h3>
      <ul>${p.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
      ${p.id === 'pos' ? `<div style="display:flex;flex-wrap:wrap;gap:6px;position:relative;z-index:2">${p.editions.map(e => `<a class="chip" href="#product-pos-${e.id}"><i class="dot" style="--c:${e.c}"></i>${e.short}</a>`).join('')}</div>` : ''}
      <div class="pcard-foot"><span class="bn">${p.bn}</span><span class="go">View ${I.arrow}</span></div>
      <a class="stretch" href="#product-${p.id}" aria-label="${p.name}"></a>
    </article>`).join('')}
    <article class="pcard pcard--soon" data-ind="all">
      <div class="pcard-top"><span class="code" style="background:transparent;color:var(--muted);box-shadow:inset 0 0 0 1px var(--line-2)">NEXT</span><span class="fam">In development</span></div>
      <h3>More on the way<small>We add products when enough customers ask for the same thing.</small></h3>
      <div class="pcard-foot"><span>Need something specific?</span><span class="go">Tell us ${I.arrow}</span></div>
      <a class="stretch" href="#contact" aria-label="Request a product"></a>
    </article>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="shead">${rail('Bundles · <b>4 starting points</b>', 'blue')}<h2 data-split>${lines(['Start from a bundle', 'built for your trade.'])}</h2><p data-reveal>Most customers run two to four products together. These are the combinations we set up most often.</p></div>
  <div class="bundles">${TI.bundles.map(b => `<div class="bundle" data-reveal><h3>${b.name}</h3><div class="eq">${b.items.map((id, i) => `${i ? '<span>+</span>' : ''}${code(P[id])}`).join('')}</div><p>${b.p}</p><span class="who">${b.who}</span></div>`).join('')}</div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="shead">${rail('Why Triple i')}<h2 data-split>${lines(['Built for how business', 'works here.'])}</h2><p data-reveal>Imported software assumes reliable internet, card payments and English-speaking staff. Ours does not.</p></div>
  <div class="why">${TI.whyProducts.map(w => `<div data-reveal style="--c:${w.c}"><span class="ico">${I[w.ico]}</span><h3>${w.t}</h3><p>${w.p}</p></div>`).join('')}</div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="shead">${rail('Integrations · <b>12</b>', 'green')}<h2 data-split>${lines(['Connected to the wallets,', 'devices and couriers you use.'])}</h2></div>
  <div class="integr">${TI.integrations.map(x => `<div data-reveal><strong>${x[0]}</strong><span>${x[1]}</span><small>${x[2]}</small></div>`).join('')}</div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="shead">${rail('Typical rollout · <b>one outlet</b>', 'red')}<h2 data-split>${lines(['Live in a week,', 'not a quarter.'])}</h2><p data-reveal>Chains and factories take longer. We plan those rollouts outlet by outlet, so each branch goes live on a known date.</p></div>
  <div class="timeline">${TI.rollout.map(r => `<div class="tl" data-reveal><span class="d">${r.d}</span><h4>${r.t}</h4><p>${r.p}</p></div>`).join('')}</div>
</div></section>
${faqBlock(TI.productFaqs)}
${ctaBand('Pick a product.|We will show you|your counter.')}`;

/* ---------- product detail ---------- */
TI.views.product = (id, ed) => {
  const p = P[id]; if (!p) return TI.views.home();
  const isPos = id === 'pos'; const edition = isPos ? (p.editions.find(e => e.id === ed) || p.editions[0]) : null;
  const vis = id === 'llm' ? `<div class="chat" style="min-height:520px" data-ask-chat><div class="chat-top">${TI.brand.mark()}<b>Triple i LLM</b><small>PRIVATE · YOUR SERVER</small></div><div class="chat-log" data-chat-log><div class="msg msg--me">${TI.askQs[2].q}</div>${TI.chatAnswer(TI.askQs[2])}</div><form class="chat-input" data-chat-form><label class="vh" for="chat-q-llm">Ask a question</label><input id="chat-q-llm" placeholder="প্রশ্ন লিখুন… or type in English" autocomplete="off"><button type="submit">Ask</button></form></div>`
    : isPos ? `<div data-pos-mock>${TI.mockPOS(edition.id)}</div>` : TI.mockFor(id)();
  const others = p.connects.map(cid => P[cid]);
  return `
<section class="pd-hero" style="--fam:${famC(p.fam)}"><div class="wrap pd-grid">
  <div class="pd-copy">
    <nav class="crumbs mono" style="font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;display:flex;gap:8px" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><a href="#products">Products</a><span>/</span><span>${prodName(p)}</span></nav>
    <div style="display:flex;gap:10px;align-items:center">${code(p)}<span class="mono muted" style="font-size:11px;text-transform:uppercase;letter-spacing:.06em">${p.short}</span></div>
    <h1 data-split><span class="ln"><span><small>Triple i</small></span></span>${lines([prodName(p)])}</h1>
    <p class="lead" data-reveal>${p.tagline} ${p.desc}</p>
    <p class="bn-line" data-reveal>${p.bn}</p>
    ${isPos ? `<div class="variant-tabs" role="tablist" aria-label="POS editions" data-pos-tabs>${p.editions.map(e => `<button class="chip" type="button" role="tab" aria-pressed="${e.id === edition.id}" data-ed="${e.id}"><i class="dot" style="--c:${e.c}"></i>${e.name}</button>`).join('')}</div>` : ''}
    <div class="hero-cta" data-reveal>${btn('Book a demo', '#contact')}${btn('See plans', '#product-' + id + (ed ? '-' + ed : '') + '', 'btn--ghost" data-scroll-to="plans')}</div>
  </div>
  <div class="pd-vis" data-reveal>${vis}</div>
</div></section>

<div class="marquee" aria-label="Built for"><div class="marquee-track" data-marquee>${[0, 1].map(k => p.ind.concat(p.ind.length < 4 ? p.ind : []).map(iid => { const x = TI.industries.find(z => z.id === iid); return `<span class="marquee-item"${k ? ' aria-hidden="true"' : ''}><span>${x.en}</span><span class="bn">${x.bn}</span><i class="sep" style="--c:${x.c}"></i></span>`; }).join('')).join('')}</div></div>

${isPos ? `<section class="section"><div class="wrap">
  <div class="shead">${rail('Editions · <b>4</b>', 'red')}<h2 data-split>${lines(['Pick the edition', 'that matches your counter.'])}</h2><p data-reveal>All four share the same back office, reports and integrations. Chains can run different editions in different outlets.</p></div>
  <div class="posfam">${posCards()}</div>
</div></section>` : ''}

<section class="section${isPos ? '" style="padding-top:0' : ''}"><div class="wrap">
  <div class="shead">${rail('What it does')}<h2 data-split>${lines([isPos ? 'Everything around the sale,' : 'What ' + prodName(p) + ' handles,', isPos ? 'not just the sale.' : 'so your team does not have to.'])}</h2></div>
  <div class="feat-groups">${p.groups.map(g => `<div class="fg" data-reveal><h3><i style="--c:${g.c}"></i>${g.t}</h3><ul>${g.items.map(it => `<li><strong>${it[0]}</strong><span>${it[1]}</span></li>`).join('')}</ul></div>`).join('')}</div>
</div></section>

${isPos ? tilesWidget() : ''}
${id === 'hms' ? `<section class="section" style="padding-top:0"><div class="wrap"><div class="widget" data-reveal><div class="widget-copy">${rail('Front desk', 'green')}<h3>The waiting room knows whose turn is next.</h3><p>Patients book a serial by phone, app or at the counter. When their turn is three away, they get an SMS, so the waiting room stays half as full.</p></div><div class="widget-ui">${TI.mockHospital()}</div></div></div></section>` : ''}

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="shead">${rail('Works with')}<h2 data-split>${lines(['Connected to the rest', 'of the suite.'])}</h2><p data-reveal>${prodName(p)} shares customers, items and ledgers with these products, so nothing is entered twice.</p></div>
  <div class="connects">${others.map(o => `<a class="connect" href="#product-${o.id}" data-reveal>${code(o)}<span><strong>${o.name}</strong><span>${o.short}</span></span></a>`).join('')}<a class="connect" href="#products" data-reveal><span class="code" style="background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line-2)">ALL</span><span><strong>All products</strong><span>See the full suite</span></span></a></div>
</div></section>

<section class="section" style="padding-top:0" id="plans"><div class="wrap">
  <div class="shead">${rail('Plans <span class="draft">Prices to confirm</span>')}<h2 data-split>${lines(['Cloud, on-premise', 'or built for your group.'])}</h2><p data-reveal>Prices are quoted after a short demo, once we know your outlets, users and devices.</p></div>
  <div class="plans">
    <div class="plan" data-reveal><h3>Cloud</h3><div class="price">৳ [price]<small>per outlet / month</small></div><p>Hosted by us, updated automatically, backed up daily.</p><ul>${['Unlimited bills and items', 'Mobile owner app', 'Phone and WhatsApp support'].map(x => `<li>${I.check}${x}</li>`).join('')}</ul>${btn('Start with Cloud', '#contact', 'btn--sm')}</div>
    <div class="plan plan--pick" data-reveal><h3>On-premise</h3><div class="price">৳ [price]<small>one-time licence + yearly support</small></div><p>Runs on your own server. Your data never leaves your building.</p><ul>${['Perpetual licence', 'Yearly updates and support', 'On-site setup and training'].map(x => `<li>${I.check}${x}</li>`).join('')}</ul>${btn('Talk to sales', '#contact', 'btn--sm')}</div>
    <div class="plan" data-reveal><h3>Group</h3><div class="price">Custom<small>for chains and multi-company groups</small></div><p>Central control across companies, branches and warehouses.</p><ul>${['Consolidated reporting', 'Custom modules and integrations', 'Dedicated account manager'].map(x => `<li>${I.check}${x}</li>`).join('')}</ul>${btn('Plan a rollout', '#contact', 'btn--sm')}</div>
  </div>
</div></section>
${faqBlock(TI.productFaqs)}
${ctaBand('See ' + prodName(p) + '|on your own data.')}`;
};

function tilesWidget() {
  return `<section class="section" style="padding-top:0"><div class="wrap"><div class="widget" data-tiles data-reveal>
    <div class="widget-copy">${rail('Tiles edition · try it', 'red')}<h3>Square feet in, boxes out.</h3><p>Your salesperson types the room size. Triple i POS adds wastage, converts to boxes and pieces for the tile you pick, and reserves stock from one shade and caliber so the floor matches.</p></div>
    <div class="widget-ui">
      <div class="calc-grid">
        <div class="field"><label for="t-len">Room length (ft)</label><input class="input tnum" id="t-len" type="number" min="1" max="200" value="12" inputmode="decimal"></div>
        <div class="field"><label for="t-wid">Room width (ft)</label><input class="input tnum" id="t-wid" type="number" min="1" max="200" value="14" inputmode="decimal"></div>
        <div class="field"><label for="t-tile">Tile</label><select class="select" id="t-tile"><option value="60x60|4|15.5|95">Porcelain 60×60 · 4 pcs/box · 15.5 sft</option><option value="80x80|3|20.67|140">Porcelain 80×80 · 3 pcs/box · 20.67 sft</option><option value="30x30|11|10.65|60">Floor 30×30 · 11 pcs/box · 10.65 sft</option><option value="60x120|2|15.5|165">Slab 60×120 · 2 pcs/box · 15.5 sft</option></select></div>
        <div class="field"><label for="t-waste">Wastage <span class="muted tnum" data-waste-out>5%</span></label><input class="range" id="t-waste" type="range" min="0" max="15" value="5"></div>
      </div>
      <div class="calc-out"><div><small>Area + wastage</small><strong data-o-area>176 sft</strong></div><div class="hl"><small>Boxes</small><strong data-o-box>12</strong></div><div><small>Price</small><strong data-o-price>৳ 17,670</strong></div></div>
      <div class="floorplan" data-floor aria-hidden="true"></div>
      <p class="muted mt-s" style="font-size:13px" data-o-note>Reserved from lot P60-2611 · Shade S-14 · Caliber 3 · Godown 2</p>
    </div></div></div></section>`;
}

/* ---------- services ---------- */
TI.views.services = () => `
${pageHero({ crumbs: [['Home', '#home'], ['Services', '']], h1: ['Custom software,', 'delivered on the', 'date we promised.'], lead: 'Web, mobile and AI products built by engineers in Dhaka, managed by PMP-certified project leads, for companies worldwide.', aside: `<span class="rail">Engineering <b>Dhaka</b> · Partnerships <b>Austin</b></span>${btn('Get a free consultation', '#contact-project')}` })}
<section class="section--tight" style="padding-top:0"><div class="wrap">
  <div class="svc-cards">${TI.services.map((s, i) => `<div class="svc-card" data-reveal style="--c:${['var(--red)', 'var(--blue)', 'var(--green)', 'var(--amber)'][i % 4]}"><span class="ico">${I[s.ico]}</span><h3>${s.t}</h3><p>${s.p}</p><span class="stack">${s.stack.join(' · ')}</span></div>`).join('')}</div>
</div></section>

<section class="section"><div class="wrap">
  <div class="shead">${rail('Engagement models · <b>3</b>', 'blue')}<h2 data-split>${lines(['Three ways to', 'hire the team.'])}</h2><p data-reveal>Every engagement starts with a free consultation and a written proposal. You choose how to pay once you know the scope.</p></div>
  <div class="models">${TI.models.map(m => `<div class="model" data-reveal><h3>${m.t}</h3><p>${m.p}</p><dl>${m.dl.map(d => `<dt>${d[0]}</dt><dd>${d[1]}</dd>`).join('')}</dl></div>`).join('')}</div>
</div></section>

<section class="band section"><span class="tear-top"></span><div class="wrap">
  <div class="report">
    <div class="report-copy">${rail('Every Thursday', 'blue')}<h2 data-split>${lines(['A status report', 'you can audit.'])}</h2>
      <ul data-reveal>${[['Red, amber or green', 'per workstream, with the reason in one line.'], ['Burn-down and budget', 'against the plan you signed, not a new one.'], ['Risks and decisions', 'logged with an owner and a due date.'], ['A live demo', 'of working software, every week.']].map(x => `<li>${I.check}<span><b>${x[0]}</b> ${x[1]}</span></li>`).join('')}</ul>
    </div>
    ${TI.frame('Weekly status · Week 14', 'Thu 10:00 CST · 20:00 BST', `
      <div class="app-h"><h5>Client portal rebuild</h5><span class="rag" style="--c:var(--warn)"><i></i>Amber overall</span></div>
      <div class="kpis"><div class="kpi"><small>Schedule</small><strong>On date</strong></div><div class="kpi"><small>Budget used</small><strong>58% <em style="color:var(--muted)">of plan 61%</em></strong></div><div class="kpi"><small>Open risks</small><strong>2 <em style="color:var(--warn)">1 amber</em></strong></div></div>
      ${TI.projBody()}
    `, { code: 'PRJ', fam: 'ops', c: 'var(--cyan)', cls: 'report-app' })}
  </div>
  <div class="process" data-process>${TI.process.map((p, i) => `<div class="proc"><span class="n">STEP ${i + 1} OF 4</span><h4>${p.t}</h4><p>${p.p}</p><span class="dur">${p.dur}</span></div>`).join('')}</div>
<span class="tear-bot"></span></div></section>

<section class="section"><div class="wrap">
  <div class="shead">${rail('Stack')}<h2 data-split>${lines(['Tools we choose for', 'the job, not the fashion.'])}</h2><p data-reveal>We pick the stack from your requirements, your team and who maintains it after launch.</p></div>
  <div class="stack-grid">${TI.stack.map(s => `<div class="stack-col" data-reveal><h4>${s[0]}</h4>${s[1].map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div>
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="shead">${rail('Recent work', 'blue')}<h2 data-split>${lines(['Three of the', 'platforms we shipped.'])}</h2><p data-reveal><a class="link-arrow" href="#work">All case studies ${I.arrow}</a></p></div>
  <div class="work-grid">${TI.cases.slice(0, 3).map(caseCard).join('')}</div>
</div></section>
${faqBlock([
  ['How long does a project take?', 'MVPs usually take 6–10 weeks, mid-size applications 3–5 months and enterprise platforms 6–12 months. You get a dated plan after discovery.'],
  ['How do you price?', 'Fixed price for well-defined scope, time and materials for evolving products, or a monthly dedicated team. Every engagement starts with a free consultation and a written proposal.'],
  ['How do you work across time zones?', 'Your project manager keeps a daily overlap window with your team and runs the weekly demo at a time that suits you.'],
  ['Do you support the product after launch?', 'Yes. SLA-backed maintenance covers bug fixes, security updates, monitoring and new features.'],
  ['Who owns the code?', 'You do. Source code and IP transfer to you on payment, as written in the contract.']
], 'Before you send the brief')}
${ctaBand('Tell us what you|want to build.')}`;

/* ---------- work ---------- */
TI.views.work = () => `
${pageHero({ crumbs: [['Home', '#home'], ['Work', '']], h1: ['Software we shipped.', 'Results clients measured.'], lead: 'Healthcare portals, marketplaces, fleet systems and AI engines, built for clients across five industries.' })}
<section class="section--tight" style="padding-top:0"><div class="wrap">
  <div class="filters" data-work-filters role="group" aria-label="Filter case studies">
    <span class="lbl">Type</span>
    ${[['all', 'All'], ['web', 'Web'], ['mobile', 'Mobile'], ['ai', 'AI / ML'], ['enterprise', 'Enterprise'], ['ecommerce', 'E-commerce']].map((x, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-wfilter="${x[0]}">${x[1]}</button>`).join('')}
    <span class="count" data-wcount>6 projects</span>
  </div>
  <div class="work-grid mt-m" data-work-grid>${TI.cases.map(caseCard).join('')}</div>
</div></section>
${quotesBlock()}
${ctaBand('Your project|could be next.')}`;

/* ---------- about ---------- */
TI.views.about = () => `
${pageHero({ crumbs: [['Home', '#home'], ['Company', '']], h1: ['A software company', 'that runs on', 'project discipline.'], lead: 'Triple i was founded on a simple belief: most software projects fail because of unclear requirements, poor communication and missed deadlines, not bad code. We built a company where engineering and project management carry equal weight.' })}
<section class="section--tight" style="padding-top:0"><div class="wrap">
  <div class="three-i">${[['Innovative', 'var(--red)', 'We ship products as well as projects: ten of them, built around how Bangladeshi businesses actually work.'], ['Ingenious', 'var(--blue)', 'Practical engineering. Offline billing, Bangla screens, VAT formats: the unglamorous details that make software usable.'], ['Intelligent', 'var(--green)', 'AI where it earns its place, from recommendation engines for clients to Triple i LLM across our own suite.']].map((x, i) => `<div class="ii" data-reveal style="--c:${x[1]}"><span class="glyph" aria-hidden="true">ı</span><h3>${x[0]}</h3><p>${x[2]}</p></div>`).join('')}</div>
</div></section>
<section class="section"><div class="wrap story">
  <h2 data-split>${lines(['Our story'])}</h2>
  <div class="cols" data-reveal><p>Our founder, a PMP-certified professional with deep roots in software engineering, watched promising projects fail for reasons that had nothing to do with code. Requirements drifted, clients were kept in the dark, dates slipped.</p><p>Triple i was set up to do the opposite. Today we build custom software for clients in healthcare, e-commerce, fintech, education and logistics, and we sell our own products to businesses across Bangladesh.</p><p><b>Our mission:</b> reliable, modern software for businesses of every size, delivered on time and within budget, and supported long after launch.</p></div>
</div></section>
<section class="band section"><span class="tear-top"></span><div class="wrap leader">
  <div class="leader-photo" data-reveal><span class="mono-big">MM</span>${TI.brand.mark()}<span class="note draft" style="color:var(--night-fg)">Portrait to come</span></div>
  <div class="leader-copy">
    <span class="role">Founder &amp; CEO · PMP</span>
    <h3 data-split>${lines(['MD. Moniruzzaman'])}</h3>
    <p data-reveal style="color:var(--night-muted)">With long experience in software development and project management, Moniruzzaman leads Triple i with technical depth and PMP-certified project leadership. His aim is world-class software delivered with the discipline, transparency and reliability enterprise clients expect.</p>
    <div class="chips" data-reveal>${['Project management', 'Software architecture', 'AI strategy', 'Agile / Scrum', 'Digital transformation'].map(s => `<span class="chip" style="background:var(--night-2);color:var(--night-fg);box-shadow:inset 0 0 0 1px var(--night-line)">${s}</span>`).join('')}</div>
  </div>
<span class="tear-bot"></span></div></section>
<section class="section"><div class="wrap">
  <div class="shead">${rail('Offices · <b>2</b>', 'blue')}<h2 data-split>${lines(['Dhaka and Austin,', 'twelve hours apart.'])}</h2><p data-reveal>Engineering and product support work from Gulshan. Client partnerships for North America run from Austin.</p></div>
  <div class="ftr-offices" style="margin-top:0">${TI.offices.map(o => officeCard(o, true)).join('')}</div>
</div></section>
<section class="section" style="padding-top:0"><div class="wrap"><div class="stats stats--light" style="margin-top:0">${TI.stats.map(s => `<div class="stat"><strong><span data-count="${s.n}">${s.n}</span>${s.s}</strong><span>${s.l}</span></div>`).join('')}</div></div></section>
${ctaBand('Work with us,|or join us.')}`;

function officeCard(o, light) {
  const st = light ? ' style="box-shadow:inset 0 0 0 1px var(--line);background:var(--surface)"' : '';
  return `<div class="office"${st} data-reveal><h5>${o.city}</h5><div class="clock" data-clock="${o.tz}">--:--<small>local time</small></div><span${light ? ' class="muted"' : ' style="color:var(--night-muted)"'}>${o.role}</span><address${light ? ' style="color:var(--ink-2)"' : ''}>${o.addr}</address><div class="contact"><span class="tnum">${o.phone}</span><span>${o.email}</span></div></div>`;
}
TI.officeCard = officeCard;

/* ---------- careers ---------- */
TI.views.careers = () => `
${pageHero({ crumbs: [['Home', '#home'], ['Careers', '']], h1: ['Build software', 'Bangladesh uses', 'every day.'], lead: 'Work on client platforms for companies abroad and on our own products, used by shops, schools and clinics across the country. Remote-first, with real ownership.', aside: `<span class="rail"><b>${TI.jobs.length} open roles</b></span>${btn('See open roles', '#careers', '" data-scroll-to="roles')}` })}
<section class="section--tight" style="padding-top:0"><div class="wrap">
  <div class="perks">${TI.perks.map(x => `<div class="perk" data-reveal style="--c:${x.c}"><span class="ico">${I[x.ico]}</span><h3>${x.t}</h3><p>${x.p}</p></div>`).join('')}</div>
</div></section>
<section class="section" id="roles"><div class="wrap">
  <div class="shead">${rail('Open roles · <b>' + TI.jobs.length + '</b>', 'red')}<h2 data-split>${lines(['Open roles'])}</h2></div>
  <div class="filters" data-job-filters role="group" aria-label="Filter roles" style="position:static;margin-bottom:8px">
    <span class="lbl">Team</span>${['All', 'Engineering', 'Delivery'].map((x, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-jfilter="${x}">${x}</button>`).join('')}
  </div>
  <div class="jobs">${TI.jobs.map(j => `<article class="job" data-dept="${j.dept}" data-reveal>
    <div><h3>${j.t}</h3><div class="dept">${j.dept} · ${j.place}</div></div>
    <div class="cell"><small>Salary / month</small><span>${j.sal}</span></div>
    <div class="cell"><small>Experience</small><span>${j.exp}</span></div>
    <div class="cell"><small>Apply by</small><span>${j.dl}</span></div>
    <span class="go">${I.arrow}</span>
    <a class="stretch" href="#job-${j.id}" aria-label="${j.t}"></a>
  </article>`).join('')}</div>
  <div class="widget mt-l" data-reveal><div class="widget-copy"><h3>Don't see your role?</h3><p>We are always looking for strong engineers, designers and project managers. Send your CV and tell us what you would like to work on.</p></div><div class="widget-ui" style="display:flex;align-items:center">${btn('Send your CV', '#contact-careers')}</div></div>
</div></section>`;

TI.views.job = (jid) => {
  const j = TI.jobs.find(x => x.id === jid); if (!j) return TI.views.careers();
  return `
${pageHero({ crumbs: [['Home', '#home'], ['Careers', '#careers'], [j.t, '']], h1: [j.t], lead: j.about, aside: `<div style="display:flex;flex-wrap:wrap;gap:6px"><span class="chip">${j.dept}</span><span class="chip">${j.type}</span><span class="chip">${j.place}</span></div>` })}
<section class="section--tight" style="padding-top:0"><div class="wrap jd">
  <div class="jd-main">
    <div data-reveal><h2>What you will do</h2><ul>${j.resp.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div data-reveal><h2>What you bring</h2><ul>${j.req.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div data-reveal><h2>Skills</h2><div style="display:flex;flex-wrap:wrap;gap:6px">${j.skills.map(s => `<span class="chip">${s}</span>`).join('')}</div></div>
    <div data-reveal><h2>Benefits</h2><ul>${TI.perks.map(x => `<li>${x.t}: ${x.p}</li>`).join('')}</ul></div>
  </div>
  <aside class="jd-side">
    <div class="jd-card"><dl><dt>Salary</dt><dd>${j.sal}</dd><dt>Experience</dt><dd>${j.exp}</dd><dt>Type</dt><dd>${j.type}</dd><dt>Apply by</dt><dd>${j.dl}</dd></dl></div>
    <form class="jd-card" data-apply novalidate>
      <h3 style="font-size:22px">Apply for this role</h3>
      <div class="field"><label for="a-name">Full name</label><input class="input" id="a-name" required autocomplete="name"></div>
      <div class="field"><label for="a-email">Email</label><input class="input" id="a-email" type="email" required autocomplete="email"></div>
      <div class="field"><label for="a-phone">Phone</label><input class="input" id="a-phone" type="tel" placeholder="01XXX-XXXXXX" autocomplete="tel"></div>
      <label class="drop-zone" for="a-cv" data-drop>${I.upload}<strong data-drop-label>Drop your CV here or browse</strong><small>PDF, DOC or DOCX · up to 5 MB</small><input class="vh" id="a-cv" type="file" accept=".pdf,.doc,.docx"></label>
      <button class="btn" type="submit" data-magnetic><span>Submit application</span><span class="arr">${I.arrow}</span></button>
    </form>
  </aside>
</div></section>
<section class="section"><div class="wrap"><div class="shead">${rail('Similar roles')}<h2>Other open roles</h2></div>
<div class="jobs">${TI.jobs.filter(x => x.id !== j.id).map(x => `<article class="job" data-reveal><div><h3>${x.t}</h3><div class="dept">${x.dept} · ${x.place}</div></div><div class="cell"><small>Salary / month</small><span>${x.sal}</span></div><div class="cell"><small>Experience</small><span>${x.exp}</span></div><div class="cell"><small>Apply by</small><span>${x.dl}</span></div><span class="go">${I.arrow}</span><a class="stretch" href="#job-${x.id}" aria-label="${x.t}"></a></article>`).join('')}</div></div></section>`;
};

/* ---------- contact ---------- */
TI.views.contact = (intent = 'demo') => `
${pageHero({ crumbs: [['Home', '#home'], ['Contact', '']], h1: ['Tell us what you are', 'running, or building.'], lead: 'Book a product demo, brief us on a custom project, or reach support. A real person from our Dhaka or Austin team reads every message.' })}
<section class="section--tight" style="padding-top:0"><div class="wrap contact">
  <form class="contact-form" data-contact novalidate>
    <div class="intent" role="group" aria-label="What do you need?">${[['demo', 'Product demo', 'For businesses in BD'], ['project', 'Custom project', 'Web, mobile, AI'], ['support', 'Support', 'Existing customers'], ['careers', 'Careers', 'Send your CV']].map(x => `<button type="button" aria-pressed="${x[0] === intent}" data-intent="${x[0]}">${x[1]}<small>${x[2]}</small></button>`).join('')}</div>
    <div class="form-fields" data-fields></div>
    <div class="row-between"><small class="muted">We use your details only to reply to this message.</small><button class="btn" type="submit" data-magnetic><span data-submit-label>Request demo</span><span class="arr">${I.arrow}</span></button></div>
  </form>
  <div class="contact-side">
    <div class="cinfo" data-reveal><small>Sales &amp; demos · Bangladesh</small><strong class="tnum">+880 1308-229690</strong><span class="muted">info@tripleibd.com</span><button class="copy" type="button" data-copy="+880 1308-229690">Copy number</button></div>
    <div class="cinfo" data-reveal><small>Projects · North America</small><strong class="tnum">+1 (469) 712-4672</strong><span class="muted">contact@tripleibd.com</span><button class="copy" type="button" data-copy="contact@tripleibd.com">Copy email</button></div>
    ${TI.offices.map(o => officeCard(o, true)).join('')}
  </div>
</div></section>`;

TI.contactFields = {
  demo: () => `
    <div class="form-row"><div class="field"><label for="c-name">Your name</label><input class="input" id="c-name" required autocomplete="name"></div><div class="field"><label for="c-phone">Mobile number</label><input class="input tnum" id="c-phone" type="tel" placeholder="01XXX-XXXXXX" required autocomplete="tel"></div></div>
    <div class="form-row"><div class="field"><label for="c-biz">Business name</label><input class="input" id="c-biz" autocomplete="organization"></div><div class="field"><label for="c-city">Division</label><select class="select" id="c-city">${['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'].map(x => `<option>${x}</option>`).join('')}</select></div></div>
    <div class="form-row"><div class="field"><label for="c-type">Type of business</label><select class="select" id="c-type">${TI.industries.map(x => `<option value="${x.id}">${x.en}</option>`).join('')}</select></div><div class="field"><label for="c-outlets">Outlets or branches</label><select class="select" id="c-outlets"><option>1</option><option>2–5</option><option>6–20</option><option>More than 20</option></select></div></div>
    <div class="field"><label id="c-prod-l">Products to see</label><div style="display:flex;flex-wrap:wrap;gap:6px" role="group" aria-labelledby="c-prod-l">${TI.products.map(p => `<button class="chip" type="button" aria-pressed="${(TI.state.picked || []).includes(p.id)}" data-pick="${p.id}"><i class="dot" style="--c:${famC(p.fam)}"></i>${prodName(p)}</button>`).join('')}</div></div>
    <div class="field"><label for="c-msg">Anything we should know?</label><textarea class="textarea" id="c-msg" placeholder="e.g. 3 pharmacies, currently on Excel, need bKash payments"></textarea></div>`,
  project: () => `
    <div class="form-row"><div class="field"><label for="c-name">Your name</label><input class="input" id="c-name" required autocomplete="name"></div><div class="field"><label for="c-email">Work email</label><input class="input" id="c-email" type="email" required autocomplete="email"></div></div>
    <div class="form-row"><div class="field"><label for="c-co">Company</label><input class="input" id="c-co" autocomplete="organization"></div><div class="field"><label for="c-country">Country</label><input class="input" id="c-country" autocomplete="country-name"></div></div>
    <div class="form-row"><div class="field"><label for="c-budget">Budget (USD)</label><select class="select" id="c-budget"><option>Under $10k</option><option>$10k–25k</option><option>$25k–75k</option><option>$75k+</option><option>Not sure yet</option></select></div><div class="field"><label for="c-time">Timeline</label><select class="select" id="c-time"><option>As soon as possible</option><option>1–3 months</option><option>3–6 months</option><option>Flexible</option></select></div></div>
    <div class="field"><label id="c-svc-l">What do you need?</label><div style="display:flex;flex-wrap:wrap;gap:6px" role="group" aria-labelledby="c-svc-l">${TI.services.map(s => `<button class="chip" type="button" aria-pressed="false">${s.t}</button>`).join('')}</div></div>
    <div class="field"><label for="c-msg">Project brief</label><textarea class="textarea" id="c-msg" placeholder="What are you building, who is it for, and what does success look like?"></textarea></div>`,
  support: () => `
    <div class="form-row"><div class="field"><label for="c-name">Your name</label><input class="input" id="c-name" required autocomplete="name"></div><div class="field"><label for="c-phone">Mobile number</label><input class="input tnum" id="c-phone" type="tel" placeholder="01XXX-XXXXXX" required autocomplete="tel"></div></div>
    <div class="form-row"><div class="field"><label for="c-prod">Product</label><select class="select" id="c-prod">${TI.products.map(p => `<option>${p.name}</option>`).join('')}</select></div><div class="field"><label for="c-cid">Customer ID</label><input class="input" id="c-cid" placeholder="On your invoice, e.g. TI-04521"></div></div>
    <div class="field"><label for="c-urg">How urgent?</label><select class="select" id="c-urg"><option>Billing has stopped</option><option>Something is wrong but we can work</option><option>Question or request</option></select></div>
    <div class="field"><label for="c-msg">What happened?</label><textarea class="textarea" id="c-msg"></textarea></div>`,
  careers: () => `
    <div class="form-row"><div class="field"><label for="c-name">Full name</label><input class="input" id="c-name" required autocomplete="name"></div><div class="field"><label for="c-email">Email</label><input class="input" id="c-email" type="email" required autocomplete="email"></div></div>
    <div class="field"><label for="c-role">Role you are interested in</label><select class="select" id="c-role">${TI.jobs.map(j => `<option>${j.t}</option>`).join('')}<option>Something else</option></select></div>
    <label class="drop-zone" for="c-cv" data-drop>${I.upload}<strong data-drop-label>Drop your CV here or browse</strong><small>PDF, DOC or DOCX · up to 5 MB</small><input class="vh" id="c-cv" type="file" accept=".pdf,.doc,.docx"></label>
    <div class="field"><label for="c-msg">A few lines about you</label><textarea class="textarea" id="c-msg"></textarea></div>`
};
})();
