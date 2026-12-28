/* Dithered engineering fields for zgoul.site.
   <canvas data-field="kirsch|grains|gyroid">. A value per cell is drawn through an
   ordered 4x4 Bayer dither, so the picture resolves out of blue pixels.

   kirsch: von Mises stress round a circular hole in a wide plate under uniaxial
   tension (Kirsch solution). Far from the hole the stress is 1; at the hole's edge,
   square to the load, it is 3. The far-field level is subtracted so that only the
   concentration shows. A linked <input type=range data-angle> turns the load. */
(function () {
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;

  function kirsch(W) {
    var a = W * 0.135, c = W / 2;
    return function (x, y) {
      var dx = x - c, dy = c - y, r = Math.hypot(dx, dy);
      if (r < a) return null;
      var k = a * a / (r * r), k2 = k * k, th = Math.atan2(dy, dx);
      var fade = Math.min(1, Math.max(0, (c - r) / (c * 0.35)));
      return function (load) {
        var C = Math.cos(2 * (th - load)), S = Math.sin(2 * (th - load));
        var sr = 0.5 * (1 - k) + 0.5 * (1 - 4 * k + 3 * k2) * C;
        var st = 0.5 * (1 + k) - 0.5 * (1 + 3 * k2) * C;
        var t = -0.5 * (1 + 2 * k - 3 * k2) * S;
        var vm = Math.sqrt(sr * sr - sr * st + st * st + 3 * t * t);
        return (0.13 + Math.max(0, vm - 1) * 0.62 - Math.max(0, 1 - vm) * 0.13) * fade;
      };
    };
  }
  function grains(W, H) {
    var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    var pts = []; for (var i = 0; i < Math.max(9, Math.min(26, W * H / 13000)); i++) pts.push([rnd() * W, rnd() * H, 0.04 + rnd() * 0.36]);
    return function (x, y) {
      var d1 = 1e9, d2 = 1e9, s = 0;
      pts.forEach(function (p) { var d = Math.hypot(x - p[0], y - p[1]); if (d < d1) { d2 = d1; d1 = d; s = p[2]; } else if (d < d2) d2 = d; });
      var v = d2 - d1 < 9 ? 0.95 : s, f = Math.min(1, x / (W * 0.4));
      return function () { return v * f; };
    };
  }
  function gyroid(W) {
    return function (x, y) {
      var q = 2 * Math.PI / 150, X = x * q, Y = y * q, z = 0.6;
      var g = Math.sin(X) * Math.cos(Y) + Math.sin(Y) * Math.cos(z) + Math.sin(z) * Math.cos(X);
      var v = Math.max(0, 1 - Math.abs(g) * 1.35), f = Math.min(1, x / (W * 0.4));
      return function () { return v * f; };
    };
  }

  document.querySelectorAll('canvas[data-field]').forEach(function (cv) {
    var mode = cv.dataset.field, ctx = cv.getContext('2d'), cells, W, H, dpr, STEP;
    var input = document.querySelector('[data-angle]'), out = document.querySelector('[data-angle-out]');
    var target = input ? +input.value : 90, angle = still ? target : target - 70, reveal = still ? 1 : 0, raf = 0;

    function build() {
      var b = cv.getBoundingClientRect(); W = b.width; H = b.height; if (!W) return;
      dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      STEP = mode === 'kirsch' ? Math.max(5, W / 92) : 8;
      var f = { kirsch: kirsch, grains: grains, gyroid: gyroid }[mode](W, H); cells = [];
      for (var j = 0; j * STEP < H; j++) for (var i = 0; i * STEP < W; i++) {
        var v = f((i + 0.5) * STEP, (j + 0.5) * STEP);
        if (v) cells.push({ x: i * STEP, y: j * STEP, v: v, t: (BAYER[(j % 4) * 4 + i % 4] + 0.5) / 16 });
      }
      paint();
    }
    function paint() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var load = angle * Math.PI / 180, s = STEP - 1.4;
      cells.forEach(function (c) {
        var v = c.v(load) * reveal; if (v <= c.t) return;
        ctx.fillStyle = v > 1.05 ? '#e8f3ff' : v > 0.6 ? '#7fb3f5' : v > 0.3 ? '#4378bd' : '#2c4d80';
        ctx.fillRect(c.x, c.y, s, s);
      });
      if (mode === 'kirsch') marks(load);
    }
    function marks(load) {
      var a = W * 0.135, c = W / 2, ux = Math.cos(load), uy = -Math.sin(load);
      ctx.strokeStyle = '#f3f7fd'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(c, c, a, 0, 7); ctx.stroke();
      [1, -1].forEach(function (d) {
        var x = c + ux * d * W * 0.36, y = c + uy * d * W * 0.36, L = W * 0.1, tx = x + ux * d * L, ty = y + uy * d * L;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty);
        [2.6, -2.6].forEach(function (k) {
          var n = Math.atan2(uy * d, ux * d) + k; ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(n) * 11, ty + Math.sin(n) * 11);
        });
        ctx.stroke();
      });
      ctx.fillStyle = '#f3f7fd'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '600 ' + Math.max(14, W * 0.032) + 'px Calibri,Carlito,sans-serif';
      [1, -1].forEach(function (d) { ctx.fillText('3σ', c - uy * d * a * 0.68, c + ux * d * a * 0.68); });
    }
    function tick() {
      raf = 0; var d = target - angle;
      angle = Math.abs(d) < 0.15 || still ? target : angle + d * 0.09;
      reveal = Math.min(1, reveal + 0.028); paint();
      if (angle !== target || reveal < 1) wake();
    }
    function wake() { if (!raf) raf = requestAnimationFrame(tick); }
    function show() { if (out) out.textContent = Math.round(target) + '°'; }

    if (input) {
      input.addEventListener('input', function () { target = +input.value; show(); wake(); });
      cv.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var b = cv.getBoundingClientRect(), dx = e.clientX - b.left - W / 2, dy = b.top + H / 2 - e.clientY;
        if (Math.hypot(dx, dy) < 12) return;
        // The load is an axis, so 0 and 180 degrees match: take the short way round.
        var t = Math.atan2(dy, dx) * 180 / Math.PI, d = ((t - angle + 90) % 180 + 180) % 180 - 90;
        angle = ((angle % 180) + 180) % 180; target = angle + d;
        var shown = ((Math.round(target) % 180) + 180) % 180; input.value = shown;
        if (out) out.textContent = shown + '°'; wake();
      });
      show();
    }
    new ResizeObserver(build).observe(cv);
    if (document.fonts) document.fonts.ready.then(function () { if (cells) paint(); });
    wake0();
    function wake0() { if (W) wake(); else requestAnimationFrame(wake0); }
  });
})();
