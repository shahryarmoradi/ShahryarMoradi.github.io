// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();

// Figure 1: error-driven piecewise-affine value-function approximation
(function () {
  const svg = document.getElementById('vfa-svg');
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1000, H = 300, PAD_T = 12, PAD_B = 14;
  const N = 400;                 // samples along the state axis
  const AUTO_TO = 7, MAX = 24;

  // An increasing, mostly concave "value of capacity" curve with some local structure
  const f = (x) => 0.7 * (1 - Math.exp(-4 * x)) + 0.18 * x + 0.09 * Math.sin(11 * x) * Math.exp(-1.2 * x) + 0.05 * Math.exp(-60 * (x - 0.62) ** 2);

  const xs = Array.from({ length: N + 1 }, (_, i) => i / N);
  const ys = xs.map(f);
  const yMin = Math.min(...ys), yMax = Math.max(...ys);
  const range = yMax - yMin;
  const px = (x) => x * W;
  const py = (y) => PAD_T + (1 - (y - yMin) / range) * (H - PAD_T - PAD_B);

  // Breakpoints are stored as sample indices
  let bps = [];
  const approxAt = (i) => {
    let k = 0;
    while (k < bps.length - 2 && bps[k + 1] < i) k++;
    const a = bps[k], b = bps[k + 1];
    const t = b === a ? 0 : (i - a) / (b - a);
    return ys[a] + t * (ys[b] - ys[a]);
  };

  const el = (name, attrs) => {
    const node = document.createElementNS(NS, name);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    svg.appendChild(node);
    return node;
  };

  el('line', { class: 'axis', x1: 0, y1: H - 2, x2: W, y2: H - 2 });
  const gap = el('path', { class: 'gap' });
  const truePath = el('path', { class: 'true' });
  const approx = el('path', { class: 'approx' });
  const worst = el('line', { class: 'worst', y1: 0, y2: H });

  truePath.setAttribute('d', 'M' + xs.map((x, i) => px(x).toFixed(1) + ' ' + py(ys[i]).toFixed(1)).join(' L'));

  const dotLayer = document.createElement('div');
  dotLayer.className = 'vfa-dots';
  svg.parentNode.appendChild(dotLayer);

  const kOut = document.getElementById('vfa-k');
  const errOut = document.getElementById('vfa-err');
  const stepBtn = document.getElementById('vfa-step');
  const resetBtn = document.getElementById('vfa-reset');

  let nextIdx = -1;

  function render(newIdx) {
    const ap = xs.map((_, i) => approxAt(i));
    const fwd = xs.map((x, i) => px(x).toFixed(1) + ' ' + py(ap[i]).toFixed(1));
    approx.setAttribute('d', 'M' + fwd.join(' L'));
    const back = xs.map((x, i) => px(x).toFixed(1) + ' ' + py(ys[i]).toFixed(1)).reverse();
    gap.setAttribute('d', 'M' + fwd.join(' L') + ' L' + back.join(' L') + ' Z');

    // Largest gap decides where the next breakpoint goes
    let best = -1, bestErr = -1;
    ap.forEach((v, i) => { const e = Math.abs(v - ys[i]); if (e > bestErr) { bestErr = e; best = i; } });
    nextIdx = best;
    worst.setAttribute('x1', px(xs[best]));
    worst.setAttribute('x2', px(xs[best]));
    worst.style.display = bps.length >= MAX ? 'none' : '';

    dotLayer.innerHTML = '';
    bps.forEach((i) => {
      const d = document.createElement('span');
      d.style.left = (xs[i] * 100) + '%';
      d.style.top = (py(ys[i]) / H * 100) + '%';
      if (i === newIdx) d.className = 'new';
      dotLayer.appendChild(d);
    });

    kOut.textContent = bps.length;
    errOut.textContent = (bestErr / range).toFixed(3);
    stepBtn.disabled = bps.length >= MAX;
  }

  function addBreakpoint() {
    if (bps.length >= MAX || nextIdx < 0) return;
    bps.push(nextIdx);
    bps.sort((a, b) => a - b);
    render(nextIdx);
  }

  let timer = null;
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

  function reset() {
    stopAuto();
    bps = [0, N];
    render();
  }

  stepBtn.addEventListener('click', () => { stopAuto(); addBreakpoint(); });
  resetBtn.addEventListener('click', reset);

  reset();

  // One orchestrated moment on load: refine up to a handful of breakpoints, then stop.
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    while (bps.length < AUTO_TO) addBreakpoint();
  } else {
    setTimeout(() => {
      timer = setInterval(() => {
        if (bps.length >= AUTO_TO) return stopAuto();
        addBreakpoint();
      }, 750);
    }, 600);
  }
})();
