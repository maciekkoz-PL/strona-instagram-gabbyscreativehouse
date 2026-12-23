/* Draws fondant cookies as SVG. Used by the designer, the box, the steps and the heading letters. */
const Cookie = (() => {
  const P = Math.PI * 2;
  const scallop = (n, R, cx = 200, cy = 200, k = 1.04) => {
    const pt = i => { const a = i / n * P - P / 4; return [(cx + R * Math.cos(a)).toFixed(1), (cy + R * Math.sin(a)).toFixed(1)]; };
    const r = (R * Math.sin(P / 2 / n) * k).toFixed(1);
    let d = 'M' + pt(0);
    for (let i = 1; i <= n; i++) d += `A${r} ${r} 0 0 1 ${pt(i)}`;
    return d + 'Z';
  };
  const star = (n, R, r) => {
    let d = '';
    for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * P - P / 4, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (200 + q * Math.cos(a)).toFixed(1) + ' ' + (208 + q * Math.sin(a)).toFixed(1); }
    return d + 'Z';
  };
  // w: usable text width, y: text centre, s: extra roundness
  const shapes = {
    round:  { d: scallop(22, 148), w: 232, y: 200, s: 6, en: 'Round', pl: 'Okrągłe' },
    heart:  { d: 'M200 350C120 296 48 236 48 150C48 92 92 58 136 58C166 58 188 74 200 98C212 74 234 58 264 58C308 58 352 92 352 150C352 236 280 296 200 350Z', w: 222, y: 176, s: 8, en: 'Heart', pl: 'Serce' },
    star:   { d: star(5, 150, 84), w: 172, y: 212, s: 34, en: 'Star', pl: 'Gwiazda' },
    egg:    { d: 'M200 40C276 40 330 150 330 226C330 306 274 358 200 358C126 358 70 306 70 226C70 150 124 40 200 40Z', w: 208, y: 216, s: 6, en: 'Egg', pl: 'Jajko' },
    plaque: { d: 'M200 84C216 104 234 108 256 108L318 108C318 132 330 144 352 146C344 164 338 180 354 200C338 220 344 236 352 254C330 256 318 268 318 292L256 292C234 292 216 296 200 316C184 296 166 292 144 292L82 292C82 268 70 256 48 254C56 236 62 220 46 200C62 180 56 164 48 146C70 144 82 132 82 108L144 108C166 108 184 104 200 84Z', w: 236, y: 200, s: 8, en: 'Plaque', pl: 'Tabliczka' },
    arch:   { d: 'M84 346L84 172C84 98 134 46 200 46C266 46 316 98 316 172L316 346Z', w: 190, y: 206, s: 14, en: 'Arch', pl: 'Łuk' }
  };
  const colours = { pink: '#ff86b0', yellow: '#ffd02e', aqua: '#3fcfc2', violet: '#a678dc', leaf: '#79cc55', orange: '#ff9737', sky: '#55b3ef', white: '#fff4ea', red: '#f0504f' };
  const petals = (n, R, r, c) => Array.from({ length: n }, (_, i) => `<circle cx="${(R * Math.cos(i / n * P)).toFixed(1)}" cy="${(R * Math.sin(i / n * P)).toFixed(1)}" r="${r}" fill="${c}"/>`).join('');
  const f = 'filter="url(#fondant-s)"';
  const toppers = {
    daisy:   `<g ${f}>${petals(7, 21, 13, '#fff')}</g><circle r="13" fill="#ffc21f" ${f}/>`,
    bloom:   `<g ${f}>${petals(5, 20, 17, '#ff6b8f')}</g><circle r="9" fill="#fff3c4" ${f}/>`,
    star:    `<path ${f} d="M0-37L11-13L37-11L17 7L23 33L0 19L-23 33L-17 7L-37-11L-11-13Z" fill="#ffc21f" stroke="#ffc21f" stroke-width="7" stroke-linejoin="round"/>`,
    heart:   `<path ${f} d="M0 32C-20 18-36 4-36-13C-36-27-25-33-16-33C-8-33-3-29 0-23C3-29 8-33 16-33C25-33 36-27 36-13C36 4 20 18 0 32Z" fill="#ef3f5f"/>`,
    rainbow: `<g fill="none" stroke-width="11"><path ${f} d="M-38 22A38 38 0 0 1 38 22" stroke="#ef4f5f"/><path ${f} d="M-27 22A27 27 0 0 1 27 22" stroke="#ffc21f"/><path ${f} d="M-16 22A16 16 0 0 1 16 22" stroke="#3fb6ea"/></g><g ${f} fill="#fff"><circle cx="-34" cy="24" r="11"/><circle cx="-21" cy="27" r="11"/><circle cx="34" cy="24" r="11"/><circle cx="21" cy="27" r="11"/></g>`,
    dino:    `<g ${f} fill="#4cae3a"><path d="M-36-22C-38-38-10-42-4-26C0-14-4-2 4 0C22-2 34 8 40 26C30 22 24 24 22 26L22 38L8 38L6 28L-4 28L-6 38L-20 38L-20 16C-24 4-18-8-22-12C-30-12-36-14-36-22Z"/></g><g fill="#2f7f27"><circle cx="0" cy="12" r="5"/><circle cx="14" cy="12" r="4"/><circle cx="-8" cy="20" r="4"/></g><circle cx="-20" cy="-27" r="5.5" fill="#fff"/><circle cx="-21" cy="-27" r="2.8" fill="#26103a"/>`,
    fly:     `<g ${f}><ellipse cx="-20" cy="-13" rx="20" ry="17" fill="#8d62d9" transform="rotate(24 -20 -13)"/><ellipse cx="20" cy="-13" rx="20" ry="17" fill="#8d62d9" transform="rotate(-24 20 -13)"/><circle cx="-15" cy="17" r="13" fill="#ff7fb0"/><circle cx="15" cy="17" r="13" fill="#ff7fb0"/></g><rect ${f} x="-5" y="-24" width="10" height="50" rx="5" fill="#ffc21f"/>`,
    rocket:  `<g ${f}><path d="M-11 26L0 44L11 26Z" fill="#ff8a24"/><path d="M-14 2L-28 26L-12 22ZM14 2L28 26L12 22Z" fill="#ef4f5f"/><path d="M0-42C16-28 17-4 13 26L-13 26C-17-4-16-28 0-42Z" fill="#fff"/></g><circle cy="-8" r="8" fill="#3fb6ea" ${f}/>`
  };
  const names = { daisy: ['Daisy', 'Stokrotka'], bloom: ['Flower', 'Kwiatek'], star: ['Star', 'Gwiazdka'], heart: ['Heart', 'Serduszko'], rainbow: ['Rainbow', 'Tęcza'], dino: ['Dinosaur', 'Dinozaur'], fly: ['Butterfly', 'Motyl'], rocket: ['Rocket', 'Rakieta'] };

  const filters = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <filter id="fondant" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b"/>
      <feDiffuseLighting in="b" surfaceScale="7" diffuseConstant="1.12" lighting-color="#fff" result="d"><feDistantLight azimuth="238" elevation="58"/></feDiffuseLighting>
      <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.02" k2=".04" result="l"/>
      <feSpecularLighting in="b" surfaceScale="6" specularConstant=".55" specularExponent="24" lighting-color="#fff" result="s"><feDistantLight azimuth="238" elevation="46"/></feSpecularLighting>
      <feComposite in="l" in2="s" operator="arithmetic" k2="1" k3=".75" result="o"/>
      <feComposite in="o" in2="SourceAlpha" operator="in"/>
    </filter>
    <filter id="fondant-s" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="b"/>
      <feDiffuseLighting in="b" surfaceScale="4" diffuseConstant="1.14" lighting-color="#fff" result="d"><feDistantLight azimuth="238" elevation="56"/></feDiffuseLighting>
      <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.02" k2=".04" result="l"/>
      <feSpecularLighting in="b" surfaceScale="4" specularConstant=".5" specularExponent="20" lighting-color="#fff" result="s"><feDistantLight azimuth="238" elevation="48"/></feSpecularLighting>
      <feComposite in="l" in2="s" operator="arithmetic" k2="1" k3=".7" result="o"/><feComposite in="o" in2="SourceAlpha" operator="in" result="t"/>
      <feDropShadow in="t" dx="1" dy="4" stdDeviation="2.4" flood-color="#3a1147" flood-opacity=".34"/>
    </filter>
    <filter id="biscuit" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4" result="n"/>
      <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 .5 0 0 0" result="na"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/>
      <feComposite in="b" in2="na" operator="arithmetic" k2=".8" k3=".26" result="h"/>
      <feDiffuseLighting in="h" surfaceScale="8" diffuseConstant="1.15" lighting-color="#fff6e6" result="d"><feDistantLight azimuth="238" elevation="55"/></feDiffuseLighting>
      <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1" k2=".06" result="l"/><feComposite in="l" in2="SourceAlpha" operator="in"/>
    </filter></defs></svg>`;

  const mix = (hex, to, t) => { const n = parseInt(hex.slice(1), 16), m = parseInt(to.slice(1), 16); return '#' + [16, 8, 0].map(s => Math.round((n >> s & 255) * (1 - t) + (m >> s & 255) * t).toString(16).padStart(2, '0')).join(''); };
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  let cx;
  const fit = (text, font, max, w) => {
    cx ||= document.createElement('canvas').getContext('2d');
    cx.font = `100px ${font}`;
    return Math.min(max, w / Math.max(1, cx.measureText(text).width) * 100);
  };
  const press = (text, y, size, font, col, gold) => {
    if (!text) return '';
    const a = `x="200" text-anchor="middle" font-size="${size.toFixed(1)}" font-family="${font.replace(/"/g, '')}"`, t = esc(text);
    const [dk, lt, mid] = gold ? [mix(col, '#3a1147', .5), '#fff3b8', '#d99a1c'] : [mix(col, '#3a1147', .52), mix(col, '#ffffff', .62), mix(col, '#3a1147', .26)];
    return `<text ${a} y="${(y + 2.2).toFixed(1)}" dx="1.4" fill="${lt}">${t}</text><text ${a} y="${(y - 1.8).toFixed(1)}" dx="-1.2" fill="${dk}">${t}</text><text ${a} y="${y.toFixed(1)}" fill="${mid}">${t}</text>`;
  };
  const FONT = { stamp: "'Titan One', sans-serif", script: "Pacifico, cursive" };

  /* c: {shape, colour, t1, t2, font, gold, toppers:[{k,x,y,r}], plain} */
  const svg = (c, attr = '') => {
    const s = shapes[c.shape] || shapes.round, col = colours[c.colour] || c.colour || colours.pink, F = FONT[c.font] || FONT.stamp;
    const two = c.t1 && c.t2, a = fit(c.t1 || '', F, two ? 92 : 104, s.w), b = fit(c.t2 || '', F, two ? 58 : 96, s.w * .86);
    const lift = c.font === 'script' ? .24 : .34;
    const txt = two ? press(c.t1, s.y - 6 - (b * .16) + a * .04, a, F, col, c.gold) + press(c.t2, s.y + b * .86 + 6, b, F, col, c.gold)
      : c.t1 ? press(c.t1, s.y + a * lift, a, F, col, c.gold) : press(c.t2, s.y + b * lift, b, F, col, c.gold);
    const dots = c.shape === 'round' && !c.plain ? Array.from({ length: 22 }, (_, i) => { const q = (i + .5) / 22 * P - P / 4, x = 200 + 146 * Math.cos(q), y = 200 + 146 * Math.sin(q); return `<circle cx="${x.toFixed(1)}" cy="${(y + 1.3).toFixed(1)}" r="4.6" fill="${mix(col, '#ffffff', .5)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.4" fill="${mix(col, '#3a1147', .34)}"/>`; }).join('') : '';
    return `<svg viewBox="0 0 400 400" ${attr}><path d="${s.d}" transform="translate(5 17)" fill="#3a1147" opacity=".2" stroke="#3a1147" stroke-width="${s.s + 18}" stroke-linejoin="round"/>
      <g filter="url(#biscuit)"><path d="${s.d}" transform="translate(0 9)" fill="#b9732c" stroke="#b9732c" stroke-width="${s.s + 18}" stroke-linejoin="round"/><path d="${s.d}" fill="#e9b468" stroke="#e9b468" stroke-width="${s.s + 18}" stroke-linejoin="round"/></g>
      ${c.plain ? '' : `<path d="${s.d}" fill="${col}" stroke="${col}" stroke-width="${s.s}" stroke-linejoin="round" filter="url(#fondant)"/>${dots}${txt}`}
      ${(c.toppers || []).map(t => toppers[t.k] ? `<g transform="translate(${+t.x} ${+t.y}) rotate(${+t.r || 0}) scale(${+t.s || 1})">${toppers[t.k]}</g>` : '').join('')}</svg>`;
  };
  return { svg, shapes, colours, toppers, names, filters, scallop, mix, esc };
})();
