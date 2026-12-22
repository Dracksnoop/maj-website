/* =========================================================================
   MAJ Global Ventures & Services — storefront engine
   Shared header/footer, cart, quote list, search, and per-page logic.
   Developed by Krishna Gurjar — https://krishnagurjar.dev
   ========================================================================= */
(() => {
const C = window.MAJ_CONFIG, P = window.MAJ_PRODUCTS, CATS = window.MAJ_CATEGORIES, T = window.MAJ_TESTIMONIALS;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const r2 = n => Math.round(n * 100) / 100;
const money = n => n.toLocaleString('en-US', { style: 'currency', currency: C.currency });
const big = n => n >= 1e6 ? '$' + (n / 1e6).toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'M' : '$' + n.toLocaleString('en-US');
const byId = id => P.find(p => p.id === id);
const catOf = id => CATS.find(c => c.id === id);
const subName = (cat, sub) => catOf(cat)?.subs.find(s => s.id === sub)?.name || '';
const unit = p => r2(p.price * (1 - C.toolDiscount));
const url = p => `product.html?id=${p.id}`;
const fullName = p => p.quoteOnly && !p.oem ? p.name : `${p.brand} ${p.name}`;

/* ---------------- icons ---------------- */
const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"/><circle cx="9.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/></svg>',
  cartPlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.1L21 8"/><circle cx="9.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/><path d="M13 5v6M10 8h6"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>',
  quotePlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M12 10v6M9 13h6"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
  checkC: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  quoteMark: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M13 7C7.5 9 4 13.5 4 19.5 4 23 6.2 25 9 25c2.6 0 4.5-1.9 4.5-4.4 0-2.4-1.7-4.2-4-4.2-.5 0-1 .1-1.3.2.6-3 3-5.6 6.3-7L13 7Zm14 0c-5.5 2-9 6.5-9 12.5 0 3.5 2.2 5.5 5 5.5 2.6 0 4.5-1.9 4.5-4.4 0-2.4-1.7-4.2-4-4.2-.5 0-1 .1-1.3.2.6-3 3-5.6 6.3-7L27 7Z"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H4v-8h16v8h-3"/><path d="M7 14h10v7H7z"/></svg>'
};

/* ---------------- technical line art for OEM parts ---------------- */
const ART = {
  'seat-ring': `<path class="t" d="M38 92v24a62 22 0 0 0 124 0V92"/><ellipse class="f" cx="100" cy="92" rx="62" ry="22"/><ellipse class="t" cx="100" cy="92" rx="38" ry="12.5"/><path class="s" d="M62 92v9a38 12.5 0 0 0 76 0v-9" opacity=".5"/><path class="d" d="M38 52h124M38 46v12M162 46v12M62 152h76M62 146v12M138 146v12"/><text x="100" y="44" text-anchor="middle">Ø OD</text><text x="100" y="170" text-anchor="middle">Ø PORT</text>`,
  'valve-plug': `<rect class="f" x="94" y="22" width="12" height="96" rx="2"/><path class="s" d="M94 34h12M94 40h12M94 46h12M94 52h12" opacity=".6"/><path class="t" d="M74 116h52v14c0 20-11 34-26 42-15-8-26-22-26-42v-14Z"/><circle class="f" cx="100" cy="124" r="3.5"/><path class="d" d="M144 22v150M138 22h12M138 172h12M74 184h52M74 178v12M126 178v12"/><text x="150" y="100" transform="rotate(90 150 100)" text-anchor="middle">TRAVEL</text>`,
  'cage': `<path class="t" d="M50 50v12a50 14 0 0 0 100 0V50"/><ellipse class="f" cx="100" cy="50" rx="50" ry="14"/><ellipse class="t" cx="100" cy="50" rx="34" ry="9"/><path class="f" d="M58 66v80a42 12 0 0 0 84 0V66"/><rect class="t" x="70" y="88" width="13" height="40" rx="2"/><rect class="t" x="93.5" y="92" width="13" height="40" rx="2"/><rect class="t" x="117" y="88" width="13" height="40" rx="2"/><path class="d" d="M164 50v108M158 50h12M158 158h12"/><text x="170" y="104" transform="rotate(90 170 104)" text-anchor="middle">LENGTH</text>`,
  'packing': `<g><path class="t" d="M48 60v10a52 16 0 0 0 104 0V60"/><ellipse class="f" cx="100" cy="60" rx="52" ry="16"/><ellipse class="t" cx="100" cy="60" rx="28" ry="8"/></g><g><path class="t" d="M48 96v10a52 16 0 0 0 104 0V96"/><ellipse class="f" cx="100" cy="96" rx="52" ry="16"/><ellipse class="t" cx="100" cy="96" rx="28" ry="8"/></g><g><path class="t" d="M48 132v10a52 16 0 0 0 104 0v-10"/><ellipse class="f" cx="100" cy="132" rx="52" ry="16"/><ellipse class="t" cx="100" cy="132" rx="28" ry="8"/></g><path class="d" d="M72 176h56M72 170v12M128 170v12"/><text x="100" y="168" text-anchor="middle">Ø STEM</text>`,
  'diaphragm': `<path class="t" d="M28 104v8a72 24 0 0 0 144 0v-8"/><ellipse class="f" cx="100" cy="104" rx="72" ry="24"/><path class="t" d="M52 104c0-26 21-40 48-40s48 14 48 40c0 9-21 14-48 14s-48-5-48-14Z"/><ellipse class="s" cx="100" cy="96" rx="30" ry="9" opacity=".55"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle class="f" cx="${(100 + Math.cos(a) * 62).toFixed(1)}" cy="${(104 + Math.sin(a) * 20).toFixed(1)}" r="2.6"/>`; }).join('')}<path class="d" d="M28 150h144M28 144v12M172 144v12"/><text x="100" y="168" text-anchor="middle">EFFECTIVE AREA</text>`,
  'positioner': `<rect class="f" x="46" y="44" width="108" height="104" rx="8"/><path class="s" d="M46 66h108"/><rect class="t" x="62" y="80" width="50" height="30" rx="3"/><path class="s" d="M68 90h20M68 98h32" opacity=".6"/><circle class="f" cx="134" cy="92" r="11"/><path class="s" d="M134 92l5-5"/><circle class="f" cx="76" cy="130" r="8"/><circle class="f" cx="100" cy="130" r="8"/><rect class="t" x="154" y="84" width="14" height="18" rx="2"/><rect class="t" x="88" y="148" width="24" height="16" rx="2"/><text x="100" y="186" text-anchor="middle">HART® · 4–20 mA</text>`
};
/* gemstone placeholders, shown until real photos are added */
const rough = (cx, cy, r, seed, light, dark) => {
  let v = seed; const rnd = () => (v = (v * 9301 + 49297) % 233280) / 233280;
  const n = 6 + Math.floor(rnd() * 3);
  const pts = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + rnd() * .5, rr = r * (.72 + rnd() * .4); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .82]; });
  const k = Math.floor(rnd() * n), c = [cx - r * .18, cy - r * .22];
  const f = pts => pts.map(p => p.map(q => q.toFixed(1)).join(',')).join(' ');
  return `<polygon points="${f(pts)}" fill="${dark}" stroke="rgba(255,255,255,.28)" stroke-width=".8"/><polygon points="${f([c, pts[k], pts[(k + 1) % n], pts[(k + 2) % n]])}" fill="${light}" opacity=".8"/><circle cx="${(c[0] - r * .1).toFixed(1)}" cy="${(c[1] - r * .1).toFixed(1)}" r="${(r * .12).toFixed(1)}" fill="#fff" opacity=".55"/>`;
};
ART.aquamarine = `<g stroke="rgba(255,255,255,.55)" stroke-width="1" stroke-linejoin="round"><path d="M68 150 60 80l32-20 12 76Z" fill="#7CC3C4" opacity=".92"/><path d="m104 136-12-76 37-8 11 76Z" fill="#B9E6E3" opacity=".9"/><path d="m140 128-11-76 18 10 7 62Z" fill="#5FA9AD" opacity=".92"/><path d="m60 80 16-28 34-12 37 22-18-10-37 8Z" fill="#D8F3F0" opacity=".95"/><path d="m68 150 36-14 36-8 14-4-16 26-42 10Z" fill="#3F8C92" opacity=".9"/></g><path d="M84 72 96 132M112 66l9 58" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/><ellipse cx="104" cy="168" rx="52" ry="6" fill="#000" opacity=".45"/><text x="100" y="190" text-anchor="middle">PHOTO COMING SOON</text>`;
ART.ruby = [[62, 120, 17, 3], [92, 112, 21, 7], [126, 118, 19, 11], [150, 130, 14, 17], [76, 142, 16, 23], [108, 140, 18, 29], [138, 148, 15, 31], [52, 146, 12, 37], [96, 88, 15, 41], [124, 92, 13, 43], [160, 108, 11, 47], [70, 96, 12, 53]]
  .map(([x, y, r, sd], i) => rough(x, y, r, sd, i % 2 ? '#F28BB0' : '#E8578C', ['#B3265E', '#C2306B', '#9E1F50'][i % 3])).join('') + `<ellipse cx="104" cy="168" rx="66" ry="6" fill="#000" opacity=".45"/><text x="100" y="190" text-anchor="middle">PHOTO COMING SOON</text>`;
const ARTCLS = { aquamarine: 'art-gem', ruby: 'art-gem' };
const art = (k, cls = '') => `<svg class="art ${ARTCLS[k] || ''} ${cls}" viewBox="0 0 200 200" role="img" aria-label="${ARTCLS[k] ? 'Illustration, photo coming soon' : 'Technical drawing'}">${ART[k] || ART['seat-ring']}</svg>`;
const thumb = p => p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">` : art(p.art);

/* ---------------- storage ---------------- */
const S = {
  get: (k, d = []) => { try { return JSON.parse(localStorage.getItem('maj.' + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('maj.' + k, JSON.stringify(v)); } catch {} }
};
const cart = {
  items: () => S.get('cart').filter(l => byId(l.id)),
  save: v => { S.set('cart', v); syncCounts(); },
  add(id, qty = 1) { const c = cart.items(), l = c.find(x => x.id === id); if (l) l.qty = Math.min(999, l.qty + qty); else c.push({ id, qty }); cart.save(c); },
  setQty(id, qty) { let c = cart.items(); c = qty > 0 ? c.map(l => l.id === id ? { ...l, qty: Math.min(999, qty) } : l) : c.filter(l => l.id !== id); cart.save(c); },
  clear: () => cart.save([]),
  count: () => cart.items().reduce((a, l) => a + l.qty, 0),
  totals() {
    const lines = cart.items().map(l => { const p = byId(l.id); return { ...l, p, u: unit(p), list: p.price, total: r2(unit(p) * l.qty) }; });
    const sub = r2(lines.reduce((a, l) => a + l.total, 0));
    const saved = r2(lines.reduce((a, l) => a + (l.list - l.u) * l.qty, 0));
    return { lines, sub, saved };
  }
};
const quote = {
  items: () => S.get('quote'),
  save: v => { S.set('quote', v); syncCounts(); },
  add(line) { const q = quote.items(); const same = line.id && q.find(x => x.id === line.id && (x.variant || '') === (line.variant || '') && (x.notes || '') === (line.notes || '')); if (same) same.qty += line.qty; else q.push({ key: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...line }); quote.save(q); },
  update(key, patch) { quote.save(quote.items().map(l => l.key === key ? { ...l, ...patch } : l)); },
  remove(key) { quote.save(quote.items().filter(l => l.key !== key)); },
  clear: () => quote.save([]),
  count: () => quote.items().reduce((a, l) => a + (+l.qty || 1), 0)
};

/* ---------------- shared header ---------------- */
const navLinks = [
  ['shop.html?cat=power-tools', 'Power Tools', 'power-tools'],
  ['shop.html?cat=oilfield', 'Oilfield Equipment', 'oilfield'],
  ['shop.html?cat=fisher', 'Fisher® OEM Parts', 'fisher'],
  ['shop.html?cat=gems', 'Gemstones', 'gems'],
  ['services.html', 'Services', 'services'],
  ['about.html', 'About', 'about'],
  ['contact.html', 'Contact', 'contact']
];
const curCat = params.get('cat');
const isOn = key => (page === 'shop' && curCat === key) || page === key;

function header() {
  const mega = `<div class="mega" role="menu">${CATS.map(c => `<div class="col"><h5><a href="shop.html?cat=${c.id}">${c.name}</a></h5><ul>${c.subs.map(s => `<li><a href="shop.html?cat=${c.id}&sub=${s.id}">${s.name}</a></li>`).join('')}<li><a href="shop.html?cat=${c.id}" style="color:var(--royal);font-weight:600">View all →</a></li></ul></div>`).join('')}
    <a class="mpromo" href="shop.html?cat=power-tools"><img src="assets/img/p/milwaukee-circular-saw.jpg" alt=""><b>5% <em>off</em><br>every tool</b><p>Applied automatically to every power tool in your cart.</p><span class="btn btn-primary btn-sm" style="align-self:flex-start">Shop power tools</span></a></div>`;
  return `
  <div class="ann"><div class="wrap">
    <div class="ann-msg"><span class="pill">Save 5%</span><span><b>5% off every power tool</b><span class="xm"> · Free quotes on OEM parts &amp; oilfield equipment within 2 business days</span></span></div>
    <div class="ann-links"><span class="aml"><i></i>AML certified</span><a href="orders.html">Track order</a><a href="policies.html#shipping">Shipping</a><a href="tel:${C.phoneHref}">${C.phone}</a></div>
  </div></div>
  <header class="hd" id="hd">
    <div class="wrap hd-main">
      <button class="burger" id="burger" aria-label="Open menu">${I.menu}</button>
      <a href="index.html" class="logo" aria-label="MAJ Global Ventures & Services — home"><img src="assets/img/logo-mark.png" alt="MAJ"><span>Global Ventures<br>&amp; Services</span></a>
      <form class="search" id="search" action="shop.html" role="search">
        <label class="sr" for="sq">Search products</label>
        <select name="cat" aria-label="Category"><option value="">All</option>${CATS.map(c => `<option value="${c.id}"${curCat === c.id ? ' selected' : ''}>${c.short}</option>`).join('')}</select>
        <input id="sq" name="q" type="search" autocomplete="off" placeholder="Search tools, equipment, part numbers…" value="${esc(params.get('q') || '')}">
        <button type="submit" aria-label="Search">${I.search}</button>
        <div class="suggest" id="suggest"></div>
      </form>
      <div class="hd-act">
        <a class="ha orders" href="orders.html">${I.box}<span class="lbl"><small>Track</small><b>Orders</b></span></a>
        <a class="ha" href="quote.html">${I.quote}<span class="ct" data-qc></span><span class="lbl"><small>Request</small><b>Quote list</b></span></a>
        <a class="ha cart" href="cart.html" id="cartBtn">${I.cart}<span class="ct" data-cc></span><span class="lbl"><small>Cart</small><b data-cs>$0.00</b></span></a>
      </div>
    </div>
    <div class="hd-nav"><div class="wrap">
      <nav aria-label="Primary">
        <div class="dd"><button class="all" aria-haspopup="true">${I.menu} Shop categories</button>${mega}</div>
        ${navLinks.map(([h, t, k]) => `<a href="${h}"${isOn(k) ? ' class="on"' : ''}>${t}</a>`).join('')}
      </nav>
      <div class="side"><a href="tel:${C.phoneHref}">${I.phone} ${C.phone}</a><a href="quote.html">${I.quote} Request a quote</a></div>
    </div></div>
  </header>
  <div class="mnav" id="mnav" aria-hidden="true"><div class="scrim" data-close></div><div class="panel">
    <div class="top"><img src="assets/img/logo-mark.png" alt="MAJ"><button class="x" data-close aria-label="Close menu">${I.x}</button></div>
    <div class="grp"><h6>Shop</h6>${CATS.map(c => `<a href="shop.html?cat=${c.id}">${c.name}<small>${P.filter(p => p.cat === c.id).length}</small></a>`).join('')}<a href="shop.html">All products<small>${P.length}</small></a></div>
    <div class="grp"><h6>Company</h6><a href="services.html">Services</a><a href="about.html">About MAJ</a><a href="contact.html">Contact</a><a href="policies.html">Shipping &amp; returns</a></div>
    <div class="grp"><h6>Your account</h6><a href="cart.html">Cart<small data-cc2></small></a><a href="quote.html">Quote list<small data-qc2></small></a><a href="orders.html">Track orders</a></div>
    <div class="foot"><a href="tel:${C.phoneHref}">${C.phone}</a><a href="mailto:${C.email}">${C.email}</a><span>Mon–Fri · 9AM–5PM ET</span></div>
  </div></div>`;
}

function footer() {
  return `<footer class="ft"><div class="wrap">
    <div class="ft-top">
      <div class="ft-brand"><img src="assets/img/logo-mark.png" alt="MAJ Global Ventures & Services"><p>Industrial supply, genuine Fisher® OEM parts, oilfield equipment and pro-grade power tools — sourced and shipped from Alpharetta, Georgia to job sites worldwide.</p>
        <div class="ct"><a href="tel:${C.phoneHref}">${I.phone}${C.phone}</a><a href="mailto:${C.email}">${I.mail}${C.email}</a></div></div>
      <div><h6>Shop</h6><ul><li><a href="shop.html?cat=power-tools">Power tools</a></li><li><a href="shop.html?cat=oilfield">Oilfield equipment</a></li><li><a href="shop.html?cat=fisher">Fisher® OEM parts</a></li><li><a href="shop.html?cat=gems">Gemstones</a></li><li><a href="shop.html">All products</a></li><li><a href="quote.html">Request a quote</a></li></ul></div>
      <div><h6>Services</h6><ul><li><a href="services.html#oem">OEM parts sourcing</a></li><li><a href="services.html#supply">Industrial supply</a></li><li><a href="services.html#trade">Market entry &amp; distribution</a></li><li><a href="services.html#trade">Sourcing &amp; supply chain</a></li><li><a href="services.html#process">How we work</a></li></ul></div>
      <div><h6>Company</h6><ul><li><a href="about.html">About MAJ</a></li><li><a href="about.html#ceo">CEO statement</a></li><li><a href="about.html#projects">Projects</a></li><li><a href="about.html#reviews">Testimonials</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h6>Help</h6><ul><li><a href="orders.html">Track an order</a></li><li><a href="policies.html#shipping">Shipping</a></li><li><a href="policies.html#returns">Returns</a></li><li><a href="policies.html#payment">Payment options</a></li><li><a href="contact.html#faq">FAQ</a></li></ul></div>
    </div>
    <div class="ft-mid">
      <div class="ft-badges"><span>${I.shield}AML certified</span><span>${I.checkC}Genuine OEM parts</span><span>${I.globe}Export documentation</span><span>${I.clock}Quotes in 2 business days</span></div>
      <div style="font-size:13px">Alpharetta, Georgia 30004, USA · Mon–Fri 9AM–5PM</div>
    </div>
    <div class="ft-bot"><span>© ${new Date().getFullYear()} MAJ Global Ventures &amp; Services. Fisher® and FIELDVUE™ are marks of Emerson; other brand names are trademarks of their respective owners.</span>
      <nav><a href="policies.html#terms">Terms</a><a href="policies.html#privacy">Privacy</a><a href="policies.html#returns">Returns</a></nav></div>
  </div></footer>`;
}

function drawerShell() {
  return `<div class="drawer" id="drawer" aria-hidden="true"><div class="scrim" data-close></div>
    <aside class="panel" role="dialog" aria-label="Cart">
      <div class="dr-hd"><h3>Your cart</h3><button data-close aria-label="Close cart">${I.x}</button></div>
      <div id="drShip"></div><div class="dr-body" id="drBody"></div><div class="dr-ft" id="drFt"></div>
    </aside></div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="x" aria-label="Close">${I.x}</button><button class="pv" aria-label="Previous">${I.left}</button><img alt=""><button class="nx" aria-label="Next">${I.arrow}</button><div class="cap"></div></div>`;
}

/* ---------------- counts, drawer, toast ---------------- */
function syncCounts() {
  const cc = cart.count(), qc = quote.count(), { sub } = cart.totals();
  $$('[data-cc]').forEach(e => { e.textContent = cc; e.classList.toggle('on', cc > 0); });
  $$('[data-qc]').forEach(e => { e.textContent = qc; e.classList.toggle('on', qc > 0); });
  $$('[data-cs]').forEach(e => e.textContent = money(sub));
  $$('[data-cc2]').forEach(e => e.textContent = cc || '');
  $$('[data-qc2]').forEach(e => e.textContent = qc || '');
}
const std = () => C.shipping.find(s => s.freeOver);
function freeShipHTML(sub) {
  const s = std(); if (!s) return '';
  const left = r2(s.freeOver - sub), pct = Math.min(100, sub / s.freeOver * 100);
  return `${left > 0 ? `Add <b>${money(left)}</b> more for <b>free ${s.name.toLowerCase()} shipping</b>` : `<b style="color:var(--green)">✓ Your order ships free</b> with ${s.name.toLowerCase()} delivery (US)`}<div class="bar"><i style="width:${pct}%"></i></div>`;
}
function renderDrawer() {
  const { lines, sub, saved } = cart.totals();
  $('#drShip').innerHTML = lines.length ? `<div class="dr-ship">${freeShipHTML(sub)}</div>` : '';
  $('#drBody').innerHTML = lines.length ? lines.map(l => `
    <div class="li"><a class="th" href="${url(l.p)}">${thumb(l.p)}</a>
      <div><a class="nm" href="${url(l.p)}">${esc(l.p.brand)} ${esc(l.p.name)}</a><div class="vr">${l.p.sku} · ${money(l.u)} each</div>
        <div class="ctl">${qtyHTML(l.qty, l.id)}<button class="rm" data-rm="${l.id}">Remove</button></div></div>
      <div class="amt">${money(l.total)}<s>${money(l.list * l.qty)}</s></div></div>`).join('')
    : `<div class="empty">${I.cart}<h4>Your cart is empty</h4><p>Pro-grade tools with 5% off, shipped fast.</p><a class="btn btn-dark" href="shop.html?cat=power-tools">Shop power tools</a></div>`;
  $('#drFt').innerHTML = lines.length ? `
    <div class="row"><span>Subtotal</span><b>${money(sub)}</b></div>
    <small>You’re saving ${money(saved)} (5% off). Shipping &amp; tax calculated at checkout.</small>
    <a class="btn btn-primary btn-lg btn-block" href="checkout.html">${I.lock} Checkout</a>
    <a class="btn btn-outline btn-block" href="cart.html">View cart</a>` : '';
}
const qtyHTML = (q, id, lg) => `<div class="qty${lg ? ' lg' : ''}" data-qid="${id || ''}"><button type="button" data-d="-1" aria-label="Decrease quantity">−</button><input type="number" min="1" max="999" value="${q}" aria-label="Quantity"><button type="button" data-d="1" aria-label="Increase quantity">+</button></div>`;
function bindQty(root, onChange) {
  root.addEventListener('click', e => {
    const b = e.target.closest('.qty button'); if (!b) return;
    const box = b.parentElement, inp = $('input', box); const v = Math.max(onChange ? 0 : 1, Math.min(999, (+inp.value || 1) + +b.dataset.d));
    inp.value = Math.max(1, v); onChange && onChange(box.dataset.qid, v, box);
  });
  root.addEventListener('change', e => {
    const inp = e.target.closest('.qty input'); if (!inp) return;
    const v = Math.max(1, Math.min(999, parseInt(inp.value) || 1)); inp.value = v; onChange && onChange(inp.parentElement.dataset.qid, v, inp.parentElement);
  });
}
function openDrawer() { renderDrawer(); const d = $('#drawer'); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); setTimeout(() => $('.dr-hd button', d).focus(), 50); }
function closeDrawer() { const d = $('#drawer'); d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); }
let toastT;
function toast(html) { const t = $('#toast'); t.innerHTML = I.checkC + '<span>' + html + '</span>'; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 4200); }

function addCart(id, qty = 1, btn) {
  cart.add(id, qty);
  if (btn) { const o = btn.innerHTML; btn.classList.add('done'); btn.innerHTML = I.check + (btn.classList.contains('addbtn') ? '' : ' Added'); setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = o; }, 1400); }
  openDrawer();
}
function addQuote(line, btn) {
  quote.add(line);
  if (btn) { const o = btn.innerHTML; btn.classList.add('done'); btn.innerHTML = I.check + (btn.classList.contains('addbtn') ? '' : ' Added to quote'); setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = o; }, 1400); }
  toast(`Added to your quote list. <a href="quote.html">View quote list →</a>`);
}

/* ---------------- product card ---------------- */
function card(p) {
  const badges = p.gem ? `<span class="bdg gem">${esc(p.tag)}</span>` : p.quoteOnly ? (p.oem ? '<span class="bdg oem">Genuine OEM</span>' : `<span class="bdg cert">${esc(p.brand)}</span>`) : `<span class="bdg sale">−${Math.round(C.toolDiscount * 100)}%</span>`;
  const price = p.quoteOnly
    ? `<div class="price q"><small>${p.range ? 'Est. from' : 'Price'}</small><b>${p.range ? big(p.range[0]) : p.gem ? 'Ask for price' : 'On request'}</b></div>`
    : `<div class="price"><b>${money(unit(p))}</b><s>${money(p.price)}</s></div>`;
  const btn = p.quoteOnly
    ? `<button class="addbtn q" data-quote="${p.id}" aria-label="Add ${esc(p.name)} to quote list" title="Add to quote list">${I.quotePlus}</button>`
    : `<button class="addbtn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart" title="Add to cart">${I.cartPlus}</button>`;
  return `<article class="pc">
    <a class="pc-img" href="${url(p)}" tabindex="-1" aria-hidden="true"><span class="badges">${badges}</span>${thumb(p)}</a>
    <div class="pc-body"><div class="pc-info">
      <div class="pc-brand">${esc(p.brand)}</div>
      <a class="pc-name" href="${url(p)}">${esc(p.name)}</a>
      <div class="sku">${p.sku}</div>
      <div class="pc-lead${p.quoteOnly ? ' q' : ''}"><i></i>${p.quoteOnly && !p.gem ? (p.range ? `Up to ${big(p.range[1])} · quoted` : 'Quoted by part number') : esc(p.lead)}</div>
      <p class="pc-desc">${esc(p.summary)}</p></div>
      <div class="pc-foot">${price}${btn}</div>
    </div></article>`;
}
function bindCards(root = document) {
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); addCart(a.dataset.add, 1, a); return; }
    const q = e.target.closest('[data-quote]'); if (q) { e.preventDefault(); const p = byId(q.dataset.quote); addQuote({ id: p.id, name: p.name, qty: 1, variant: p.variants?.[0]?.name || '', notes: '' }, q); }
  });
}

/* ---------------- search suggest ---------------- */
function score(p, terms) {
  const hay = `${p.name} ${p.brand} ${p.sku} ${catOf(p.cat).name} ${subName(p.cat, p.sub)} ${p.summary}`.toLowerCase();
  let s = 0; for (const t of terms) { if (!hay.includes(t)) return 0; s += (p.name.toLowerCase().includes(t) ? 3 : 0) + (p.brand.toLowerCase().includes(t) ? 2 : 0) + (p.sku.toLowerCase().includes(t) ? 4 : 0) + 1; }
  return s;
}
function search(q, cat) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  let list = P.filter(p => !cat || p.cat === cat);
  if (!terms.length) return list;
  return list.map(p => [p, score(p, terms)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
function initSearch() {
  const f = $('#search'), inp = $('#sq'), box = $('#suggest'), sel = $('select', f); let idx = -1;
  const render = () => {
    const q = inp.value.trim(); if (q.length < 2) { box.classList.remove('open'); return; }
    const r = search(q, sel.value).slice(0, 6); idx = -1;
    box.innerHTML = r.length ? r.map(p => `<a href="${url(p)}"><span class="th">${thumb(p)}</span><span><b>${esc(fullName(p))}</b><small>${catOf(p.cat).short} · ${p.sku}</small></span><span class="pr">${p.quoteOnly ? 'Quote' : money(unit(p))}</span></a>`).join('') + `<a class="all" href="shop.html?q=${encodeURIComponent(q)}${sel.value ? '&cat=' + sel.value : ''}">See all results for “${esc(q)}” →</a>`
      : `<div class="none">No products match “${esc(q)}”. <a class="tlink" href="quote.html">Request it by part number →</a></div>`;
    box.classList.add('open');
  };
  inp.addEventListener('input', render); inp.addEventListener('focus', render);
  inp.addEventListener('keydown', e => {
    const items = $$('a', box); if (!box.classList.contains('open') || !items.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((a, i) => a.classList.toggle('on', i === idx)); }
    if (e.key === 'Enter' && idx >= 0) { e.preventDefault(); location.href = items[idx].href; }
    if (e.key === 'Escape') box.classList.remove('open');
  });
  document.addEventListener('click', e => { if (!f.contains(e.target)) box.classList.remove('open'); });
  f.addEventListener('submit', e => { if (!sel.value) sel.disabled = true; setTimeout(() => sel.disabled = false, 0); });
}

/* ---------------- lightbox ---------------- */
let lbList = [], lbI = 0;
function lightbox(list, i) {
  lbList = list; lbI = i; const lb = $('#lb');
  const show = () => { $('img', lb).src = lbList[lbI].src; $('img', lb).alt = lbList[lbI].cap || ''; $('.cap', lb).textContent = lbList[lbI].cap || ''; $('.pv', lb).style.display = $('.nx', lb).style.display = lbList.length > 1 ? '' : 'none'; };
  show(); lb.classList.add('open'); document.body.classList.add('lock');
  lb.onclick = e => { if (e.target === lb || e.target.closest('.x')) { lb.classList.remove('open'); document.body.classList.remove('lock'); } };
  $('.pv', lb).onclick = e => { e.stopPropagation(); lbI = (lbI - 1 + lbList.length) % lbList.length; show(); };
  $('.nx', lb).onclick = e => { e.stopPropagation(); lbI = (lbI + 1) % lbList.length; show(); };
}
document.addEventListener('keydown', e => {
  const lb = $('#lb'); if (lb && lb.classList.contains('open')) { if (e.key === 'Escape') lb.click(); if (e.key === 'ArrowRight') $('.nx', lb).click(); if (e.key === 'ArrowLeft') $('.pv', lb).click(); return; }
  if (e.key === 'Escape') { closeDrawer(); closeMnav(); $('#filters')?.classList.remove('open'); }
});
function closeMnav() { const m = $('#mnav'); if (!m) return; m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); }

/* ---------------- submissions (endpoint or email fallback) ---------------- */
async function submit(kind, subject, data, text) {
  if (C.formEndpoint) {
    try {
      const r = await fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: subject, kind, ...data, summary: text }) });
      if (r.ok) return 'endpoint';
    } catch {}
  }
  const a = document.createElement('a');
  a.href = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  document.body.appendChild(a); a.click(); a.remove();
  return 'email';
}
function validate(form) {
  let ok = true, first;
  $$('[required]', form).forEach(el => {
    if (el.closest('[hidden]')) return;
    const f = el.closest('.f'); const bad = el.type === 'email' ? !/^\S+@\S+\.\S+$/.test(el.value.trim()) : !el.value.trim();
    f && f.classList.toggle('err', bad); if (bad) { ok = false; first = first || el; }
  });
  if (first) { first.focus(); first.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  return ok;
}
document.addEventListener('input', e => { const f = e.target.closest('.f.err'); if (f) f.classList.remove('err'); });

/* =====================================================================
   PAGES
   ===================================================================== */
const pages = {};

pages.home = () => {
  const grid = $('#featGrid');
  const sets = { 'power-tools': P.filter(p => p.cat === 'power-tools').slice(0, 10), oilfield: P.filter(p => p.cat === 'oilfield'), fisher: P.filter(p => p.cat === 'fisher'), gems: P.filter(p => p.cat === 'gems') };
  const gl = $('#gemList'); if (gl) gl.innerHTML = sets.gems.map(p => `<a class="gb-row" href="${url(p)}"><span class="th">${thumb(p)}</span><span><b>${esc(p.name)}</b><small>${esc(subName(p.cat, p.sub))}</small></span><span class="ap">Ask for price →</span></a>`).join('');
  const show = k => { grid.innerHTML = sets[k].slice(0, 10).map(card).join(''); $('#featAll').href = `shop.html?cat=${k}`; };
  $$('#featTabs .tab').forEach(t => t.onclick = () => { $$('#featTabs .tab').forEach(x => x.classList.toggle('on', x === t)); show(t.dataset.k); });
  show('power-tools'); bindCards(grid);
  $$('[data-count]').forEach(e => e.textContent = P.filter(p => p.cat === e.dataset.count).length + ' products');
  $$('[data-catart]').forEach(e => e.innerHTML = art(e.dataset.catart));
  const ofl = $('#ofList'); if (ofl) ofl.innerHTML = ['surface-christmas-tree', 'top-drive-td1000', 'linear-shale-shaker-ss1200', 'subsea-christmas-tree'].map(byId).map(p => `<a class="ofc" href="${url(p)}"><div class="im"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy"></div><div class="bd"><small>${esc(p.brand)}</small><h4>${esc(p.name)}</h4><div class="rng">Est. <b>${big(p.range[0])} – ${big(p.range[1])}</b></div></div></a>`).join('');
  const oa = $('#oemArt'); if (oa) oa.innerHTML = ['seat-ring', 'valve-plug', 'cage', 'packing'].map(k => `<span>${art(k, 'art-dark')}</span>`).join('');
  const tg = $('#tGrid'); if (tg) tg.innerHTML = T.slice(0, 3).map(tcard).join('');
  const f = $('#oemForm');
  f && f.addEventListener('submit', e => {
    e.preventDefault(); if (!validate(f)) return;
    const d = Object.fromEntries(new FormData(f));
    quote.add({ id: null, name: `Fisher® OEM part ${d.part ? '— ' + d.part : ''}`.trim(), part: d.part, model: d.model, qty: Math.max(1, +d.qty || 1), notes: [d.model && 'Valve model: ' + d.model].filter(Boolean).join('') });
    location.href = 'quote.html?added=1';
  });
};
const tcard = t => `<figure class="tcard">${I.quoteMark.replace('<svg', '<svg class="q"')}<blockquote>${esc(t.q)}</blockquote><figcaption class="who"><span class="av">${esc(t.n[0])}</span><div><b>${esc(t.n)}</b><span>${esc(t.r)}</span></div></figcaption></figure>`;

/* ---------- shop ---------- */
pages.shop = () => {
  const st = { cat: params.get('cat') || '', sub: params.get('sub') || '', brand: params.get('brand') ? params.get('brand').split(',') : [], type: params.get('type') || '', q: params.get('q') || '', min: params.get('min') || '', max: params.get('max') || '', sort: params.get('sort') || 'featured', view: S.get('view', 'grid') };
  const brands = [...new Set(P.filter(p => !p.quoteOnly || p.oem).map(p => p.brand))];
  const fl = $('#filters');
  const countIn = fn => P.filter(fn).length;
  fl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px" class="ftoggle-hd"><h3 style="font-size:20px;text-transform:uppercase;font-stretch:75%">Filters</h3><button class="ftoggle btn btn-sm btn-outline" data-closef>${I.x}</button></div>
    <div class="fg"><h4>Category</h4>
      <label><input type="radio" name="cat" value=""${!st.cat ? ' checked' : ''}> All products <small>${P.length}</small></label>
      ${CATS.map(c => `<label><input type="radio" name="cat" value="${c.id}"${st.cat === c.id ? ' checked' : ''}> ${c.name} <small>${countIn(p => p.cat === c.id)}</small></label>
        <div class="sub" data-subs="${c.id}"${st.cat === c.id ? '' : ' hidden'}>${c.subs.map(s => `<label><input type="radio" name="sub" value="${s.id}"${st.sub === s.id ? ' checked' : ''}> ${s.name} <small>${countIn(p => p.cat === c.id && p.sub === s.id)}</small></label>`).join('')}</div>`).join('')}
    </div>
    <div class="fg"><h4>Brand <button type="button" data-clr="brand">Clear</button></h4>${brands.map(b => `<label><input type="checkbox" name="brand" value="${esc(b)}"${st.brand.includes(b) ? ' checked' : ''}> ${esc(b)} <small>${countIn(p => p.brand === b)}</small></label>`).join('')}</div>
    <div class="fg"><h4>How to buy</h4>
      <label><input type="radio" name="type" value=""${!st.type ? ' checked' : ''}> Any</label>
      <label><input type="radio" name="type" value="buy"${st.type === 'buy' ? ' checked' : ''}> Buy online <small>${countIn(p => !p.quoteOnly)}</small></label>
      <label><input type="radio" name="type" value="quote"${st.type === 'quote' ? ' checked' : ''}> Request a quote <small>${countIn(p => p.quoteOnly)}</small></label></div>
    <div class="fg"><h4>Price (USD)</h4><div class="prange"><input type="number" name="min" placeholder="Min" min="0" value="${esc(st.min)}" aria-label="Minimum price"><span>–</span><input type="number" name="max" placeholder="Max" min="0" value="${esc(st.max)}" aria-label="Maximum price"></div><p style="font-size:12px;color:var(--muted-2);margin-top:8px">Quoted items use their estimated starting price.</p></div>
    <div class="fg" style="border:0"><div class="note">${I.info}<span>Can’t find a part? <a class="tlink" href="quote.html">Request it by part number</a></span></div></div>`;
  const grid = $('#grid');
  const read = () => {
    const fd = new FormData(fl);
    st.cat = fd.get('cat') || ''; st.sub = st.cat ? (fd.get('sub') || '') : ''; st.brand = fd.getAll('brand'); st.type = fd.get('type') || ''; st.min = fd.get('min'); st.max = fd.get('max');
  };
  const priceOf = p => p.quoteOnly ? (p.range ? p.range[0] : null) : unit(p);
  const render = () => {
    let list = st.q ? search(st.q, '') : [...P];
    if (st.cat) list = list.filter(p => p.cat === st.cat);
    if (st.sub) list = list.filter(p => p.sub === st.sub);
    if (st.brand.length) list = list.filter(p => st.brand.includes(p.brand));
    if (st.type) list = list.filter(p => (st.type === 'quote') === !!p.quoteOnly);
    if (st.min) list = list.filter(p => priceOf(p) !== null && priceOf(p) >= +st.min);
    if (st.max) list = list.filter(p => priceOf(p) !== null && priceOf(p) <= +st.max);
    const sorters = { 'price-asc': (a, b) => (priceOf(a) ?? 9e9) - (priceOf(b) ?? 9e9), 'price-desc': (a, b) => (priceOf(b) ?? -1) - (priceOf(a) ?? -1), name: (a, b) => a.name.localeCompare(b.name) };
    if (sorters[st.sort]) list.sort(sorters[st.sort]);
    grid.className = 'grid' + (st.view === 'list' ? ' list' : ' g3');
    grid.innerHTML = st.sub === 'gold' && !list.length ? `<div class="empty" style="grid-column:1/-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" style="color:#C9A54A"><path d="M4 18h16l-2-6H6l-2 6ZM8 12l1.5-5h5L16 12"/></svg><h4>Gold is coming soon</h4><p>We’re adding gold to our range. Register your interest and we’ll contact you as soon as it’s available.</p><a class="btn btn-dark" href="contact.html?topic=gold">Register interest</a></div>`
      : list.length ? list.map(card).join('') : `<div class="empty" style="grid-column:1/-1">${I.search}<h4>No products found</h4><p>Try removing a filter — or send us the part number and we’ll source it.</p><a class="btn btn-dark" href="quote.html">Request by part number</a></div>`;
    $('#cnt').innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'product' : 'products'}${st.q ? ` for “${esc(st.q)}”` : ''}`;
    const c = catOf(st.cat);
    $('#ptitle').textContent = st.q ? `Search: ${st.q}` : st.sub ? subName(st.cat, st.sub) : c ? c.name : 'All products';
    $('#pdesc').textContent = st.q ? 'Results across power tools, oilfield equipment and Fisher® OEM parts.' : c ? c.blurb : 'Power tools with 5% off, plus oilfield equipment and genuine Fisher® OEM parts quoted to your specification.';
    $('#crumbCat').innerHTML = c ? `<span aria-hidden="true">/</span>${st.sub ? `<a href="shop.html?cat=${c.id}">${c.name}</a><span aria-hidden="true">/</span><b>${subName(st.cat, st.sub)}</b>` : `<b>${c.name}</b>`}` : `<span aria-hidden="true">/</span><b>${st.q ? 'Search' : 'All products'}</b>`;
    document.title = `${$('#ptitle').textContent} | MAJ Global Ventures & Services`;
    const banner = $('#catBanner');
    banner.innerHTML = st.cat === 'fisher' ? `<div class="cat-banner"><div><h3>Have a Fisher® part number?</h3><p>Send the part number, or your valve model, size and serial, and we’ll quote genuine OEM parts within 2 business days. No minimum order.</p></div><a class="btn btn-primary" href="quote.html">Request by part number</a></div>`
      : st.cat === 'oilfield' ? `<div class="cat-banner"><div><h3>Configured to your well</h3><p>Prices shown are estimates. Add equipment to your quote list and we’ll confirm configuration, lead time and freight (FOB Houston or delivered).</p></div><a class="btn btn-primary" href="quote.html">View quote list</a></div>`
      : st.cat === 'gems' ? `<div class="cat-banner gem"><div><h3>Every stone is priced individually</h3><p>Add stones to your quote list, or ask about a specific weight, colour or quantity. We reply within 2 business days. <b style="color:#E9CF85">Gold is coming soon.</b></p></div><a class="btn btn-white" href="contact.html?topic=gold">Register interest in gold</a></div>`
      : st.cat === 'power-tools' ? `<div class="cat-banner"><div><h3>5% off — already applied</h3><p>Every power tool is priced with your 5% discount. Free standard shipping on US orders over $${std()?.freeOver}.</p></div><a class="btn btn-white" href="#grid">Shop the range</a></div>` : '';
    const chips = [];
    if (st.q) chips.push(['q', `“${st.q}”`]);
    if (c) chips.push(['cat', c.name]);
    if (st.sub) chips.push(['sub', subName(st.cat, st.sub)]);
    st.brand.forEach(b => chips.push(['brand:' + b, b]));
    if (st.type) chips.push(['type', st.type === 'buy' ? 'Buy online' : 'Request a quote']);
    if (st.min || st.max) chips.push(['price', `${st.min ? '$' + st.min : '$0'} – ${st.max ? '$' + st.max : 'any'}`]);
    $('#chips').innerHTML = chips.map(([k, t]) => `<span class="chip">${esc(t)}<button data-chip="${esc(k)}" aria-label="Remove filter">${I.x}</button></span>`).join('') + (chips.length > 1 ? '<button class="chip clear" data-chip="all">Clear all</button>' : '');
    const u = new URLSearchParams(); ['cat', 'sub', 'type', 'q', 'min', 'max'].forEach(k => st[k] && u.set(k, st[k])); if (st.brand.length) u.set('brand', st.brand.join(',')); if (st.sort !== 'featured') u.set('sort', st.sort);
    history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
    $$('.hd-nav nav>a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === `shop.html?cat=${st.cat}`));
  };
  fl.addEventListener('change', e => {
    if (e.target.name === 'cat') { $$('[data-subs]', fl).forEach(d => d.hidden = d.dataset.subs !== e.target.value); $$('input[name=sub]', fl).forEach(i => i.checked = false); }
    read(); render();
  });
  fl.addEventListener('click', e => {
    if (e.target.closest('[data-clr]')) { $$('input[name=brand]', fl).forEach(i => i.checked = false); read(); render(); }
    if (e.target.closest('[data-closef]')) fl.classList.remove('open');
  });
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('[data-chip]'); if (!b) return; const k = b.dataset.chip;
    if (k === 'all') { st.q = ''; fl.reset(); $$('input[name=brand],input[name=sub]', fl).forEach(i => i.checked = false); $$('input[name=min],input[name=max]', fl).forEach(i => i.value = ''); $('input[name=cat][value=""]', fl).checked = true; $('input[name=type][value=""]', fl).checked = true; $$('[data-subs]', fl).forEach(d => d.hidden = true); $('#sq').value = ''; }
    else if (k === 'q') { st.q = ''; $('#sq').value = ''; }
    else if (k === 'cat') { $('input[name=cat][value=""]', fl).checked = true; $$('input[name=sub]', fl).forEach(i => i.checked = false); $$('[data-subs]', fl).forEach(d => d.hidden = true); }
    else if (k === 'sub') $$('input[name=sub]', fl).forEach(i => i.checked = false);
    else if (k === 'type') $('input[name=type][value=""]', fl).checked = true;
    else if (k === 'price') $$('input[name=min],input[name=max]', fl).forEach(i => i.value = '');
    else if (k.startsWith('brand:')) $$('input[name=brand]', fl).forEach(i => { if (i.value === k.slice(6)) i.checked = false; });
    read(); render();
  });
  const sort = $('#sort'); sort.value = st.sort; sort.onchange = () => { st.sort = sort.value; render(); };
  $$('#view button').forEach(b => { b.classList.toggle('on', b.dataset.v === st.view); b.onclick = () => { st.view = b.dataset.v; S.set('view', st.view); $$('#view button').forEach(x => x.classList.toggle('on', x === b)); render(); }; });
  $('#openF').onclick = () => fl.classList.add('open');
  bindCards(grid); render();
};

/* ---------- product ---------- */
pages.product = () => {
  const p = byId(params.get('id'));
  const root = $('#pdp');
  if (!p) { root.innerHTML = `<div class="empty" style="padding:100px 20px">${I.search}<h4>Product not found</h4><p>It may have moved. Browse the catalog or send us the part number.</p><a class="btn btn-dark" href="shop.html">Browse all products</a></div>`; return; }
  const c = catOf(p.cat);
  document.title = `${fullName(p)} | MAJ Global Ventures & Services`;
  $('meta[name=description]')?.setAttribute('content', p.summary);
  const rv = S.get('recent').filter(x => x !== p.id); rv.unshift(p.id); S.set('recent', rv.slice(0, 8));
  const media = [p.img ? { t: 'img', src: p.img, cap: p.name } : { t: 'art', k: p.art }].concat((p.photos || []).map(src => ({ t: 'img', src, cap: p.name })), (p.gallery || []).map(src => ({ t: 'img', src, cap: `${p.name} — specification sheet`, sheet: true })));
  const priceBlock = p.quoteOnly
    ? `<div class="pd-price q"><small>${p.range ? 'Estimated price range' : 'Pricing'}</small><b>${p.range ? `${big(p.range[0])} – ${big(p.range[1])}` : p.gem ? 'Ask for price' : 'Quoted to your part number'}</b><span style="font-size:13.5px;color:var(--muted)">${p.range ? 'Final price depends on configuration, materials and delivery. USD, FOB Houston unless quoted delivered.' : p.gem ? 'Each stone is priced individually. We reply within 2 business days.' : 'Free quote within 2 business days. No minimum order.'}</span></div>`
    : `<div class="pd-price"><b>${money(unit(p))}</b><s>${money(p.price)}</s><span class="save">Save ${money(r2(p.price - unit(p)))} · 5% off</span></div>`;
  const buy = p.quoteOnly ? `
    ${p.variants ? `<div><div style="font-size:13px;font-weight:700;margin-bottom:8px">Configuration</div><div class="variants">${p.variants.map((v, i) => `<label><input type="radio" name="variant" value="${esc(v.name)}"${i ? '' : ' checked'}><span><b>${esc(v.name)}</b><small>${esc(v.note)}</small></span><span class="vp">Est. ${big(v.est)}</span></label>`).join('')}</div></div>` : ''}
    ${p.gem ? `<div class="f"><label for="vm">Notes <span class="opt">(optional)</span></label><input id="vm" placeholder="Quantity, intended use, delivery location…"></div>` : p.oem ? `<div class="fgrid"><div class="f"><label for="pn">Part number <span class="opt">(if known)</span></label><input id="pn" placeholder="e.g. 1R5795X0012"></div><div class="f"><label for="vm">Valve / actuator model &amp; size</label><input id="vm" placeholder="e.g. easy-e ET, 2&quot;"></div></div>` : `<div class="f"><label for="vm">Notes for our engineers <span class="opt">(optional)</span></label><input id="vm" placeholder="Pressure rating, size, delivery location…"></div>`}
    <div class="bb-row">${qtyHTML(1, '', true)}<button class="btn btn-royal btn-lg" id="addQ">${I.quotePlus} Add to quote list</button></div>
    <a class="btn btn-outline btn-block" href="quote.html" id="goQ">${p.gem ? 'Ask for price now' : 'Request quote now'}</a>
    <div class="bb-list"><div>${I.clock}<span><b>${p.gem ? 'Price within 2 business days' : 'Quote within 2 business days'}</b> — free, no obligation</span></div>${p.gem ? `<div>${I.doc}<span><b>Details in writing</b> — weight, colour and quantity confirmed with your price</span></div>` : `<div>${I.shield}<span><b>${p.oem ? 'Genuine Fisher® OEM' : 'Certified equipment'}</b> — ${p.oem ? 'full traceability, no will-fit substitutes' : 'API standards, inspection documentation available'}</span></div>`}<div>${I.globe}<span><b>Worldwide delivery</b> — export documentation and freight arranged</span></div></div>`
    : `
    <div class="avail">${I.checkC} Available to order · ${esc(p.lead)}</div>
    <div class="bb-row">${qtyHTML(1, '', true)}<button class="btn btn-primary btn-lg" id="addC">${I.cartPlus} Add to cart</button></div>
    <button class="btn btn-dark btn-block btn-lg" id="buyNow">Buy now</button>
    <div class="bb-list"><div>${I.truck}<span><b>Free standard shipping</b> on US orders over $${std()?.freeOver} · Express available</span></div><div>${I.tag}<span><b>Buying 10 or more?</b> <a class="tlink" href="#" id="bulk">Request volume pricing</a></span></div><div>${I.shield}<span><b>Manufacturer warranty</b> · 30-day returns on unused items</span></div></div>`;
  const others = P.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  root.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="shop.html?cat=${c.id}">${c.name}</a><span aria-hidden="true">/</span><a href="shop.html?cat=${c.id}&sub=${p.sub}">${subName(p.cat, p.sub)}</a><span aria-hidden="true">/</span><b>${esc(p.name)}</b></nav>
    <div class="pdp">
      <div class="gal${media.length > 1 ? '' : ' single'}">
        <div class="thumbs">${media.length > 1 ? media.map((m, i) => `<button class="${i ? '' : 'on'}" data-m="${i}" aria-label="View image ${i + 1}">${m.t === 'art' ? art(m.k) : `<img src="${m.src}" alt="">`}</button>`).join('') : ''}</div>
        <div class="main" id="gmain"></div>
      </div>
      <div>
        <a class="pd-brand" href="shop.html?${p.quoteOnly && !p.oem ? 'cat=' + p.cat : 'brand=' + encodeURIComponent(p.brand)}">${esc(p.brand)}</a>
        <h1>${esc(p.name)}</h1>
        <div class="pd-meta"><span class="sku">SKU ${p.sku}</span><span>${c.name} · ${subName(p.cat, p.sub)}</span>${p.quoteOnly ? '<span class="status">Quote item</span>' : ''}</div>
        ${priceBlock}
        <p class="pd-sum">${esc(p.summary)}</p>
        <form class="buybox" onsubmit="return false">${buy}</form>
        <ul class="pd-feat">${p.features.slice(0, 4).map(f => `<li>${I.check}<span>${esc(f)}</span></li>`).join('')}</ul>
      </div>
    </div>
    <div class="pd-tabs">
      <div class="pd-tabnav" role="tablist"><button class="on" data-t="ov">Overview</button><button data-t="sp">Specifications</button>${p.gallery ? '<button data-t="sh">Spec sheet</button>' : ''}<button data-t="dl">${p.quoteOnly ? 'Quotes &amp; delivery' : 'Shipping &amp; returns'}</button></div>
      <div class="pd-pane on" data-p="ov"><p>${esc(p.summary)}</p><ul class="pd-feat">${p.features.map(f => `<li>${I.check}<span>${esc(f)}</span></li>`).join('')}</ul></div>
      <div class="pd-pane" data-p="sp"><table class="spec-tbl"><tbody><tr><th>SKU</th><td>${p.sku}</td></tr><tr><th>Brand / standard</th><td>${esc(p.brand)}</td></tr>${p.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table><p class="spec-note">${p.gem ? 'Weight and details are confirmed in writing with your price.' : p.quoteOnly ? 'Specifications shown are typical. Final configuration, materials and certifications are confirmed in your written quote.' : 'Specifications are typical for this model family. The exact model number and kit contents are confirmed on your order confirmation.'}</p></div>
      ${p.gallery ? `<div class="pd-pane" data-p="sh"><img src="${p.gallery[0]}" alt="${esc(p.name)} specification sheet" style="width:100%;border-radius:8px;border:1px solid var(--line);cursor:zoom-in" id="sheetImg" loading="lazy"><p class="spec-note">Manufacturer catalog sheet. Pricing on the sheet is indicative; your MAJ quote is final.</p></div>` : ''}
      <div class="pd-pane" data-p="dl">${p.quoteOnly
        ? `<p><b>How quoting works.</b> Add the item to your quote list with any part numbers or notes, then send the list. Our team confirms availability, configuration, lead time and freight, and replies with a written quote within 2 business days.</p><p><b>Delivery.</b> We ship worldwide and prepare compliant export documentation. Large equipment ships FOB Houston, TX or delivered to site by arrangement.</p><p><b>Payment.</b> Bank transfer or purchase order for approved business customers. See <a class="tlink" href="policies.html#payment">payment options</a>.</p>`
        : `<p><b>Shipping.</b> ${C.shipping.filter(s => !s.quoted).map(s => `${s.name} (${s.eta}) ${s.freeOver ? `— free over $${s.freeOver}, otherwise ${money(s.price)}` : `— ${money(s.price)}`}`).join('; ')}. International orders ship by quoted freight.</p><p><b>Returns.</b> Unused items in original packaging can be returned within 30 days. See our <a class="tlink" href="policies.html#returns">returns policy</a>.</p><p><b>Warranty.</b> All tools carry the manufacturer’s warranty. We help with warranty claims.</p>`}</div>
    </div>
    ${others.length ? `<section class="sec-sm" style="padding-bottom:0"><div class="sec-hd"><div><span class="eyebrow">More in ${c.short}</span><h2 class="h2">You may also need</h2></div><a class="tlink" href="shop.html?cat=${c.id}">View all ${I.arrow}</a></div><div class="grid" id="rel">${others.map(card).join('')}</div></section>` : ''}
    <section class="sec-sm" id="recentWrap" hidden style="padding-bottom:0"><div class="sec-hd"><div><span class="eyebrow">Your history</span><h2 class="h2">Recently viewed</h2></div></div><div class="grid g5" id="recent"></div></section>`;
  const gm = $('#gmain');
  const showM = i => { const m = media[i]; gm.innerHTML = (m.t === 'art' ? art(m.k) : `<img src="${m.src}" alt="${esc(m.cap)}"${m.sheet ? ' class="sheet"' : ''}>`) + (m.t === 'img' ? `<span class="zoomhint">${I.zoom} Click to enlarge</span>` : ''); gm.dataset.i = i; $$('.thumbs button', root).forEach((b, j) => b.classList.toggle('on', i === j)); };
  showM(0);
  $$('.thumbs button', root).forEach(b => b.onclick = () => showM(+b.dataset.m));
  const imgs = media.filter(m => m.t === 'img');
  gm.onclick = () => { const m = media[+gm.dataset.i]; if (m.t === 'img') lightbox(imgs, imgs.indexOf(m)); };
  $('#sheetImg')?.addEventListener('click', () => lightbox(imgs, imgs.length - 1));
  $$('.pd-tabnav button', root).forEach(b => b.onclick = () => { $$('.pd-tabnav button', root).forEach(x => x.classList.toggle('on', x === b)); $$('.pd-pane', root).forEach(x => x.classList.toggle('on', x.dataset.p === b.dataset.t)); });
  bindQty(root);
  const qv = () => Math.max(1, +$('.buybox .qty input', root).value || 1);
  if (p.quoteOnly) {
    const line = () => { const pn = $('#pn')?.value.trim(), vm = $('#vm')?.value.trim(); return { id: p.id, name: p.name, qty: qv(), variant: $('input[name=variant]:checked', root)?.value || '', notes: [pn && `Part no. ${pn}`, vm].filter(Boolean).join(' · ') }; };
    $('#addQ').onclick = e => addQuote(line(), e.currentTarget);
    $('#goQ').onclick = e => { e.preventDefault(); quote.add(line()); location.href = 'quote.html'; };
  } else {
    $('#addC').onclick = e => addCart(p.id, qv(), e.currentTarget);
    $('#buyNow').onclick = () => { cart.add(p.id, qv()); location.href = 'checkout.html'; };
    $('#bulk').onclick = e => { e.preventDefault(); addQuote({ id: p.id, name: p.name, qty: Math.max(10, qv()), variant: '', notes: 'Volume pricing request' }); };
  }
  $('#rel') && bindCards($('#rel'));
  const rec = rv.slice(1, 6).map(byId).filter(Boolean);
  if (rec.length) { $('#recentWrap').hidden = false; $('#recent').innerHTML = rec.map(card).join(''); bindCards($('#recent')); }
};

/* ---------- cart page ---------- */
pages.cart = () => {
  const root = $('#cartRoot');
  const render = () => {
    const { lines, sub, saved } = cart.totals(); const qn = quote.count();
    const qnote = qn ? `<div class="note" style="margin-top:16px">${I.quote}<span>You also have <b>${qn}</b> item${qn > 1 ? 's' : ''} in your quote list. <a class="tlink" href="quote.html">Send quote request →</a></span></div>` : '';
    if (!lines.length) { root.innerHTML = `<div class="empty" style="padding:80px 20px">${I.cart}<h4>Your cart is empty</h4><p>Power tools ship fast with 5% off. Oilfield equipment and OEM parts are quoted.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-primary" href="shop.html?cat=power-tools">Shop power tools</a><a class="btn btn-outline" href="quote.html">Request a quote</a></div></div>${qnote}`; return; }
    const s = std(), estShip = s && sub >= s.freeOver ? 0 : s?.price;
    root.innerHTML = `<div class="cartpg">
      <div>
        <div class="freebar">${freeShipHTML(sub)}</div>
        <div class="cart-tbl"><div class="cart-hd"><span>Product</span><span>Price</span><span>Quantity</span><span style="text-align:right">Total</span></div>
        ${lines.map(l => `<div class="cr"><div class="pi"><a class="th" href="${url(l.p)}">${thumb(l.p)}</a><div><div class="pc-brand">${esc(l.p.brand)}</div><a class="nm" href="${url(l.p)}">${esc(l.p.name)}</a><div class="sku">${l.p.sku}</div><div class="ld">${esc(l.p.lead)}</div><div class="acts"><button data-rm="${l.id}">Remove</button><button data-toq="${l.id}">Move to quote list</button></div></div></div>
          <div class="up">${money(l.u)}<s>${money(l.list)}</s></div><div>${qtyHTML(l.qty, l.id)}</div><div class="tot">${money(l.total)}</div></div>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:16px;gap:10px;flex-wrap:wrap"><a class="tlink" href="shop.html">${I.left} Continue shopping</a><button class="tlink" style="color:var(--muted)" id="clearCart">Clear cart</button></div>
        ${qnote}
      </div>
      <aside class="summary"><h3>Order summary</h3>
        <div class="sm-row"><span>List price</span><span>${money(r2(sub + saved))}</span></div>
        <div class="sm-row sv"><span>5% tool discount</span><span>−${money(saved)}</span></div>
        <div class="sm-row"><span>Subtotal</span><span>${money(sub)}</span></div>
        <div class="sm-row"><span>Shipping <small class="muted">(est. US ${s?.name.toLowerCase()})</small></span><span>${estShip ? money(estShip) : '<b style="color:var(--green)">Free</b>'}</span></div>
        <div class="sm-row"><span>Tax</span><span class="muted">At checkout</span></div>
        <div class="sm-row total"><span>Estimated total</span><span>${money(r2(sub + (estShip || 0)))}</span></div>
        <a class="btn btn-primary btn-lg btn-block" href="checkout.html">${I.lock} Proceed to checkout</a>
        <div class="secure">${I.shield} Secure checkout · No payment taken until your order is confirmed</div>
      </aside></div>`;
  };
  bindQty(root, (id, v) => { cart.setQty(id, v); render(); });
  root.addEventListener('click', e => {
    const rm = e.target.closest('[data-rm]'); if (rm) { cart.setQty(rm.dataset.rm, 0); render(); }
    const tq = e.target.closest('[data-toq]'); if (tq) { const l = cart.items().find(x => x.id === tq.dataset.toq); quote.add({ id: l.id, name: byId(l.id).name, qty: l.qty, variant: '', notes: '' }); cart.setQty(l.id, 0); render(); toast('Moved to your quote list. <a href="quote.html">View →</a>'); }
    if (e.target.closest('#clearCart')) { cart.clear(); render(); }
  });
  render();
};

/* ---------- checkout ---------- */
const STATES = 'AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,DC District of Columbia,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming'.split(',').map(s => [s.slice(0, 2), s.slice(3)]);
const COUNTRIES = ['United States', 'Canada', 'Mexico', 'Nigeria', 'Ghana', 'South Africa', 'United Kingdom', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Other'];
pages.checkout = () => {
  if (!cart.count()) { location.replace('cart.html'); return; }
  const f = $('#ckForm');
  $('#state').innerHTML = '<option value="">Select state</option>' + STATES.map(([a, n]) => `<option value="${a}"${a === 'GA' ? '' : ''}>${n}</option>`).join('');
  $('#country').innerHTML = COUNTRIES.map(c => `<option>${c}</option>`).join('');
  const shipBox = $('#shipOpts');
  const calc = () => {
    const { lines, sub, saved } = cart.totals();
    const intl = $('#country').value !== 'United States';
    const opts = C.shipping.filter(s => intl ? s.quoted : true);
    const cur = $('input[name=ship]:checked', f)?.value;
    const chosen = opts.find(s => s.id === cur) || opts[0];
    shipBox.innerHTML = opts.map(s => { const free = s.freeOver && sub >= s.freeOver; return `<label class="radio"><input type="radio" name="ship" value="${s.id}"${s === chosen ? ' checked' : ''}><span class="rb"><b>${s.name}</b><small>${s.eta}${s.freeOver && !free ? ` · free over $${s.freeOver}` : ''}</small></span><span class="rp">${s.quoted ? 'Quoted' : free ? '<span style="color:var(--green)">Free</span>' : money(s.price)}</span></label>`; }).join('');
    const shipCost = chosen.quoted ? 0 : (chosen.freeOver && sub >= chosen.freeOver ? 0 : chosen.price);
    const st = intl ? '' : $('#state').value; const rate = C.taxRates[st] || 0; const tax = r2(sub * rate);
    const total = r2(sub + shipCost + tax);
    $('#ckItems').innerHTML = lines.map(l => `<div class="li"><span class="th">${thumb(l.p)}<em>${l.qty}</em></span><div><span class="nm">${esc(l.p.brand)} ${esc(l.p.name)}</span><div class="vr">${l.p.sku}</div></div><div class="amt">${money(l.total)}</div></div>`).join('');
    $('#ckTot').innerHTML = `
      <div class="sm-row"><span>Subtotal</span><span>${money(sub)}</span></div>
      <div class="sm-row sv"><span>You saved (5%)</span><span>−${money(saved)}</span></div>
      <div class="sm-row"><span>Shipping · ${chosen.name}</span><span>${chosen.quoted ? 'Quoted' : shipCost ? money(shipCost) : 'Free'}</span></div>
      <div class="sm-row"><span>${rate ? `Sales tax (${st} ${(rate * 100).toFixed(2)}%)` : 'Sales tax'}</span><span>${rate ? money(tax) : intl ? 'N/A' : st ? 'Confirmed on invoice' : 'Enter state'}</span></div>
      <div class="sm-row total"><span>Total <small class="muted" style="font-weight:400">USD</small></span><span>${money(total)}</span></div>
      ${chosen.quoted ? '<p class="ck-legal" style="margin-top:6px">Freight is quoted separately before any payment is taken.</p>' : ''}`;
    return { lines, sub, saved, ship: chosen, shipCost, tax, total, rate };
  };
  const intlToggle = () => { const us = $('#country').value === 'United States'; $('#stateWrap').hidden = !us; $('#regionWrap').hidden = us; $('#state').required = us; $('#zipLbl').textContent = us ? 'ZIP code' : 'Postal code'; };
  $('#country').onchange = () => { intlToggle(); calc(); };
  f.addEventListener('change', e => { if (e.target.name === 'pay') $('#poWrap').hidden = e.target.value !== 'po'; if (['ship', 'state'].includes(e.target.name) || e.target.id === 'state') calc(); });
  intlToggle(); calc();
  f.addEventListener('submit', async e => {
    e.preventDefault(); if (!validate(f)) return;
    const d = Object.fromEntries(new FormData(f)); const t = calc();
    const now = new Date(); const id = `MAJ-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const payName = { link: 'Card — secure payment link', wire: 'Bank transfer (wire / ACH)', po: 'Purchase order' }[d.pay];
    const addr = [d.company, `${d.first} ${d.last}`, d.addr1, d.addr2, `${d.city}${d.country === 'United States' ? ', ' + d.state : d.region ? ', ' + d.region : ''} ${d.zip}`, d.country].filter(Boolean);
    const order = { id, date: now.toISOString(), email: d.email, phone: d.phone, addr, pay: d.pay, payName, po: d.po || '', notes: d.notes || '', ship: { name: t.ship.name, eta: t.ship.eta, cost: t.shipCost, quoted: !!t.ship.quoted }, items: t.lines.map(l => ({ id: l.id, sku: l.p.sku, name: `${l.p.brand} ${l.p.name}`, qty: l.qty, unit: l.u, total: l.total })), sub: t.sub, saved: t.saved, tax: t.tax, taxNote: t.rate ? '' : 'confirmed on invoice', total: t.total };
    const text = [`NEW ORDER ${id}`, `Date: ${now.toLocaleString()}`, '', 'ITEMS', ...order.items.map(i => `${i.qty} × ${i.name} (${i.sku}) @ ${money(i.unit)} = ${money(i.total)}`), '', `Subtotal: ${money(order.sub)} (saved ${money(order.saved)})`, `Shipping: ${order.ship.name} — ${order.ship.quoted ? 'to be quoted' : money(order.ship.cost)}`, `Tax: ${order.tax ? money(order.tax) : order.taxNote}`, `TOTAL: ${money(order.total)}`, '', 'SHIP TO', ...addr, '', `Email: ${d.email}`, `Phone: ${d.phone}`, `Payment: ${payName}${d.po ? ' — PO ' + d.po : ''}`, d.notes ? `Notes: ${d.notes}` : ''].join('\n');
    const btn = $('#placeBtn'); btn.disabled = true; btn.textContent = 'Placing order…';
    order.sentVia = await submit('order', `Order ${id} — ${d.company || d.first + ' ' + d.last}`, { order }, text);
    S.set('orders', [order, ...S.get('orders')]); cart.clear();
    setTimeout(() => location.href = `order.html?id=${id}`, order.sentVia === 'email' ? 700 : 0);
  });
};

/* ---------- order confirmation ---------- */
pages.order = () => {
  const o = S.get('orders').find(x => x.id === params.get('id')); const root = $('#orderRoot');
  if (!o) { root.innerHTML = `<div class="empty" style="padding:90px 20px">${I.box}<h4>Order not found</h4><p>Orders are saved in the browser they were placed from. Contact us with your order number for an update.</p><a class="btn btn-dark" href="orders.html">Track an order</a></div>`; return; }
  const next = { link: 'We’ll confirm stock and email a secure card payment link within 1 business day. Your order ships once payment is received.', wire: 'We’ll email a pro-forma invoice with our bank details within 1 business day. Your order ships once funds clear.', po: 'We’ll review your purchase order and confirm terms within 1 business day.' }[o.pay];
  root.innerHTML = `<div class="conf">
    <div class="conf-hd"><span class="ok">${I.check}</span><div><h1>Thank you — order received</h1><p>Order <b style="color:var(--ink)">${o.id}</b> · placed ${new Date(o.date).toLocaleDateString('en-US', { dateStyle: 'long' })} · confirmation to ${esc(o.email)}</p></div></div>
    ${o.sentVia === 'email' ? `<div class="note" style="margin-bottom:16px;background:var(--orange-t)">${I.info}<span><b>One last step:</b> your email app opened with the order details addressed to ${C.email}. Please press <b>Send</b> so our team receives it. Didn’t open? <a class="tlink" href="mailto:${C.email}?subject=${encodeURIComponent('Order ' + o.id)}">Email us your order number</a>.</span></div>` : ''}
    <div class="conf-grid">
      <div class="card"><h3>Order details</h3>
        ${o.items.map(i => { const p = byId(i.id); return `<div class="li" style="grid-template-columns:64px 1fr auto"><span class="th" style="width:64px;height:64px">${p ? thumb(p) : ''}</span><div><span class="nm">${esc(i.name)}</span><div class="vr">${i.sku} · Qty ${i.qty} · ${money(i.unit)} each</div></div><div class="amt">${money(i.total)}</div></div>`; }).join('')}
        <div style="margin-top:10px"><div class="sm-row"><span>Subtotal</span><span>${money(o.sub)}</span></div><div class="sm-row sv"><span>You saved</span><span>−${money(o.saved)}</span></div><div class="sm-row"><span>Shipping · ${esc(o.ship.name)}</span><span>${o.ship.quoted ? 'Quoted' : o.ship.cost ? money(o.ship.cost) : 'Free'}</span></div><div class="sm-row"><span>Tax</span><span>${o.tax ? money(o.tax) : esc(o.taxNote)}</span></div><div class="sm-row total"><span>Total</span><span>${money(o.total)}</span></div></div>
      </div>
      <div style="display:grid;gap:16px;align-content:start">
        <div class="card"><h3>What happens next</h3><ol class="timeline">
          <li class="on"><i>${I.check}</i><div><b>Order received</b><span>${new Date(o.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</span></div></li>
          <li><i>2</i><div><b>Confirmation &amp; payment</b><span>${next}</span></div></li>
          <li><i>3</i><div><b>Dispatch</b><span>${esc(o.ship.name)} · ${esc(o.ship.eta)}. Tracking sent by email.</span></div></li>
        </ol></div>
        <div class="card"><h3>Shipping to</h3><p>${o.addr.map(esc).join('<br>')}</p><p class="muted" style="margin-top:10px;font-size:13.5px">${esc(o.phone)}</p></div>
        <div class="card"><h3>Payment</h3><p>${esc(o.payName)}${o.po ? ` · PO ${esc(o.po)}` : ''}</p><p class="muted" style="margin-top:6px;font-size:13.5px">No payment has been taken yet.</p></div>
      </div>
    </div>
    <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap" class="noprint"><a class="btn btn-primary" href="shop.html">Continue shopping</a><button class="btn btn-outline" onclick="print()">${I.print} Print receipt</button><a class="btn btn-outline" href="orders.html">View all orders</a></div>
  </div>`;
};

/* ---------- orders / tracking ---------- */
pages.orders = () => {
  const list = S.get('orders'); const root = $('#ordersRoot');
  root.innerHTML = list.length ? `<div class="olist">${list.map(o => `<div class="orow"><div><small>Order</small><b>${o.id}</b></div><div><small>Placed</small><b>${new Date(o.date).toLocaleDateString('en-US', { dateStyle: 'medium' })}</b></div><div><small>Total</small><b>${money(o.total)}</b></div><div><small>Status</small><span class="status">Received · awaiting confirmation</span></div><a class="btn btn-outline btn-sm" href="order.html?id=${o.id}">View</a></div>`).join('')}</div>`
    : `<div class="empty" style="padding:40px 20px">${I.box}<h4>No orders in this browser yet</h4><p>Orders you place on this device appear here. For orders placed by phone or email, use the form.</p></div>`;
  const f = $('#trackForm');
  f.addEventListener('submit', e => {
    e.preventDefault(); if (!validate(f)) return; const d = Object.fromEntries(new FormData(f));
    const o = list.find(x => x.id.toLowerCase() === d.oid.trim().toLowerCase());
    if (o) { location.href = `order.html?id=${o.id}`; return; }
    submit('tracking', `Order status request — ${d.oid}`, d, `Please send me an update on order ${d.oid}.\n\nEmail: ${d.email}`).then(v => { $('#trackMsg').innerHTML = `<div class="note" style="margin-top:14px">${I.info}<span>${v === 'email' ? 'Your email app opened with a status request — press Send and we’ll reply within 1 business day.' : 'Thanks — we’ll email you an update within 1 business day.'}</span></div>`; });
  });
};

/* ---------- quote list ---------- */
pages.quote = () => {
  const root = $('#qLines');
  const render = () => {
    const q = quote.items();
    root.innerHTML = q.length ? `<div class="qt-lines">${q.map(l => { const p = l.id && byId(l.id); return `<div class="ql" data-k="${l.key}"><span class="th">${p ? thumb(p) : art('seat-ring')}</span>
      <div>${p ? `<a class="nm" href="${url(p)}">${esc(fullName(p))}</a><div class="sku">${p.sku}${l.variant ? ' · ' + esc(l.variant) : ''}</div>` : `<span class="nm">${esc(l.name)}</span><div class="sku">Part request${l.part ? ' · ' + esc(l.part) : ''}</div>`}
        <input class="notes" data-notes placeholder="Part no., size, material, delivery location…" value="${esc(l.notes || '')}" aria-label="Notes"></div>
      <div class="side">${qtyHTML(l.qty, l.key)}<button class="rm" data-rmq="${l.key}">Remove</button></div></div>`; }).join('')}</div>`
      : `<div class="note" style="margin-bottom:16px">${I.info}<span>Your quote list is empty. Add equipment or OEM parts from the <a class="tlink" href="shop.html?type=quote">catalog</a>, or list part numbers below.</span></div>`;
    $('#qCount').textContent = q.length ? `${q.length} line${q.length > 1 ? 's' : ''}` : '';
  };
  bindQty(root, (k, v) => quote.update(k, { qty: Math.max(1, v) }));
  root.addEventListener('input', e => { if (e.target.matches('[data-notes]')) quote.update(e.target.closest('.ql').dataset.k, { notes: e.target.value }); });
  root.addEventListener('click', e => { const b = e.target.closest('[data-rmq]'); if (b) { quote.remove(b.dataset.rmq); render(); } });
  const mr = $('#mRows');
  const addRow = () => { const d = document.createElement('div'); d.className = 'mrow'; d.innerHTML = `<input placeholder="Part number or description" data-m="part"><input placeholder="Valve / equipment model" data-m="model"><input type="number" min="1" value="1" data-m="qty" aria-label="Quantity"><button type="button" aria-label="Remove line">${I.trash}</button>`; mr.appendChild(d); };
  mr.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.parentElement.remove(); if (!mr.children.length) addRow(); } });
  $('#addRow').onclick = addRow; addRow();
  if (params.get('added')) toast('Part added to your quote list — add your contact details to send it.');
  render();
  const f = $('#qForm');
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const manual = $$('.mrow', mr).map(r => ({ part: $('[data-m=part]', r).value.trim(), model: $('[data-m=model]', r).value.trim(), qty: +$('[data-m=qty]', r).value || 1 })).filter(m => m.part || m.model);
    const q = quote.items();
    if (!q.length && !manual.length && !$('#qMsg').value.trim()) { toast('Add at least one item, part number or a message.'); return; }
    if (!validate(f)) return;
    const d = Object.fromEntries(new FormData(f));
    const lines = [...q.map(l => { const p = l.id && byId(l.id); return `${l.qty} × ${p ? `${fullName(p)} (${p.sku})` : l.name}${l.variant ? ' — ' + l.variant : ''}${l.part && !p ? ' — part ' + l.part : ''}${l.notes ? ' — ' + l.notes : ''}`; }), ...manual.map(m => `${m.qty} × ${m.part || 'Part'}${m.model ? ' — model ' + m.model : ''}`)];
    const text = ['QUOTE REQUEST', '', ...lines, '', `Name: ${d.name}`, `Company: ${d.company}`, `Email: ${d.email}`, `Phone: ${d.phone}`, `Country: ${d.country}`, d.needed ? `Needed by: ${d.needed}` : '', d.dest ? `Delivery location: ${d.dest}` : '', '', d.message ? `Message:\n${d.message}` : ''].filter(x => x !== '').join('\n');
    const btn = $('button[type=submit]', f); btn.disabled = true;
    const via = await submit('quote', `Quote request — ${d.company || d.name}`, { ...d, lines }, text);
    quote.clear(); render(); mr.innerHTML = ''; addRow(); btn.disabled = false;
    $('#qSent').classList.add('on'); $('#qSent p').textContent = via === 'email' ? `Your email app opened with the request addressed to ${C.email} — press Send and we’ll reply within 2 business days.` : 'Thanks — our team will reply with a written quote within 2 business days.';
    f.hidden = true; $('#qSent').scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
};

/* ---------- contact ---------- */
pages.contact = () => {
  const f = $('#cForm'); if (!f) return;
  const tp = params.get('topic'); if (tp) { const o = [...$('#c-topic').options].find(o => o.value.toLowerCase().includes(tp.toLowerCase())); if (o) $('#c-topic').value = o.value; }
  f.addEventListener('submit', async e => {
    e.preventDefault(); if (!validate(f)) return; const d = Object.fromEntries(new FormData(f));
    const via = await submit('contact', `${d.topic} — ${d.company || d.name}`, d, `${d.message}\n\n${d.name}${d.company ? ', ' + d.company : ''}\n${d.email}${d.phone ? '\n' + d.phone : ''}`);
    f.hidden = true; $('#cSent').classList.add('on'); $('#cSent p').textContent = via === 'email' ? `Your email app opened with the message addressed to ${C.email} — press Send and we’ll reply within 1 business day.` : 'Thanks — we’ll reply within 1 business day.';
  });
};

/* ---------- about ---------- */
pages.about = () => {
  const tg = $('#tGrid'); if (tg) tg.innerHTML = T.map(tcard).join('');
  const figs = $$('.gallery figure'); const list = figs.map(f => ({ src: $('img', f).src, cap: f.dataset.cap }));
  figs.forEach((f, i) => f.addEventListener('click', () => lightbox(list, i)));
};
pages.services = () => { $$('[data-catart]').forEach(e => e.innerHTML = art(e.dataset.catart)); };

/* =====================================================================
   BOOT
   ===================================================================== */
const hdSlot = $('#site-header'), ftSlot = $('#site-footer');
if (hdSlot) hdSlot.outerHTML = header();
if (ftSlot) ftSlot.outerHTML = footer();
document.body.insertAdjacentHTML('beforeend', drawerShell());
syncCounts();
if ($('#search')) initSearch();
$('#burger')?.addEventListener('click', () => { const m = $('#mnav'); m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); });
$('#mnav')?.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeMnav(); });
$('#drawer').addEventListener('click', e => {
  if (e.target.closest('[data-close]')) closeDrawer();
  const rm = e.target.closest('[data-rm]'); if (rm) { cart.setQty(rm.dataset.rm, 0); renderDrawer(); }
});
bindQty($('#drawer'), (id, v) => { cart.setQty(id, v); renderDrawer(); });
$('#cartBtn')?.addEventListener('click', e => { if (page !== 'cart' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); openDrawer(); } });
const hd = $('#hd'); if (hd) { const on = () => hd.classList.toggle('stuck', scrollY > 40); addEventListener('scroll', on, { passive: true }); on(); }
addEventListener('storage', e => { if (e.key?.startsWith('maj.')) syncCounts(); });
pages[page] && pages[page]();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach(el => io.observe(el));
})();
