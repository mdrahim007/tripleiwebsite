/* Triple i website prototype: icons, product UI mocks, generated case-study art */
window.TI = window.TI || {};
(() => {
const f = TI.fmt;

/* ---------- icons (24px grid, 1.6 stroke, one accent stroke per icon) ---------- */
const S = (inner, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const I = {
  arrow: S('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  chev: S('<path d="M6 9l6 6 6-6"/>'),
  menu: S('<path d="M4 7h16M4 12h16M4 17h10"/>'),
  close: S('<path d="M6 6l12 12M18 6L6 18"/>'),
  sun: S('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: S('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
  check: S('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  upload: S('<path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>'),
  copy: S('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
  send: S('<path d="M4 12l16-8-6 16-2.5-6.5z"/>'),
  lang: S('<path d="M3 5h10M8 3v2M5 5c0 4 3 7 7 8M11 5c0 4-3 8-7 9"/><path class="acc" d="M13 21l4-10 4 10M14.5 17.5h5"/>'),
  wifi: S('<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10.5 10.5 0 0 1 14 0M8.5 16a5.5 5.5 0 0 1 7 0"/><circle class="acc" cx="12" cy="19.5" r="1.2"/><path class="acc" d="M3 3l18 18"/>'),
  pay: S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/><path class="acc" d="M7 15h4"/>'),
  doc: S('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path class="acc" d="M9 13h7M9 17h5"/>'),
  link: S('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path class="acc" d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  people: S('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path class="acc" d="M16 4.5a3 3 0 0 1 0 6M18 14c1.9.8 3 2.9 3 6"/>'),
  web: S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path class="acc" d="M9 13l-2 2 2 2M15 13l2 2-2 2"/>'),
  mobile: S('<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path class="acc" d="M10.5 18.5h3"/>'),
  ai: S('<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><path class="acc" d="M9.5 14.5l1.5-5 1.5 5M10 13h2M14.5 9.5v5"/>'),
  pm: S('<path d="M4 6h7M4 12h11M4 18h5"/><path class="acc" d="M15 6h5M18 12h2M12 18h8"/>'),
  design: S('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path class="acc" d="M14 7l3 3"/>'),
  cloud: S('<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/><path class="acc" d="M12 11v5M9.5 13.5L12 11l2.5 2.5"/>'),
  api: S('<path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/><path class="acc" d="M14 4l-4 16"/>'),
  qa: S('<path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path class="acc" d="M7.5 14h9"/>'),
  home: S('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/><path class="acc" d="M9 21v-6h6v6"/>'),
  health: S('<path d="M12 20s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.4-8 11-8 11z"/><path class="acc" d="M8 11h2.5l1-2 2 4 1-2H16"/>'),
  book: S('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path class="acc" d="M9 8h6M9 11h4"/>'),
  spark: S('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path class="acc" d="M12 8l1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2z"/>')
};
TI.icon = I;

/* ---------- shared bits ---------- */
const frame = (title, meta, body, opts = {}) => `
<div class="app ${opts.cls || ''}" ${opts.attr || ''}>
  <div class="app-bar"><span class="dots"><i></i><i></i><i></i></span><span class="ttl">${opts.code ? `<span class="code" data-f="${opts.fam || 'ops'}">${opts.code}</span>` : ''}${title}</span><span class="meta">${meta}</span></div>
  <div class="app-body">
    <div class="app-side" style="--c:${opts.c || 'var(--red)'}">${TI.brand.mark()}<i class="on"></i><i></i><i></i><i></i><i></i></div>
    <div class="app-main">${body}</div>
  </div>
</div>`;
TI.frame = frame;

function cartTotals(d) {
  const sub = d.items.reduce((s, it) => s + it[3], 0);
  const total = sub + (d.vat || 0) + (d.svc || 0) - (d.disc || 0);
  return { sub, total };
}
TI.cartTotals = cartTotals;

/* ---------- POS (product page, by edition) ---------- */
const posLeft = {
  grocery: () => `
    <div class="app-h"><h5>Scan or search</h5><div class="chips"><span class="pill">Rice &amp; dal</span><span class="pill">Oil</span><span class="pill">Dairy</span><span class="pill">Snacks</span></div></div>
    <div class="pos-scale" style="display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;background:var(--bg);border-radius:6px;padding:12px 14px">
      <div><small class="mono muted" style="font-size:10px">SCALE · PLU 2041 · MASOOR DAL</small><div style="font-family:var(--f-mono);font-size:30px;letter-spacing:-.02em" class="tnum" data-scale>1.250 <span class="muted" style="font-size:13px">kg</span></div></div>
      <div style="text-align:right"><small class="muted">@ ৳140/kg</small><div style="font-family:var(--f-display);font-size:22px;font-weight:600">৳ 175</div></div>
    </div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Item</th><th>Barcode</th><th class="r">Stock</th><th class="r">Price</th></tr></thead><tbody>
      <tr><td>Miniket rice 5 kg</td><td class="m">8941100500213</td><td class="r">142</td><td class="r">385</td></tr>
      <tr><td>Soybean oil 2 L</td><td class="m">8941152003018</td><td class="r">36</td><td class="r">380</td></tr>
      <tr><td>Farm eggs, 1 dozen</td><td class="m">PLU 3001</td><td class="r">58</td><td class="r">150</td></tr>
      <tr><td>Fresh milk 1 L</td><td class="m">8941193100147</td><td class="r"><span class="pill pill--warn">9</span></td><td class="r">95</td></tr>
    </tbody></table></div>`,
  pharmacy: () => `
    <div class="app-h"><h5>Search brand or generic</h5><span class="pill pill--blue">FEFO on</span></div>
    <div class="input" style="display:flex;align-items:center;height:40px;font-size:13px">omeprazole<span style="width:1px;height:16px;background:var(--ink);margin-left:2px;animation:blink 1s infinite"></span></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Brand · generic</th><th>Batch</th><th>Expiry</th><th class="r">Strips</th></tr></thead><tbody>
      <tr><td>Omeprazole 20 mg</td><td class="m">OM1182</td><td><span class="pill pill--warn">01/27</span></td><td class="r">20</td></tr>
      <tr><td>Omeprazole 20 mg</td><td class="m">OM1240</td><td><span class="pill pill--ok">09/27</span></td><td class="r">60</td></tr>
      <tr><td>Esomeprazole 20 mg</td><td class="m">ES0410</td><td><span class="pill pill--ok">12/27</span></td><td class="r">34</td></tr>
      <tr><td>Omeprazole 40 mg</td><td class="m">OM0977</td><td><span class="pill pill--bad">12/26</span></td><td class="r">6</td></tr>
    </tbody></table></div>
    <div class="muted" style="font-size:12px">Unit: 1 box = 10 strips = 100 capsules · selling first from OM1182</div>`,
  restaurant: () => `
    <div class="app-h"><h5>Floor · Ground</h5><div class="chips"><span class="pill pill--bad">Occupied 7</span><span class="pill pill--warn">Bill 2</span><span class="pill">Free 3</span></div></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
      ${['T1:busy:4', 'T2:free:2', 'T3:busy:6', 'T4:bill:4', 'T5:busy:2', 'T6:free:4', 'T7:sel:4', 'T8:busy:8', 'T9:bill:2', 'T10:busy:4', 'T11:free:6', 'T12:busy:4'].map(s => { const [n, st, g] = s.split(':'); const bg = { busy: 'var(--red)', bill: 'var(--amber)', free: 'var(--bg)', sel: 'var(--ink)' }[st]; const fg = st === 'free' ? 'var(--ink)' : (st === 'bill' ? 'var(--ink)' : (st === 'sel' ? 'var(--bg)' : '#fff')); return `<div style="aspect-ratio:1.25;border-radius:8px;background:${bg};color:${fg};display:flex;flex-direction:column;justify-content:space-between;padding:8px;${st === 'free' ? 'box-shadow:inset 0 0 0 1px var(--line)' : ''}"><b style="font-family:var(--f-display);font-size:16px">${n}</b><small class="mono" style="font-size:9px;opacity:.85">${g} seats${st === 'busy' ? ' · 32m' : ''}</small></div>`; }).join('')}
    </div>
    <div class="muted" style="font-size:12px">KOT #218 sent to Kitchen 1 and Bar · 11:42</div>`,
  tiles: () => `
    <div class="app-h"><h5>Room calculator</h5><span class="pill pill--blue">Shade S-14 · Cal 3</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
      <div class="kpi"><small>Room</small><strong>12×12 ft</strong></div><div class="kpi"><small>Area + 5% waste</small><strong>151 sft</strong></div><div class="kpi" style="background:var(--amber)"><small style="color:rgba(12,15,20,.7)">Boxes (15.5 sft)</small><strong>10</strong></div>
    </div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Lot</th><th>Shade</th><th>Cal</th><th class="r">Boxes</th><th>Where</th></tr></thead><tbody>
      <tr><td class="m">P60-2611</td><td>S-14</td><td>3</td><td class="r">46</td><td>Godown 2</td></tr>
      <tr><td class="m">P60-2598</td><td>S-12</td><td>3</td><td class="r">8</td><td>Showroom</td></tr>
      <tr><td class="m">P60-2702</td><td>S-15</td><td>2</td><td class="r">120</td><td>Godown 1</td></tr>
    </tbody></table></div>
    <div class="muted" style="font-size:12px">Same shade and caliber for the whole room, picked from one lot.</div>`
};
TI.mockPOS = (ed = 'grocery') => {
  const d = TI.counter[ed]; const { sub, total } = cartTotals(d);
  const right = `
    <div style="display:flex;flex-direction:column;gap:10px;background:var(--night);color:var(--night-fg);border-radius:10px;padding:14px;min-width:0">
      <div style="display:flex;justify-content:space-between;font-family:var(--f-mono);font-size:10px;color:var(--night-muted)"><span>${d.area}</span><span>INV-2611-0418</span></div>
      <div style="display:flex;flex-direction:column;gap:2px">${d.items.map(it => `<div style="display:grid;grid-template-columns:1fr auto;gap:8px;padding:6px 0;border-bottom:1px dashed var(--night-line);font-size:12.5px"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${it[0]}<small style="display:block;font-family:var(--f-mono);font-size:9px;color:var(--night-muted);overflow:hidden;text-overflow:ellipsis">${it[2]}${it[1] ? ' · ' + it[1] : ''}</small></span><span class="tnum" style="font-family:var(--f-mono);font-size:11.5px">${f.num(it[3])}</span></div>`).join('')}</div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--night-muted)"><span>Subtotal</span><span class="tnum">${f.num(sub)}</span></div>
      ${d.disc ? `<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--night-muted)"><span>Discount</span><span class="tnum">−${f.num(d.disc)}</span></div>` : ''}
      ${d.svc ? `<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--night-muted)"><span>Service charge</span><span class="tnum">${f.num(d.svc)}</span></div>` : ''}
      ${d.vat ? `<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--night-muted)"><span>VAT</span><span class="tnum">${f.num(d.vat)}</span></div>` : ''}
      <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:12px;color:var(--night-muted)">Total</span><strong style="font-family:var(--f-display);font-size:30px;font-weight:600" class="tnum">${f.bdt(total)}</strong></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${['Cash', d.pay, 'Card'].map((p, i) => `<span style="height:34px;border-radius:6px;display:grid;place-items:center;font-size:12px;font-weight:600;${i === 1 ? `background:${d.payC};color:#fff` : 'background:var(--night-3);color:var(--night-muted)'}">${p}</span>`).join('')}</div>
    </div>`;
  return frame(`${d.store}`, 'Triple i POS · ' + TI.productById.pos.editions.find(e => e.id === ed).name, `<div class="pos-ui">${`<div style="display:flex;flex-direction:column;gap:12px;min-width:0">${posLeft[ed]()}</div>`}${right}</div>`, { code: 'POS', fam: 'commerce', c: 'var(--red)', cls: 'mock-pos' });
};

TI.mockInventory = () => frame('Stock · All godowns', 'synced 11:42:01', `
  <div class="kpis"><div class="kpi"><small>Stock value</small><strong>৳ 84,12,300</strong></div><div class="kpi"><small>Below reorder</small><strong>23</strong></div><div class="kpi"><small>Expiring ≤ 90 days</small><strong>14 <em style="color:var(--warn)">batches</em></strong></div></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Item</th><th>Batch</th><th>Godown · bin</th><th class="r">Qty</th><th class="r">Reorder</th><th>Status</th></tr></thead><tbody>
    <tr class="is-new"><td>Paracetamol 500 mg</td><td class="m">PX2391</td><td>Mirpur · A-03</td><td class="r"><s class="muted">48</s> 46</td><td class="r">50</td><td><span class="pill pill--warn">PO drafted</span></td></tr>
    <tr><td>Omeprazole 20 mg</td><td class="m">OM1182</td><td>Mirpur · A-07</td><td class="r">20</td><td class="r">15</td><td><span class="pill pill--ok">OK</span></td></tr>
    <tr><td>Oral saline (ORS)</td><td class="m">OR5510</td><td>Central · C-11</td><td class="r">1,240</td><td class="r">400</td><td><span class="pill pill--ok">OK</span></td></tr>
    <tr><td>Calcium + D3</td><td class="m">CD7720</td><td>Mirpur · B-02</td><td class="r">9</td><td class="r">12</td><td><span class="pill pill--warn">Low</span></td></tr>
    <tr><td>Cetirizine 10 mg</td><td class="m">CT0921</td><td>Uttara · A-01</td><td class="r">64</td><td class="r">30</td><td><span class="pill pill--bad">Exp 11/26</span></td></tr>
  </tbody></table></div>`, { code: 'INV', fam: 'commerce', c: 'var(--amber)' });

TI.mockAccounts = () => frame('Journal voucher JV-2611-0412', 'auto-posted from POS', `
  <div class="app-h"><h5>JV-2611-0412 <span class="pill pill--ok" style="vertical-align:middle;margin-left:6px">Posted</span></h5><span class="muted mono" style="font-size:10.5px">26 Nov 2026 · Shefa Pharmacy, Mirpur</span></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ledger</th><th>Group</th><th class="r">Debit</th><th class="r">Credit</th></tr></thead><tbody>
    <tr class="is-new"><td>bKash merchant wallet</td><td class="muted">Current assets</td><td class="r">327.00</td><td class="r"></td></tr>
    <tr class="is-new"><td>Sales: medicine</td><td class="muted">Income</td><td class="r"></td><td class="r">344.00</td></tr>
    <tr class="is-new"><td>Discount allowed</td><td class="muted">Expenses</td><td class="r">17.00</td><td class="r"></td></tr>
    <tr><td><b>Total</b></td><td></td><td class="r"><b>344.00</b></td><td class="r"><b>344.00</b></td></tr>
  </tbody></table></div>
  <div class="kpis"><div class="kpi"><small>Cash &amp; wallets today</small><strong>৳ 1,84,520</strong></div><div class="kpi"><small>PDC due this week</small><strong>3 <em style="color:var(--warn)">cheques</em></strong></div><div class="kpi"><small>Receivables</small><strong>৳ 4,82,300</strong></div></div>`, { code: 'ACC', fam: 'ops', c: 'var(--blue)' });

TI.mockHRM = () => {
  const names = ['Nusrat J.', 'Rakib H.', 'Sumaiya A.', 'Tanvir M.', 'Jannat F.', 'Arif K.'];
  const cell = (r, c) => { const v = (r * 7 + c * 13) % 23; return v < 2 ? 'var(--bad)' : v < 5 ? 'var(--warn)' : v === 7 ? 'var(--line-2)' : 'var(--ok)'; };
  return frame('Attendance · November', 'device: ZKTeco · Uttara', `
  <div class="app-h"><h5>Evening shift · Uttara</h5><div class="chips"><span class="pill pill--ok">On time</span><span class="pill pill--warn">Late</span><span class="pill pill--bad">Absent</span></div></div>
  <div style="display:grid;grid-template-columns:88px repeat(24,1fr);gap:3px;align-items:center;font-size:11.5px">
    ${names.map((n, r) => `<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n}</span>${Array.from({ length: 24 }, (_, c) => `<i style="aspect-ratio:1;border-radius:2px;background:${cell(r, c)};opacity:${cell(r, c) === 'var(--ok)' ? .55 : .9}"></i>`).join('')}`).join('')}
  </div>
  <div class="kpis"><div class="kpi"><small>Gross payroll</small><strong>৳ 18,42,600</strong></div><div class="kpi"><small>Overtime hours</small><strong>312</strong></div><div class="kpi"><small>Payslips ready</small><strong>146 <em>of 146</em></strong></div></div>`, { code: 'HRM', fam: 'ops', c: 'var(--cyan)' });
};

TI.mockERP = () => frame('Production · Plant 2', 'shift B · live', `
  <div class="kpis"><div class="kpi"><small>Output today</small><strong>18,400 <em>units</em></strong></div><div class="kpi"><small>Line efficiency</small><strong>91.2%</strong></div><div class="kpi"><small>Open LCs</small><strong>4 <em style="color:var(--muted)">৳ 2.1 cr</em></strong></div></div>
  <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:6px;align-items:end;height:90px;padding:0 4px;border-bottom:1px solid var(--line)">
    ${[62, 70, 58, 80, 86, 74, 90, 88, 76, 94, 84, 91].map((h, i) => `<i style="height:${h}%;border-radius:2px 2px 0 0;background:${i === 11 ? 'var(--blue)' : 'color-mix(in srgb, var(--blue) 35%, var(--surface))'}"></i>`).join('')}
  </div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Product</th><th class="r">Planned</th><th class="r">Done</th><th>QC</th></tr></thead><tbody>
    <tr><td class="m">PO-2611-08</td><td>Biscuit 120 g carton</td><td class="r">12,000</td><td class="r">11,640</td><td><span class="pill pill--ok">Pass</span></td></tr>
    <tr><td class="m">PO-2611-09</td><td>Biscuit 60 g carton</td><td class="r">8,000</td><td class="r">6,760</td><td><span class="pill pill--warn">Hold · 2 lots</span></td></tr>
  </tbody></table></div>`, { code: 'ERP', fam: 'ops', c: 'var(--blue)' });

TI.mockCRM = () => {
  const col = (t, n, cards, c) => `<div style="display:flex;flex-direction:column;gap:6px;min-width:0"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600"><span>${t}</span><span class="muted">${n}</span></div>${cards.map(k => `<div style="background:var(--bg);border-radius:6px;padding:8px;border-left:3px solid ${c};font-size:11.5px"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${k[0]}</b><span class="muted">${k[1]}</span></div>`).join('')}</div>`;
  return frame('Pipeline · Project sales', '12 follow-ups today', `
  <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">
    ${col('Enquiry', 14, [['Rahman Construction', '৳ 6.2 lakh · Facebook'], ['Green Villa, Bashundhara', '৳ 2.8 lakh · walk-in']], 'var(--line-2)')}
    ${col('Quotation', 9, [['Hotel Sea Pearl', '৳ 18 lakh · sent 2d'], ['Nur Traders', '৳ 3.4 lakh']], 'var(--blue)')}
    ${col('Negotiation', 5, [['Skyline Builders', '৳ 11 lakh · call 4 pm']], 'var(--amber)')}
    ${col('Won', 21, [['Delta Hospital', '৳ 7.5 lakh'], ['Sabbir Enterprise', '৳ 1.9 lakh']], 'var(--ok)')}
  </div>
  <div class="muted" style="font-size:12px">Campaign "Eid offer" · 2,400 SMS delivered · 61 replies</div>`, { code: 'CRM', fam: 'commerce', c: 'var(--red)' });
};

TI.projBody = () => `
  <div class="gantt">
    ${[['Discovery', 0, 2, 'var(--ok)', 1], ['UX & prototype', 1.5, 3.5, 'var(--ok)', 1], ['Sprint 1–3', 3, 6.5, 'var(--blue)', 0], ['Payment integration', 5.5, 8, 'var(--amber)', 0], ['QA & UAT', 7.5, 10, 'var(--line-2)', 0], ['Launch', 10, 11, 'var(--red)', 0]].map(r => `<div class="gantt-row"><span>${r[0]}</span><div class="tr"><span class="${r[4] ? 'done' : ''}" style="left:${r[1] / 12 * 100}%;width:${(r[2] - r[1]) / 12 * 100}%;--c:${r[3]}"></span></div></div>`).join('')}
  </div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Stream</th><th>Status</th><th class="r">Budget used</th><th>Top risk</th></tr></thead><tbody>
    <tr><td>Backend</td><td><span class="rag" style="--c:var(--ok)"><i></i>Green</span></td><td class="r">48%</td><td class="muted">None open</td></tr>
    <tr><td>Payments</td><td><span class="rag" style="--c:var(--warn)"><i></i>Amber</span></td><td class="r">71%</td><td class="muted">Gateway sandbox delay</td></tr>
  </tbody></table></div>`;
TI.mockProjects = () => frame('Portfolio · Q4', '7 projects · 2 at risk', TI.projBody(), { code: 'PRJ', fam: 'ops', c: 'var(--blue)' });

TI.mockSchool = () => frame('Class 8 · Section B', 'attendance 09:05', `
  <div class="kpis"><div class="kpi"><small>Present today</small><strong>41 <em>of 44</em></strong></div><div class="kpi"><small>SMS to guardians</small><strong>3 <em style="color:var(--muted)">sent</em></strong></div><div class="kpi"><small>Fees due (Nov)</small><strong>৳ 38,500</strong></div></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Roll</th><th>Student</th><th>Today</th><th class="r">Half-yearly GPA</th><th>Fees</th></tr></thead><tbody>
    <tr><td class="m">01</td><td>Ayesha Siddika</td><td><span class="pill pill--ok">Present</span></td><td class="r">5.00</td><td><span class="pill pill--ok">Paid · bKash</span></td></tr>
    <tr><td class="m">02</td><td>Fahim Rahman</td><td><span class="pill pill--bad">Absent · SMS</span></td><td class="r">4.25</td><td><span class="pill pill--warn">Due</span></td></tr>
    <tr><td class="m">03</td><td>Mahin Chowdhury</td><td><span class="pill pill--ok">Present</span></td><td class="r">4.83</td><td><span class="pill pill--ok">Paid · Nagad</span></td></tr>
    <tr><td class="m">04</td><td>Nabila Islam</td><td><span class="pill pill--warn">Late 09:22</span></td><td class="r">4.58</td><td><span class="pill pill--ok">Paid</span></td></tr>
  </tbody></table></div>`, { code: 'EDU', fam: 'inst', c: 'var(--green)' });

TI.mockHospital = () => frame('Doctor serials · OPD', 'Room 204 · 5:00 pm', `
  <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;background:var(--night);color:var(--night-fg);border-radius:8px;padding:14px 16px">
    <div><small class="mono" style="font-size:10px;color:var(--night-muted)">NOW SERVING</small><div style="font-family:var(--f-display);font-size:48px;font-weight:600;line-height:1" class="tnum" data-serial>#14</div></div>
    <div><b>Dr. Farzana Haque</b><div style="font-size:12px;color:var(--night-muted)">Medicine · 26 booked · avg 7 min</div><div style="height:6px;border-radius:3px;background:var(--night-3);margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:54%;background:var(--green)"></i></div></div>
  </div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Serial</th><th>Patient</th><th>Booked by</th><th>Status</th></tr></thead><tbody>
    <tr><td class="m">#15</td><td>M. Karim, 54</td><td>Phone</td><td><span class="pill pill--blue">SMS sent</span></td></tr>
    <tr><td class="m">#16</td><td>R. Begum, 61</td><td>App</td><td><span class="pill">Waiting</span></td></tr>
    <tr><td class="m">#17</td><td>S. Ahmed, 33</td><td>Counter</td><td><span class="pill">Waiting</span></td></tr>
    <tr><td class="m">#18</td><td>T. Das, 47</td><td>Phone</td><td><span class="pill pill--warn">Report pending</span></td></tr>
  </tbody></table></div>`, { code: 'HMS', fam: 'inst', c: 'var(--green)' });

TI.mockFor = id => ({ pos: () => TI.mockPOS('grocery'), inv: TI.mockInventory, crm: TI.mockCRM, acc: TI.mockAccounts, hrm: TI.mockHRM, erp: TI.mockERP, prj: TI.mockProjects, edu: TI.mockSchool, hms: TI.mockHospital }[id]);

/* ---------- chat (LLM) ---------- */
TI.chatAnswer = (q) => {
  const max = Math.max(...q.bars.map(b => b[1]));
  return `<div class="msg msg--ai"><span class="${q.bn ? 'bn' : ''}">${q.a}</span>
    <div class="msg-bars">${q.bars.map((b, i) => `<div><span>${b[0]}</span><i style="width:${b[1] / max * 100}%;background:${q.c};animation-delay:${i * .12}s"></i><b>${q.unit ? b[1] + ' ' + q.unit : f.bdt(b[1])}</b></div>`).join('')}</div>
    <div class="src">${q.src.map(s => `<span>${s}</span>`).join('')}</div></div>`;
};

/* ---------- "follow one sale" cards ---------- */
TI.flowCards = () => [
  TI.mockPOS('pharmacy').replace('class="app mock-pos', 'class="app mock-pos flow-pos'),
  TI.mockInventory(),
  TI.mockAccounts(),
  frame('Targets · Today', 'incentive policy: 1% above 70%', `
    <div style="display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center">
      <svg viewBox="0 0 120 120" width="132" height="132" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--bg-2)" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="var(--cyan)" stroke-width="12" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="${314 * (1 - .82)}" transform="rotate(-90 60 60)" class="ring-82"/><text x="60" y="66" text-anchor="middle" font-family="Saira, sans-serif" font-size="26" font-weight="600" fill="var(--ink)">82%</text></svg>
      <div style="display:flex;flex-direction:column;gap:6px"><b style="font-size:16px">Nusrat Jahan · Cashier</b><span class="muted">Shefa Pharmacy, Mirpur 10</span><span>Sales today <b class="tnum">৳ 38,940</b> of ৳ 47,500</span><span class="pill pill--ok" style="align-self:flex-start">Incentive accrued ৳ 389</span></div>
    </div>
    <div class="kpis"><div class="kpi"><small>Present</small><strong>09:02</strong></div><div class="kpi"><small>Shift</small><strong>Morning</strong></div><div class="kpi"><small>Leave balance</small><strong>8 days</strong></div></div>`, { code: 'HRM', fam: 'ops', c: 'var(--cyan)' }),
  `<div class="app" style="max-width:360px;margin-inline:auto;border-radius:28px;padding:10px;background:var(--night)"><div style="border-radius:20px;background:var(--night-2);color:var(--night-fg);padding:16px 14px;display:flex;flex-direction:column;gap:12px;min-height:440px">
    <div style="display:flex;align-items:center;gap:10px;font-size:13px">${TI.brand.mark()}<b>Triple i LLM</b><small class="mono" style="margin-left:auto;font-size:9px;color:var(--night-muted)">18:30</small></div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:10px">
      <div class="msg msg--me">${TI.askQs[0].q}</div>${TI.chatAnswer(TI.askQs[0])}
    </div></div></div>`
];

/* ---------- generated case art (deterministic) ---------- */
function rng(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
TI.caseArt = (type, seed = 7) => {
  const r = rng(seed); const W = 400, H = 310; let g = '';
  const cols = ['#DE5235', '#2790B1', '#88B341', '#2FC0D0', '#D48538'];
  if (type === 'bars') { for (let i = 0; i < 14; i++) { const h = 40 + r() * 200; g += `<rect x="${24 + i * 26}" y="${H - 30 - h}" width="16" height="${h}" rx="2" fill="${i % 4 === 3 ? cols[0] : 'rgba(255,255,255,.14)'}"/>`; } g += `<path d="M24 ${H - 120} ${Array.from({ length: 14 }, (_, i) => `L${32 + i * 26} ${H - 90 - r() * 140}`).join(' ')}" stroke="${cols[3]}" stroke-width="2.5" fill="none"/>`; }
  if (type === 'orbits') { for (let i = 0; i < 5; i++) g += `<circle cx="200" cy="150" r="${30 + i * 28}" fill="none" stroke="rgba(255,255,255,${.22 - i * .03})"/>`; for (let i = 0; i < 9; i++) { const a = r() * 6.28, rr = 30 + Math.floor(r() * 5) * 28; g += `<circle cx="${200 + Math.cos(a) * rr}" cy="${150 + Math.sin(a) * rr}" r="${4 + r() * 6}" fill="${cols[i % 3]}"/>`; } }
  if (type === 'grid') { for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) { const on = r(); g += `<rect x="${20 + x * 46}" y="${16 + y * 46}" width="38" height="38" rx="4" fill="${on > .82 ? cols[Math.floor(r() * 3)] : 'rgba(255,255,255,.07)'}"/>`; } }
  if (type === 'routes') { for (let k = 0; k < 4; k++) { let d = `M${10} ${40 + r() * 230}`; for (let i = 1; i < 7; i++) d += ` Q${i * 60 - 30} ${r() * 300} ${i * 64} ${30 + r() * 250}`; g += `<path d="${d}" fill="none" stroke="${k === 0 ? cols[0] : k === 1 ? cols[3] : 'rgba(255,255,255,.2)'}" stroke-width="${k < 2 ? 2.5 : 1.5}" stroke-dasharray="${k > 1 ? '4 6' : '0'}"/>`; } for (let i = 0; i < 12; i++) g += `<circle cx="${r() * W}" cy="${r() * H}" r="3" fill="#fff" opacity=".7"/>`; }
  if (type === 'nodes') { const pts = Array.from({ length: 14 }, () => [30 + r() * 340, 30 + r() * 250]); pts.forEach((p, i) => pts.slice(i + 1).forEach(q => { if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 110) g += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="rgba(255,255,255,.18)"/>`; })); pts.forEach((p, i) => g += `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 5 === 0 ? 9 : 4}" fill="${i % 5 === 0 ? cols[2] : '#fff'}" opacity="${i % 5 === 0 ? 1 : .6}"/>`); }
  if (type === 'pulse') { let d = 'M0 160'; for (let x = 0; x <= W; x += 20) { const spike = x % 120 === 60; d += spike ? ` L${x - 8} 160 L${x - 2} 70 L${x + 4} 230 L${x + 10} 160` : ` L${x} ${160 + (r() - .5) * 10}`; } g += `<path d="${d}" fill="none" stroke="${cols[0]}" stroke-width="2.5"/>`; for (let i = 0; i < 6; i++) g += `<rect x="${30 + i * 60}" y="250" width="44" height="30" rx="4" fill="rgba(255,255,255,${i === 2 ? .9 : .08})"/>`; }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${W}" height="${H}" fill="#0A0E14"/>${g}</svg>`;
};
})();
