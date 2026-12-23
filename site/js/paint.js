/* Paint-your-own cookie: strokes stay inside the shape where they start. */
{
  const C = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const BG = C(200, 200, 141);
  // regions from back to front: [path, starting colour or 0]; "ink" is drawn on top only
  const PICS = {
    dino: { n: ['Dinosaur', 'Dinozaur'], r: [[BG, 0], [C(284, 116, 25), 4], ['M62 268C120 244 280 244 338 268C318 318 262 341 200 341C138 341 82 318 62 268Z', 0],
      ['M150 98L176 92L166 114ZM166 128L190 126L176 147ZM182 160L204 152L198 174ZM224 160L240 142L250 163ZM262 170L282 156L286 178Z', 0],
      ['M98 104C98 80 122 70 142 76C164 82 170 104 168 128C168 152 174 168 188 170C214 158 252 160 276 182C292 198 298 214 314 214C322 214 326 206 330 200C334 226 322 248 298 248C294 248 290 247 286 246L286 278C286 288 256 288 256 278L254 258C238 263 214 263 200 258L200 278C200 288 168 288 168 278L166 240C146 218 138 186 134 152C132 138 130 134 122 132C106 130 98 120 98 104Z', 3],
      ['M172 238C176 214 206 206 232 214C250 220 254 240 250 252C226 262 194 258 172 238Z', 0], [C(262, 196, 9), 0], [C(284, 216, 7), 0], [C(154, 150, 7), 0], [C(222, 184, 9), 0]],
      ink: `<circle cx="128" cy="96" r="7" fill="#33104a"/><circle cx="130" cy="94" r="2.4" fill="#fff"/><path d="M106 114C112 120 122 120 128 116"/><path d="M284 82V74M312 94L318 88M318 118H327M256 94L250 88"/>` },
    cup: { n: ['Cupcake', 'Babeczka'], r: [[BG, 0], ['M136 226L264 226L246 312C244 320 156 320 154 312Z', 0], ['M136 226L160 226L172 317L156 314ZM184 226L216 226L213 318L187 318ZM240 226L264 226L245 314L228 317Z', 5],
      ['M122 208C112 178 142 166 158 170L242 170C258 166 288 178 278 208C274 232 250 236 236 226C226 240 206 240 200 228C194 240 174 240 164 226C150 236 126 232 122 208Z', 1], ['M144 168C138 142 162 134 176 138L226 138C240 134 262 142 256 168C250 184 232 184 224 176C214 186 200 186 194 176C184 186 150 188 144 168Z', 0],
      ['M166 136C164 112 188 112 200 96C214 112 236 114 234 136C228 150 210 148 202 142C194 150 172 150 166 136Z', 0], [C(204, 82, 17), 6], ['M108 128C96 118 90 110 90 102C90 92 104 90 108 100C112 90 126 92 126 102C126 110 120 118 108 128Z', 0], ['M294 132C282 122 276 114 276 106C276 96 290 94 294 104C298 94 312 96 312 106C312 114 306 122 294 132Z', 0]],
      ink: `<path d="M204 66C206 56 214 52 222 52"/><path d="M168 200l8 6M206 196l-6 8M240 202l8-6M178 158l8-5M214 160l7 4" />` },
    rocket: { n: ['Rocket', 'Rakieta'], r: [[BG, 2], [C(110, 262, 36), 0], ['M62 280C54 268 90 262 126 246C156 232 172 220 166 234C158 250 74 296 62 280Z', 0], ['M120 104L127 122L146 123L131 135L136 154L120 143L104 154L109 135L94 123L113 122Z', 4], ['M296 226L301 239L315 240L304 249L308 263L296 255L284 263L288 249L277 240L291 239Z', 0],
      ['M196 252C186 276 196 296 212 316C228 296 236 276 228 252Z', 5], ['M180 188C158 204 154 232 158 254L184 240ZM244 188C266 204 270 232 266 254L240 240Z', 0], ['M212 76C254 112 256 192 238 254L186 254C168 192 170 112 212 76Z', 0], ['M212 76C228 90 238 108 243 128L181 128C186 108 196 90 212 76Z', 0], [C(212, 162, 19), 0]],
      ink: `<path d="M187 232H237"/><path d="M204 156C206 152 210 150 214 150"/>` }
  };
  const PAINT = ['#ff5c97', '#ff8427', '#38a8ea', '#5cbc3c', '#ffc414', '#8b52cf', '#ef3b45', '#8a5a34'];
  const COL = { 1: PAINT[0], 2: PAINT[2], 3: PAINT[3], 4: PAINT[4], 5: PAINT[1], 6: PAINT[6] };
  const $ = i => document.getElementById(i), can = $('p-can'), g = can.getContext('2d');
  let pic = 'dino', col = PAINT[2], paths = [], cur = null;
  g.scale(2, 2); g.lineCap = g.lineJoin = 'round';
  const inside = i => { g.save(); g.clip(paths[i]); for (let j = i + 1; j < paths.length; j++) { const p = new Path2D(); p.rect(0, 0, 400, 400); p.addPath(paths[j]); g.clip(p, 'evenodd'); } };
  const load = (k, blank) => {
    pic = k; const P = PICS[k]; paths = P.r.map(r => new Path2D(r[0])); g.clearRect(0, 0, 400, 400);
    if (!blank) P.r.forEach(([, c], i) => { if (!c) return; inside(i); g.fillStyle = COL[c]; g.fillRect(0, 0, 400, 400); g.restore(); });
    const d = P.r.slice(1).map(r => r[0]).join('');
    $('p-lines').innerHTML = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#fff" stroke-width="4" transform="translate(1.4 2)" opacity=".9"/><path d="${d}" stroke="#7d6a80" stroke-width="3.6"/><g stroke="#7d6a80" stroke-width="3.6">${P.ink}</g></g>`;
    document.querySelectorAll('#pics button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k));
  };
  const pt = e => { const r = can.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 400, (e.clientY - r.top) / r.height * 400]; };
  const dab = (a, b) => { inside(cur.i); g.strokeStyle = col; g.lineWidth = 34; g.beginPath(); g.moveTo(...a); g.lineTo(b[0] + .01, b[1]); g.stroke(); g.restore(); };
  can.addEventListener('pointerdown', e => {
    const p = pt(e); let i = paths.length - 1;
    while (i >= 0 && !g.isPointInPath(paths[i], p[0] * 2, p[1] * 2)) i--;
    if (i < 0) return; cur = { i, p }; try { can.setPointerCapture(e.pointerId); } catch {} dab(p, p);
  });
  can.addEventListener('pointermove', e => { if (!cur) return; for (const q of e.getCoalescedEvents?.() || [e]) { const p = pt(q); dab(cur.p, p); cur.p = p; } });
  for (const x of ['pointerup', 'pointercancel']) can.addEventListener(x, () => cur = null);

  $('p-base').innerHTML = Cookie.svg({ shape: 'round', colour: '#fffaf4' });
  $('pots').innerHTML = PAINT.map(c => `<button type="button" style="--k:${c}" data-v="${c}" aria-label="${c}" aria-pressed="${c === col}"></button>`).join('');
  $('pots').onclick = e => { const b = e.target.closest('button'); if (!b) return; col = b.dataset.v; [...$('pots').children].forEach(x => x.setAttribute('aria-pressed', x === b)); };
  const tabs = () => { $('pics').innerHTML = Object.entries(PICS).map(([k, p]) => `<button type="button" data-v="${k}" aria-pressed="${k === pic}">${T(p.n)}</button>`).join(''); };
  $('pics').onclick = e => { const b = e.target.closest('button'); if (b) load(b.dataset.v); };
  $('p-clear').onclick = () => load(pic, true);
  onLang.push(tabs); tabs(); load('dino');
}
