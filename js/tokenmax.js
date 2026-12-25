// Live TokenMax numbers. A server at home publishes tokens.json every 15 minutes (github.com/School-User/tokenmax, branch "data").
// If that cannot be loaded, the copy in this site is shown. Pictures use the same formulas and pixel letters as the terminal cards.
(() => {
  const LIVE = 'https://raw.githubusercontent.com/School-User/tokenmax/data/tokens.json';
  const root = new URL('..', document.currentScript.src).href, COPY = root + 'data/tokens.json';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const G = { '0': '.##. #..# #..# #..# #..# #..# .##.', '1': '.#. ##. .#. .#. .#. .#. ###', '2': '.##. #..# ...# ..#. .#.. #... ####', '3': '###. ...# ...# .##. ...# ...# ###.', '4': '#..# #..# #..# #### ...# ...# ...#', '5': '#### #... ###. ...# ...# #..# .##.', '6': '.##. #... #... ###. #..# #..# .##.', '7': '#### ...# ...# ..#. ..#. .#.. .#..', '8': '.##. #..# #..# .##. #..# #..# .##.', '9': '.##. #..# #..# .### ...# ...# .##.', ',': '.. .. .. .. .. .# .# #.', '.': '. . . . . . #', 'B': '###. #..# #..# ###. #..# #..# ###.', 'M': '#...# ##.## #.#.# #.#.# #...# #...# #...#', 'K': '#..# #..# #.#. ##.. #.#. #..# #..#', 'T': '##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#..', 'O': '.##. #..# #..# #..# #..# #..# .##.', 'E': '#### #... #... ###. #... #... ####', 'N': '#...# ##..# ##..# #.#.# #..## #..## #...#', 'A': '.##. #..# #..# #### #..# #..# #..#', 'X': '#...# #...# .#.#. ..#.. .#.#. #...# #...#' };
  const LOOK = { // accent, body, text
    'Claude': ['#ff9e78', '#1d0b0c', '#ffeadd'], 'DeepSeek': ['#74c7ff', '#050f3d', '#e3f4ff'], 'Codex': ['#4be3b8', '#04110f', '#e2fff6'], 'Local AI': ['#e08bff', '#160828', '#f3e6ff'],
    'OpenCode Zen': ['#b02a21', '#e9dfc8', '#2a251e'], 'OpenRouter': ['#c4f05a', '#101728', '#eef3ff'], 'Gemini': ['#b9c4ff', '#0b0e2e', '#eef0ff'], 'Other': ['#d8d8e0', '#16161c', '#f3f3f7'] };
  const { sin, cos, exp, hypot, atan2, abs, min, max, floor, round } = Math;
  const mix = (a, b, t) => { t = min(1, max(0, t)); return a.map((v, i) => v + (b[i] - v) * t); };
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const hsv = (h, s, v) => [5, 3, 1].map(n => { const k = (n + (h - floor(h)) * 6) % 6; return 255 * (v - v * s * max(0, min(k, 4 - k, 1))); });
  const ramp = (t, c) => { t = min(.9999, max(0, t)) * (c.length - 1); return mix(c[floor(t)], c[floor(t) + 1], t % 1); };
  const glow = (d, w) => exp(-((d / w) ** 2)), WHITE = [255, 255, 255];
  const GOLD = ['#8a5a12', '#ffe9a3', '#c98f2b', '#fff6cf', '#b67a1e', '#8a5a12'].map(hex), NIGHT = ['#2b1d3f', '#151126', '#0a0812'].map(hex);
  const EDGE = { LEGENDARY: ['#a8741a', '#fff0b0'], EPIC: ['#6d3bd1', '#e2ccff'], RARE: ['#5d7f99', '#e4f3ff'], COMMON: ['#6b4a36', '#d9a984'] };
  const foil = (tier, x, y) => { const s = .5 + .5 * sin((x * .9 + y * 1.3) * 5); return tier === 'MYTHIC' ? mix(hsv(.42 * x + .33 * y, .42, 1), WHITE, .5 * s ** 4) : mix(...(EDGE[tier] || EDGE.COMMON).map(hex), s ** 2); };
  const full = n => n.toLocaleString('en-US');
  const short = n => { for (const [d, s] of [[1e9, 'B'], [1e6, 'M'], [1e3, 'K']]) if (n >= d) { const v = n / d; return v.toFixed(v < 10 ? 2 : v < 100 ? 1 : 0) + s; } return String(n); };
  const share = (n, t) => n && n < t / 1000 ? 'under 0.1%' : (100 * n / (t || 1)).toFixed(1) + '%';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function paint(canvas, w, h, pixel) { // pixel(x, y) gives a colour, or null for a see-through corner
    canvas.width = w; canvas.height = h; const g = canvas.getContext('2d'), d = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = pixel(x, y); if (c) d.data.set([...c, 255], 4 * (y * w + x)); }
    g.putImageData(d, 0, 0);
  }
  const edge = (x, y, w, h) => { const a = min(x, w - 1 - x), b = min(y, h - 1 - y); return !a && !b ? 'cut' : min(a, b) < 1 || max(a, b) < 2; };

  function gold(canvas) {
    const b = canvas.parentNode.getBoundingClientRect(), cell = b.width > 700 ? 6 : 4, w = round(b.width / cell), h = round(b.height / cell);
    if (!w || (canvas.width === w && canvas.height === h && canvas.done)) return; canvas.done = true;
    paint(canvas, w, h, (x, y) => {
      const e = edge(x, y, w, h); if (e === 'cut') return null;
      if (e) return ramp(((x * 1.5 + y * 1.2) / 76) % 1, GOLD);
      const u = (x - w / 2) / 76 + .5, v = y / 76, dx = u - .5, dy = v - h / 152, r = hypot(dx, dy), a = atan2(dy, dx), sheen = hsv(.08 + .9 * u + .5 * v, .55, 1);
      let c = mix(ramp(r * 1.1, NIGHT), sheen, .2 * (.5 + .5 * sin(r * 40 - 1.1 * sin(a * 6))) ** 5 * min(1, r * 5));
      const s = u + v * .9; return mix(c, sheen, .16 * glow(s - .42, .035) + .1 * glow(s - .52, .012) + .16 * glow(s - 1.12, .05));
    });
  }

  function letters(canvas, text, colour, room, most, shadow = .5) { // pixel letters with a drop shadow, scaled by whole numbers
    const g = [...text].map(c => G[c].split(' ')), w = g.reduce((n, k) => n + k[0].length + 1, 0), h = 9, on = new Map(); let x0 = 0;
    for (const k of g) { k.forEach((line, j) => [...line].forEach((c, i) => { if (c === '#') on.set((x0 + i) + ',' + j, colour((x0 + i) / (w - 1), min(1, j / 6))); })); x0 += k[0].length + 1; }
    canvas.width = w; canvas.height = h; const p = canvas.getContext('2d');
    p.fillStyle = `rgba(0,0,0,${shadow})`; for (const k of on.keys()) { const [x, y] = k.split(','); p.fillRect(+x + 1, +y + 1, 1, 1); }
    for (const [k, c] of on) { const [x, y] = k.split(','); p.fillStyle = `rgb(${c.map(round)})`; p.fillRect(+x, +y, 1, 1); }
    const s = max(1, min(most, floor(room * 2 / w) / 2)); canvas.style.width = w * s + 'px'; canvas.style.height = h * s + 'px';
  }
  const TITLE = ['#fff8dc', '#f2c75c', '#a86c17'].map(hex), holo = (x, y) => mix(hsv(.09 + .62 * x, .3, 1), WHITE, .55 - .5 * y);

  let now = null, shown = 0, frame = 0; const banners = [...document.querySelectorAll('.tm')], cardBox = document.querySelector('.tm-cards');
  const room = b => { const s = getComputedStyle(b); return b.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); };
  const number = n => { shown = n; for (const b of banners) letters(b.querySelector('.tm-num'), full(n), holo, room(b), 11); };

  function count(to) {
    cancelAnimationFrame(frame); const from = shown;
    if (calm.matches || document.hidden || from === to) return number(to);
    const t0 = performance.now(), run = t => { const p = min(1, max(0, (t - t0) / 2200)), e = 1 - (1 - p) ** 4; number(p === 1 ? to : round(from + (to - from) * e)); if (p < 1) frame = requestAnimationFrame(run); };
    frame = requestAnimationFrame(run);
  }

  function status(d) {
    const year = +new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric' }).format(new Date());
    if (d.status === 'final') return ['FINAL', `Final ${d.year} total`];
    if (Date.now() - Date.parse(d.synced_at) > 50 * 6e4) return ['LAST COUNT', 'Updates are paused, this is the last count'];
    if (year > d.year) return ['ALMOST FINAL', 'The year is over, waiting for the last machines'];
    return ['● LIVE', d.complete ? 'Updates every 15 minutes' : 'Some machines are offline, their last count is kept'];
  }
  const time = iso => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(new Date(iso));

  function card(c, i, d) {
    const [k, body, ink] = LOOK[c.name] || LOOK.Other, e = el('article', 'tm-card'), bg = el('canvas', 'tm-bg'), n = el('canvas', 'tm-n'), dl = el('dl'), rank = el('div', 'rank');
    e.style.cssText = `--k:${k};--ink:${ink}`; bg.setAttribute('aria-hidden', 'true'); n.setAttribute('aria-hidden', 'true');
    for (const [a, b] of [['share', share(c.total, d.total)], ['new', short(c.new)], ['cached', short(c.cached)]]) { const r = el('div'); r.append(el('dt', '', a), el('dd', '', b)); dl.append(r); }
    rank.append(el('span', '', `${i + 1}/${d.cards.length}`), el('span', '', c.tier), el('span', '', d.year)); e.append(bg, el('h3', '', c.name), n, el('p', 'full', full(c.total)), dl, rank);
    e.draw = () => {
      const light = body === '#e9dfc8', a = hex(k), w = 36, h = round(w * e.clientHeight / e.clientWidth) || 58, B = hex(body); letters(n, short(c.total), (x, y) => light ? a : mix(mix(a, WHITE, .45), a, y), e.clientWidth * .8, 5, light ? .15 : .5);
      const done = art => paint(bg, w, h, (x, y) => { const q = edge(x, y, w, h); if (q === 'cut') return null; if (q) return foil(c.tier, x / w, y / w); return art && y < 27 ? mix([...art.subarray(4 * (y * w + x), 4 * (y * w + x) + 3)], B, (y - 20) / 6) : B; });
      done(null); if (!LOOK[c.name] || c.name === 'Other') return;
      const im = new Image(); im.onload = () => { const t = el('canvas'); t.width = 36; t.height = 27; const g = t.getContext('2d'); g.drawImage(im, 0, 0); done(g.getImageData(0, 0, 36, 27).data); }; im.src = root + 'images/tokenmax/' + c.name.toLowerCase().replace(' ', '-') + '.png';
    };
    return e;
  }

  function show(d) {
    const first = !now, plus = first ? 0 : d.total - now.total; now = d; const [flag, note] = status(d);
    for (const b of banners) {
      const q = s => b.querySelector(s), big = d.cards.filter(c => c.total > d.total / 200);
      q('.tm-flag').textContent = flag; q('.tm-year').textContent = `January 1 - December 31, ${d.year}`; q('.tm-sr').textContent = `${full(d.total)} tokens in ${d.year}.`;
      q('.tm-kinds').textContent = `${short(d.new)} new · ${short(d.cached)} read from cache`; q('.tm-sync').textContent = `Last sync: ${time(d.synced_at)}`; q('.tm-note').textContent = note;
      q('.tm-strip').replaceChildren(...big.map(c => { const i = el('i'); i.style.cssText = `--k:${(LOOK[c.name] || LOOK.Other)[0]};flex:${c.total / d.total}`; return i; }));
      q('.tm-legend').replaceChildren(...big.map(c => { const i = el('span', '', `${c.name} ${round(100 * c.total / d.total)}%`); i.style.setProperty('--k', (LOOK[c.name] || LOOK.Other)[0]); return i; }));
      if (plus > 0) { q('.tm-plus').textContent = '+' + full(plus); b.classList.remove('fresh'); void b.offsetWidth; b.classList.add('fresh'); }
    }
    for (const e of document.querySelectorAll('[data-tm]')) { const v = e.dataset.tm.split('.').reduce((o, k) => o && o[k], d); if (Number.isFinite(v)) e.textContent = full(v); }
    if (cardBox) cardBox.replaceChildren(...d.cards.map((c, i) => card(c, i, d)));
    layout(); count(d.total);
  }
  function layout() {
    for (const b of banners) { letters(b.querySelector('.tm-title'), 'TOKENMAX', (x, y) => ramp(.75 * y + .25 * x, TITLE), room(b), 6); }
    if (now) number(shown); for (const b of banners) gold(b.querySelector('.tm-bg'));
    if (cardBox) for (const c of cardBox.children) if (c.draw) c.draw();
  }

  const good = d => d && d.schema === 1 && Number.isSafeInteger(d.total) && d.total > 0 && Array.isArray(d.cards) && !Number.isNaN(Date.parse(d.synced_at));
  const load = async url => { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status); const d = await r.json(); if (!good(d)) throw new Error('unexpected data'); return d; };
  async function update() {
    let d; try { d = await load(LIVE); } catch { if (now) { if (Date.now() - Date.parse(now.synced_at) > 50 * 6e4) show(now); return; } try { d = await load(COPY); } catch { return; } }
    if (!now || Date.parse(d.synced_at) > Date.parse(now.synced_at)) show(d); // an older copy from a cache never replaces a newer one
  }
  if (!banners.length) return;
  shown = +banners[0].dataset.start || 0; number(shown); layout(); update();
  setInterval(() => { if (!document.hidden) update(); }, 6e4); document.addEventListener('visibilitychange', () => { if (!document.hidden) update(); });
  let wait; const again = () => { clearTimeout(wait); wait = setTimeout(layout, 120); }; addEventListener('resize', again); if (document.fonts) document.fonts.ready.then(again);
})();
