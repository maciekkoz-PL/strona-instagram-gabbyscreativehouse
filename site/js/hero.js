/* Biscuit heading you can bite, and a pile of real cookies you can throw. */
{
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const W = [279, 298, 288, 288, 286, 159, 273, 273, 291, 259, 298, 272, 184, 295, 259, 295, 303, 294, 273, 259];
  const tilt = [-5, 3, -2, 4, -3, 8, 4, -4, 3, -3, 4, -2, 5, -4, 3, -4, 3, -3, 5, -4];
  const letter = i => `<span class="L" aria-hidden="true" style="--w:${W[i]};--i:${i};--t:${tilt[i]}deg"><img src="img/letters/${i}.webp" alt="" draggable="false"></span>`;
  const seq = (a, b) => Array.from({ length: b - a }, (_, i) => letter(a + i)).join('');
  const h = document.getElementById('name');
  h.insertAdjacentHTML('beforeend', `<span class="r r1">${seq(0, 7)}</span><span class="r r2">${seq(7, 15)}<i class="sp"></i>${seq(15, 20)}</span>`);

  h.addEventListener('pointerdown', e => {
    const el = e.target.closest('.L'); if (!el || e.button) return;
    const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 100, y = (e.clientY - b.top) / b.height * 100, R = b.height * .15;
    const bites = el.bites ||= [];
    for (let k = 0; k < 4; k++) { const a = k * 1.7 + x; bites.push(`radial-gradient(circle at calc(${x.toFixed(1)}% + ${(Math.cos(a) * R * .72).toFixed(1)}px) calc(${y.toFixed(1)}% + ${(Math.sin(a) * R * .6).toFixed(1)}px),#0000 ${(R * .8).toFixed(1)}px,#000 ${(R * .8 + 1).toFixed(1)}px)`); }
    const im = el.firstChild;
    im.style.maskImage = im.style.webkitMaskImage = bites.join(','); im.style.maskComposite = 'intersect'; im.style.webkitMaskComposite = 'source-in';
    burst(e.clientX, e.clientY, ['#e9b468', '#b06a26', '#ffe0a8'], 12, true);
    clearTimeout(el.t);
    el.t = setTimeout(() => { el.bites = null; im.style.maskImage = im.style.webkitMaskImage = ''; el.style.animationDelay = '0s'; el.style.animationName = 'none'; void el.offsetWidth; el.style.animationName = ''; }, bites.length > 16 ? 500 : 5000);
  });

  const pile = document.getElementById('pile'), hero = document.getElementById('home');
  if (window.Matter) {
    const { Engine, Bodies, Body, Composite } = Matter;
    const eng = Engine.create({ enableSleeping: true }); eng.gravity.y = 1.15;
    let walls = [], list = [], w = 0, H = 0, size = 0, free = 0, raf = 0, last = 0, seen = true;
    // relative size of each cookie
    const big = { bunny: 1.3, dino: 1.16, ginger: 1.24, gold: 1.14, heart: 1.16, rocket: 1.05, santa: 1.12, house: 1.1, blooms: 1.08, tree: 1.05, deer: 1.12, snowman: 1.08 };
    const build = settled => {
      w = hero.clientWidth; H = hero.clientHeight; free = Math.max(150, H - document.querySelector('.intro').offsetTop - document.querySelector('.intro').offsetHeight - 12);
      size = Math.max(74, Math.min(142, Math.sqrt(w * free * .8 / 15)));
      Composite.clear(eng.world, false); pile.textContent = '';
      const o = { isStatic: true, friction: .8 }, base = H - 20;
      walls = [Bodies.rectangle(w / 2, base + 60, w * 3, 120, o), Bodies.rectangle(-60, H / 2 - 1500, 120, H + 6000, o), Bodies.rectangle(w + 60, H / 2 - 1500, 120, H + 6000, o)];
      const n = Math.min(PILE.length, Math.max(12, Math.round(w * free * .8 / size / size)));
      list = PILE.slice(0, n).map((id, i) => {
        const im = new Image(); im.src = `img/cut/${id}.webp`; im.alt = ''; im.draggable = false;
        const s = size * (big[id] || 1), b = Bodies.circle(w * ((i * .382 + .12) % 1) * .9 + w * .05, -size - i * size * .62, s * .47, { restitution: .38, friction: .5, frictionAir: .006, density: .001, angle: (i * 1.3 % 1.2) - .6, sleepThreshold: 50 });
        const fitim = () => { const r = im.naturalWidth / im.naturalHeight || 1; b.iw = r > 1 ? s : s * r; b.ih = r > 1 ? s / r : s; im.style.width = b.iw + 'px'; im.style.height = b.ih + 'px'; put(b); };
        b.im = im; im.body = b; b.iw = b.ih = s; im.onload = fitim; pile.append(im); return b;
      });
      Composite.add(eng.world, [...walls, ...list]);
      if (calm || settled) for (let i = 0; i < 420; i++) Engine.update(eng, 16.6);
      list.forEach(put); wake();
    };
    const put = b => { b.im.style.transform = `translate(${(b.position.x - b.iw / 2).toFixed(1)}px,${(b.position.y - b.ih / 2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`; };
    let held = null;
    const tick = t => {
      raf = 0; if (!seen) return;
      const dt = Math.min(33, t - last || 16.6); last = t;
      if (held) { const b = held.b, vx = (held.x - b.position.x) * .22, vy = (held.y - b.position.y) * .22; Body.setVelocity(b, { x: vx, y: vy }); }
      else for (const b of list) if (!b.isSleeping) Body.setAngularVelocity(b, b.angularVelocity - Math.sin(b.angle) * .0016); // settle roughly upright
      Engine.update(eng, dt / 2); Engine.update(eng, dt / 2);
      list.forEach(put);
      if (held || list.some(b => !b.isSleeping)) wake();
    };
    const wake = () => { raf ||= requestAnimationFrame(tick); };
    const kick = (b, k = 1) => { Matter.Sleeping.set(b, false); Body.setVelocity(b, { x: (Math.random() - .5) * 13 * k, y: -(10 + Math.random() * 8) * k }); Body.setAngularVelocity(b, (Math.random() - .5) * .4); };
    const rouse = () => list.forEach(b => Matter.Sleeping.set(b, false));
    const at = e => { const r = pile.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    pile.addEventListener('pointerdown', e => {
      const b = e.target.body; if (!b) return;
      if (e.pointerType === 'mouse') { e.preventDefault(); held = { b, ...at(e), t: performance.now() }; pile.setPointerCapture(e.pointerId); rouse(); } else { b.tap = [e.clientX, e.clientY]; }
      wake();
    });
    pile.addEventListener('pointermove', e => { if (held) Object.assign(held, at(e)); });
    const drop = e => {
      if (held) { if (e.type === 'pointerup' && performance.now() - held.t < 180) { kick(held.b); burst(e.clientX, e.clientY); } held = null; }
      else if (e.type === 'pointerup' && e.target.body?.tap) { rouse(); kick(e.target.body); burst(e.clientX, e.clientY); }
      wake();
    };
    pile.addEventListener('pointerup', drop); pile.addEventListener('pointercancel', drop);
    document.getElementById('shake').onclick = () => { list.forEach(b => kick(b, .7 + Math.random() * .6)); wake(); };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { last = 0; wake(); } }).observe(hero);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (hero.clientWidth && Math.abs(hero.clientWidth - w) > 8) build(true); }, 120); });
    build();
    window.heroBack = () => { if (hero.clientWidth && hero.clientWidth !== w) build(true); };
  } else document.getElementById('shake').hidden = true;
}
