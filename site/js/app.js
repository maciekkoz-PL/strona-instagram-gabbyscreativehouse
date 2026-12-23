/* Language, views, occasions, designer, shop and box. */
const $ = i => document.getElementById(i);
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('gch-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('gch-' + k, JSON.stringify(v)); } catch {} } };
let lang = store.get('lang', 'en') === 'pl' ? 'pl' : 'en';
const T = a => a[lang === 'pl' ? 1 : 0], onLang = [], esc = Cookie.esc;
const money = p => '£' + (p % 100 ? (p / 100).toFixed(2) : p / 100);
const qs = (s, r = document) => [...r.querySelectorAll(s)];
const press = (el, on) => el.setAttribute('aria-pressed', on);
document.body.insertAdjacentHTML('afterbegin', Cookie.filters);
document.documentElement.style.setProperty('--scallop', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' preserveAspectRatio='none'><path d='${Cookie.scallop(24, 184)}'/></svg>`)}")`);

function burst(x, y, cols = ['#ff5c97', '#ffcf33', '#22c5b8', '#8b52cf', '#ffffff', '#ff8427'], n = 18, crumbs) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const host = document.querySelector('dialog[open]') || document.body;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = Math.random() * 6.283, d = 40 + Math.random() * 110, w = crumbs ? 5 + Math.random() * 7 : 5;
    s.className = 'bit'; s.style.cssText = `width:${w}px;height:${crumbs ? w : 15}px;border-radius:${crumbs ? '40% 60% 50% 45%' : '4px'};background:${cols[i % cols.length]}`;
    host.append(s); const dx = Math.cos(a) * d, dy = Math.sin(a) * d * .7 - 50;
    s.animate([{ transform: `translate(${x}px,${y}px) rotate(0)` }, { transform: `translate(${x + dx}px,${y + dy}px) rotate(${a * 90}deg)`, offset: .4, easing: 'ease-in' }, { transform: `translate(${x + dx * 1.3}px,${y + dy + 220}px) rotate(${a * 220}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 400, easing: 'ease-out' }).onfinish = () => s.remove();
  }
}
let st; const say = t => { $('say').textContent = t; $('say').classList.add('on'); clearTimeout(st); st = setTimeout(() => $('say').classList.remove('on'), 2400); };

/* ---- occasions ---- */
let occ = 'birthday', occSwap = false;
const drawOcc = () => {
  $('words').innerHTML = OCCASIONS.map(o => `<button type="button" data-v="${o.id}" aria-pressed="${o.id === occ}">${T(o.n)}</button>`).join('');
  const o = OCCASIONS.find(o => o.id === occ), im = $('occimg');
  if (occSwap) { im.src = `img/${o.img}.jpg`; im.parentNode.classList.remove('swap'); void im.offsetWidth; im.parentNode.classList.add('swap'); }
  im.alt = T(o.n); $('occtext').textContent = T(o.t); $('occgo').textContent = T(['Show me these', 'Pokaż mi te']);
};
$('words').onclick = e => { const b = e.target.closest('button'); if (!b) return; occ = b.dataset.v; occSwap = true; drawOcc(); $('words').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); if (innerWidth <= 760) $('occasions').scrollIntoView(); };
$('occgo').onclick = () => { kind = ''; pick = occ; drawShop(); location.hash = 'shop'; };

/* ---- cookie designer ---- */
const START = { shape: 'round', colour: 'pink', t1: 'Lily', t2: 'is 6', font: 'script', gold: '1', toppers: [{ k: 'daisy', x: 92, y: 118, r: -12, s: 1.15 }, { k: 'daisy', x: 134, y: 84, r: 8, s: .8 }, { k: 'fly', x: 306, y: 272, r: 14, s: 1.2 }, { k: 'heart', x: 98, y: 284, r: -14, s: 1 }] };
let des = structuredClone(START), tool = 'dino';
const SPOTS = { round: [[88, 120], [306, 112], [96, 288], [304, 282]], heart: [[108, 104], [292, 104], [200, 288]], star: [[200, 98], [100, 180], [300, 180]], egg: [[200, 92], [130, 296], [270, 296]], plaque: [[80, 124], [320, 124], [80, 276], [320, 276]], arch: [[200, 92], [120, 306], [280, 306]] };
let starter = true; // the example decorations move with the shape until someone adds their own
const drawPlate = () => { $('plate').innerHTML = Cookie.svg(des, `role="img" aria-label="${esc(des.t1 + ' ' + des.t2)}"`); };
const drawDes = () => {
  drawPlate();
  $('shapes').innerHTML = Object.entries(Cookie.shapes).map(([k, s]) => `<button type="button" data-v="${k}" aria-label="${s[lang]}" title="${s[lang]}" aria-pressed="${k === des.shape}"><svg viewBox="20 20 360 360"><path d="${s.d}" fill="#e9b468" stroke="#b06a26" stroke-width="16" stroke-linejoin="round"/></svg></button>`).join('');
  $('cols').innerHTML = Object.entries(Cookie.colours).map(([k, c]) => `<button type="button" data-v="${k}" style="--k:${c}" aria-label="${k}" aria-pressed="${k === des.colour}"></button>`).join('');
  $('tops').innerHTML = Object.entries(Cookie.toppers).map(([k, s]) => `<button type="button" data-v="${k}" aria-label="${T(Cookie.names[k])}" title="${T(Cookie.names[k])}" aria-pressed="${k === tool}"><svg viewBox="-46 -46 92 92">${s}</svg></button>`).join('');
  qs('#fonts button').forEach(b => press(b, b.dataset.v === des.font)); qs('#golds button').forEach(b => press(b, b.dataset.v === des.gold));
  if ($('d-name').value !== des.t1) $('d-name').value = des.t1; if ($('d-line').value !== des.t2) $('d-line').value = des.t2;
  $('tip').textContent = T([`Tap the cookie to add: ${T(Cookie.names[tool]).toLowerCase()}`, `Dotknij ciastka, żeby dodać: ${T(Cookie.names[tool]).toLowerCase()}`]);
  $('d-add').textContent = T(['Put 6 in the box', 'Włóż 6 do pudełka']);
};
const opt = (id, f) => $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v; f(v); drawDes(); $(id).querySelector(`[data-v="${v}"]`)?.focus({ preventScroll: true }); };
opt('shapes', v => { des.shape = v; if (starter) des.toppers = SPOTS[v].map(([x, y], i) => ({ k: ['daisy', 'fly', 'heart', 'star'][i], x, y, r: i * 9 - 12, s: 1 })); }); opt('cols', v => des.colour = v); opt('fonts', v => des.font = v); opt('golds', v => des.gold = v); opt('tops', v => tool = v);
$('d-name').oninput = e => { des.t1 = e.target.value; drawPlate(); }; $('d-line').oninput = e => { des.t2 = e.target.value; drawPlate(); };
$('plate').onclick = e => {
  const r = $('plate').firstElementChild.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 400, y = (e.clientY - r.top) / r.height * 400;
  if (Math.hypot(x - 200, y - 200) > 178) return;
  if (des.toppers.length >= 14) return say(T(['That cookie is full!', 'To ciastko jest już pełne!']));
  starter = false; des.toppers.push({ k: tool, x: Math.round(x), y: Math.round(y), r: Math.round(Math.random() * 40 - 20), s: +(1 + Math.random() * .3).toFixed(2) }); drawPlate(); burst(e.clientX, e.clientY, undefined, 10);
};
$('d-undo').onclick = () => { starter = false; des.toppers.pop(); drawPlate(); };
const any = a => a[Math.random() * a.length | 0];
$('d-rand').onclick = () => { starter = false;
  const tk = Object.keys(Cookie.toppers), a = any(tk), b = any(tk);
  des.shape = any(Object.keys(Cookie.shapes)); des.colour = any(Object.keys(Cookie.colours)); des.font = any(['script', 'stamp']); des.gold = any(['', '1']);
  des.toppers = SPOTS[des.shape].map(([x, y], i) => ({ k: i % 2 ? b : a, x, y, r: Math.round(Math.random() * 36 - 18), s: 1.2 })); drawDes();
};
$('d-add').onclick = e => { const b = e.target.getBoundingClientRect(); put({ id: 'custom', q: 6, cfg: structuredClone(des) }); burst(b.left + b.width / 2, b.top); };

/* ---- shop ---- */
let kind = '', pick = '', open = null, iq = 1;
const unit = p => p.k === 'gift' || p.min === 1 ? T(['each', 'za sztukę']) : T([`each, from ${p.min}`, `za sztukę, od ${p.min}`]);
const card = p => `<article class="card"><button type="button" class="ph" data-open="${p.id}" aria-label="${T(p.n)}"><img src="img/${p.id}.jpg" alt="" loading="lazy" width="780" height="780"></button><h3>${T(p.n)}</h3><p>${T(p.d)}</p><div class="ft"><span class="pr">${money(p.p)}<small>${unit(p)}</small></span><button type="button" class="add" data-open="${p.id}">${T(['Choose', 'Wybierz'])}</button></div></article>`;
const drawShop = () => {
  $('kinds').innerHTML = [['', ['Everything', 'Wszystko']], ...Object.entries(KINDS)].map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === kind}">${T(n)}</button>`).join('');
  $('occsel').innerHTML = `<option value="">${T(['Any occasion', 'Każda okazja'])}</option>` + OCCASIONS.map(o => `<option value="${o.id}"${o.id === pick ? ' selected' : ''}>${T(o.n)}</option>`).join('');
  const l = PRODUCTS.filter(p => (!kind || p.k === kind) && (!pick || p.o.includes(pick)));
  $('grid').innerHTML = l.map(card).join('') || `<p class="none">${T(['Nothing here yet. Try another occasion, or design your own cookie.', 'Tu jeszcze nic nie ma. Wybierz inną okazję albo zaprojektuj własne ciastko.'])}</p>`;
};
const drawRail = () => { $('rail').innerHTML = ['dino', 'cows', 'woodland', 'teacup', 'bunny', 'dinopops', 'space', 'ginger', 'safari', 'valentine'].map(i => card(PRODUCTS.find(p => p.id === i))).join(''); };
$('kinds').onclick = e => { const b = e.target.closest('button'); if (b) { kind = b.dataset.v; drawShop(); $('kinds').querySelector('[aria-pressed=true]').focus(); } };
$('occsel').onchange = e => { pick = e.target.value; drawShop(); };
$('p-shop').onclick = () => { kind = 'paint'; pick = ''; drawShop(); location.hash = 'shop'; };
const slide = d => $('rail').scrollBy({ left: d * Math.min(640, $('rail').clientWidth * .8), behavior: 'smooth' });
$('prev').onclick = () => slide(-1); $('next').onclick = () => slide(1);
$('rail').onkeydown = e => { if (e.target === $('rail') && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); slide(e.key === 'ArrowLeft' ? -1 : 1); } };

const drawItem = () => {
  const p = open; if (!p) return;
  $('i-pic').innerHTML = `<img class="round" src="img/${p.id}.jpg" alt="">`; $('i-name').textContent = T(p.n); $('i-desc').textContent = T(p.d);
  $('i-price').textContent = `${money(p.p)} ${unit(p)}`; $('i-text').placeholder = T(['A name, an age, a thank-you', 'Imię, wiek, podziękowanie']);
  $('i-min').textContent = p.min > 1 ? T([`The smallest order is ${p.min}.`, `Najmniejsze zamówienie to ${p.min} szt.`]) : '';
  $('i-qty').innerHTML = stepper(iq); $('i-add').textContent = T([`Add, ${money(p.p * iq)}`, `Dodaj, ${money(p.p * iq)}`]);
};
const stepper = q => `<button type="button" data-d="-1" aria-label="${T(['Fewer', 'Mniej'])}">−</button><output>${q}</output><button type="button" data-d="1" aria-label="${T(['More', 'Więcej'])}">+</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]'); if (!b) return;
  open = PRODUCTS.find(p => p.id === b.dataset.open); iq = open.min; $('i-text').value = ''; drawItem(); $('item').showModal();
});
$('i-qty').onclick = e => { const d = +e.target.dataset?.d; if (!d) return; iq = Math.max(open.min, Math.min(300, iq + d)); drawItem(); $('i-qty').querySelector(`[data-d="${d}"]`).focus(); };
$('i-add').onclick = () => { put({ id: open.id, q: iq, text: $('i-text').value.trim() }); $('item').close(); burst(innerWidth / 2, innerHeight / 2, undefined, 30); };
qs('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } }));

/* ---- box ---- */
let cart = store.get('box', []).filter(l => l && l.q > 0 && (l.id === 'custom' ? l.cfg : PRODUCTS.some(p => p.id === l.id)));
const info = l => l.id === 'custom' ? { n: ['Your own design', 'Twój projekt'], p: CUSTOM_PRICE, min: 1 } : PRODUCTS.find(p => p.id === l.id);
const put = l => { const s = cart.find(c => c.id === l.id && l.id !== 'custom' && (c.text || '') === (l.text || '')); s ? s.q += l.q : cart.push(l); drawBox(); say(T([`${l.q} in the box!`, `${l.q} w pudełku!`])); };
const words = l => l.id === 'custom' ? [l.cfg.t1, l.cfg.t2].filter(Boolean).join(' ') : l.text;
const quote = t => lang === 'pl' ? `„${t}”` : `“${t}”`;
const total = () => cart.reduce((s, l) => s + info(l).p * l.q, 0);
const HOW = [['Collect in Colchester', 'Odbiór w Colchester'], ['Delivery around Colchester', 'Dostawa w okolicy Colchester'], ['Further away, such as London (big orders)', 'Dalej, na przykład Londyn (duże zamówienia)']];
const drawBox = () => {
  store.set('box', cart); $('count').textContent = cart.reduce((s, l) => s + l.q, 0);
  $('tray').innerHTML = cart.map(l => `<div>${l.id === 'custom' ? Cookie.svg(l.cfg) : `<img class="round" src="img/${l.id}.jpg" alt="">`}<b>${+l.q}</b></div>`).join('') || `<p>${T(['Empty for now. Cookies go here.', 'Na razie pusto. Tu wejdą ciasteczka.'])}</p>`;
  $('b-lines').innerHTML = cart.map((l, i) => `<div class="line"><span><b>${T(info(l).n)}</b>${words(l) ? `<small>${esc(quote(words(l)))}</small>` : ''}<small>${money(info(l).p * l.q)}</small></span><div class="qty" data-i="${i}">${stepper(+l.q)}</div></div>`).join('');
  $('b-total').textContent = money(total()); $('order').hidden = !cart.length;
  const h = $('o-how').selectedIndex; $('o-how').innerHTML = HOW.map(x => `<option>${T(x)}</option>`).join(''); $('o-how').selectedIndex = Math.max(0, h);
};
$('b-lines').onclick = e => { const d = +e.target.dataset?.d, q = e.target.closest('.qty'); if (!d || !q) return; const i = +q.dataset.i, l = cart[i]; l.q += d; if (l.q < info(l).min) cart.splice(i, 1); drawBox(); };
$('openbox').onclick = () => $('box').showModal();

const day = v => v ? new Date(v + 'T12:00').toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const show = t => { $('m-text').value = t; $('m-copy').textContent = T(['Copy message', 'Kopiuj wiadomość']); if ($('box').open) $('box').close(); $('msg').showModal(); };
const shapeTxt = c => `${Cookie.shapes[c.shape][lang].toLowerCase()}, ${T([c.colour, { pink: 'różowy', yellow: 'żółty', aqua: 'turkusowy', violet: 'fioletowy', leaf: 'zielony', orange: 'pomarańczowy', sky: 'niebieski', white: 'biały', red: 'czerwony' }[c.colour]])}${c.gold ? T([', gold lettering', ', złoty napis']) : ''}${c.toppers.length ? ', ' + [...new Set(c.toppers.map(t => T(Cookie.names[t.k]).toLowerCase()))].join(' + ') : ''}`;
$('order').onsubmit = e => {
  e.preventDefault(); const note = $('o-note').value.trim();
  show([T(['Hi Gabby! I’d like to order:', 'Cześć Gabi! Chcę zamówić:']), ...cart.map(l => `• ${l.q} × ${T(info(l).n)}${l.id === 'custom' ? ` (${shapeTxt(l.cfg)})` : ''}${words(l) ? `: ${quote(words(l))}` : ''}`), '', `${T(['For', 'Na'])}: ${day($('o-date').value)}`, T(HOW[$('o-how').selectedIndex]), ...(note ? [note] : []), '', $('o-name').value.trim()].join('\n'));
};
$('askform').onsubmit = e => {
  e.preventDefault(); const d = day($('a-date').value);
  show([T(['Hi Gabby! I have an idea for some cookies:', 'Cześć Gabi! Mam pomysł na ciasteczka:']), $('a-idea').value.trim(), ...(d ? ['', `${T(['For', 'Na'])}: ${d}`] : []), '', $('a-name').value.trim()].join('\n'));
};
$('m-copy').onclick = async () => { try { await navigator.clipboard.writeText($('m-text').value); } catch { $('m-text').select(); document.execCommand('copy'); } $('m-copy').textContent = T(['Copied', 'Skopiowano']); };

/* ---- steps ---- */
{
  const c = { shape: 'round', colour: 'aqua', t1: 'Leo', t2: 'is 4', font: 'script', gold: '1', toppers: [{ k: 'dino', x: 300, y: 288, s: 1.5, r: 6 }, { k: 'star', x: 96, y: 112, s: 1, r: -14 }] };
  $('st1').innerHTML = Cookie.svg({ shape: 'round', plain: 1 }); $('st2').innerHTML = Cookie.svg(c);
  $('st3').innerHTML = Cookie.svg(c).replace('</svg>', `<path d="M52 384C40 260 60 150 150 70L122 6C160 20 240 20 278 6L250 70C340 150 360 260 348 384Z" fill="#fff" opacity=".34"/><path d="M52 384C40 260 60 150 150 70L122 6C160 20 240 20 278 6L250 70C340 150 360 260 348 384Z" fill="none" stroke="#fff" stroke-width="5"/><path d="M84 330C78 250 96 180 140 130M306 350C314 300 312 260 300 220" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"/><g filter="url(#fondant-s)" fill="#ff5c97"><path d="M200 74C170 34 118 40 126 74C130 100 172 98 200 74C230 34 282 40 274 74C270 100 228 98 200 74Z"/><path d="M192 78L166 142L186 134L200 90L214 134L234 142L208 78Z"/><circle cx="200" cy="75" r="15"/></g></svg>`);
}

/* ---- language and views ---- */
const words0 = new Map(qs('[data-pl]').map(e => [e, e.textContent]));
const setLang = l => {
  lang = l; store.set('lang', l); document.documentElement.lang = l;
  words0.forEach((en, e) => e.textContent = l === 'pl' ? e.dataset.pl : en);
  qs('.lang button').forEach(b => press(b, b.dataset.lang === l));
  drawOcc(); drawDes(); drawShop(); drawRail(); drawItem(); drawBox(); onLang.forEach(f => f());
};
qs('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.lang));
const route = first => {
  const h = location.hash.slice(1), shop = h === 'shop', was = !$('v-shop').hidden;
  $('v-shop').hidden = !shop; $('v-home').hidden = shop;
  if (shop) return scrollTo({ top: 0, behavior: 'instant' });
  if (was) window.heroBack?.();
  if (was || first !== true) { const t = h && $(h); if (t && h !== 'home') t.scrollIntoView(was ? { behavior: 'instant' } : undefined); else scrollTo({ top: 0, behavior: was ? 'instant' : 'smooth' }); }
};
addEventListener('hashchange', route);

/* keep what people typed when a new version of the page loads */
const FIELDS = ['a-name', 'a-date', 'a-idea', 'o-name', 'o-date', 'o-note'];
const boot = d => { if (d?.des) { des = d.des; starter = false; } for (const i of FIELDS) if (d?.f?.[i]) $(i).value = d.f[i]; setLang(lang); route(true); };
window.claude?.hot?.snapshot?.(() => ({ des, f: Object.fromEntries(FIELDS.map(i => [i, $(i).value])) }));
boot(window.claude?.hot?.data); window.claude?.hot?.ready?.(d => { if (d?.des) boot(d); });
document.fonts?.ready.then(() => { drawPlate(); drawBox(); });
Promise.all(["100px 'Titan One'", '100px Pacifico'].map(f => document.fonts.load(f, 'Lż'))).then(() => { drawPlate(); drawBox(); }).catch(() => {});
