// The arc and the slash are separate solids projected onto the canvas.
(function () {
  const canvas = document.querySelector('#sculpture');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.parentElement.hidden = false;
  const size = 720;
  const tau = Math.PI * 2;
  const { sin, cos } = Math;
  function paint(yaw, tilt, phase) {
    const scale = canvas.width / size;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, size, size);
    function project([x, y, z]) {
      const X = x * cos(yaw) - z * sin(yaw);
      const Z = x * sin(yaw) + z * cos(yaw);
      return [367 + X, 348 + y * cos(tilt) - Z * sin(tilt)];
    }
    function face(pts, stops, from = 0, to = 1) {
      const points = pts.map(project);
      const grad = ctx.createLinearGradient(...points[from], ...points[to]);
      stops.forEach((stop, i) => grad.addColorStop(i / (stops.length - 1), stop));
      ctx.beginPath();
      for (const p of points) ctx.lineTo(...p);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.75)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    // Paint the farthest fin first, then work out to each end of the arc.
    const n = 76;
    const middle = Math.round(n * (0.25 + Math.atan2(Math.tan(tilt), sin(yaw)) / Math.PI));
    for (let j = 0; j < n; j++) {
      const i = j < middle ? middle - j - 1 : j;
      const angle = tau * (3 / 8 + (i + 0.5) / (n * 2));
      const direction = i < middle ? -1 : 1;
      const light = (1 + sin(angle * 5 + phase)) * 0.5;
      const point = (r, d, h) => [
        -18 + r * cos(angle) - direction * d * sin(angle),
        -18 + r * sin(angle) + direction * d * cos(angle),
        h,
      ];
      const r = 298,
        inner = 157,
        z = 61,
        d = 2.65;
      const A = point(r, -d, z),
        B = point(inner, -d, z),
        C = point(inner, d, z),
        D = point(r, d, z);
      const E = point(r, -d, -z),
        F = point(inner, -d, -z),
        G = point(inner, d, -z),
        H = point(r, d, -z);
      const hue = 213 + light * 12;
      const tone = (l) => 'hsl(' + hue + ' 98% ' + Math.min(99, l + light * 29) + '%)';
      const tint = 'hsl(222 100% ' + (51 + light * 48) + '%)';
      face([E, F, G, H], ['#042887', '#042887']);
      face([A, E, H, D], ['#9abaff', '#002eac', '#0035da']);
      face([B, F, G, C], [tone(64), tone(36), tone(26), tone(12), tone(27)]);
      face([D, C, G, H], [tone(67), tone(48), tone(32), tone(15), tone(10), tone(24), tone(52)], 0, 2);
      face([A, B, C, D], [tone(31), tint, '#eaf6ff', tone(51), tone(21), tone(48), tone(76)], 0, 1);
      face([A, point(r - 2, -d, z), point(r - 2, d, z), D], ['#fff', '#fff']);
    }
    // The bright narrow edges give the diagonal its polished bevel.
    const bar = (s, w, h) => [62 + (s + w) * 0.707, 62 + (-s + w) * 0.707, h];
    const length = 345,
      width = 25;
    const a = bar(-length, -width, 60),
      b = bar(length, -width, 60),
      c = bar(length, width, 60),
      d = bar(-length, width, 60);
    const e = bar(-length, -width, -34),
      f = bar(length, -width, -34),
      g = bar(length, width, -34),
      h = bar(-length, width, -34);
    face([a, b, f, e], ['#012fc9', '#0325a2']);
    face(
      [d, c, g, h],
      ['#1946ff', '#021abb', '#06148e', '#002ad6', '#0351ff', '#508eff', '#001eff', '#012cad', '#031681'],
    );
    face([a, e, h, d], ['#6bafff', '#1044ef', '#0021b4']);
    face([b, f, g, c], ['#428aff', '#0021b4']);
    face(
      [a, b, c, d],
      ['#055bfc', '#4aa9ff', '#004aff', '#193bfd', '#185efa', '#87ddff', '#247eff', '#0537ff'],
    );
    face(
      [a, b, bar(length, -width + 2, 60), bar(-length, -width + 2, 60)],
      ['#a3faff', '#67cfff', '#ffe', '#05f'],
    );
    face(
      [d, c, bar(length, width, 57), bar(-length, width, 57)],
      ['#2daaff', '#fff', '#386fff', '#77ccff', '#88cfff'],
    );
    face(
      [h, g, bar(length, width, -29), bar(-length, width, -29)],
      ['#1689ff', '#0931ea', '#07008a', '#1354ff'],
    );
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const intro = document.getElementById('intro');
  let x = 0,
    y = 0,
    goalX = 0,
    goalY = 0,
    frame,
    previous = 0;
  function draw(now) {
    frame = null;
    if (reduce.matches) {
      paint(0.43, 0.39, 1.5);
      return;
    }
    const step = 1 - Math.exp(-Math.min(now - previous, 50) / 130);
    previous = now;
    x += (goalX - x) * step;
    y += (goalY - y) * step;
    paint(0.43 + x * 0.22, 0.39 + y * 0.16, 1.5 + x * 2 + y);
    if (Math.abs(x - goalX) + Math.abs(y - goalY) > 0.002) schedule();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const pixels = Math.min(1440, Math.ceil(canvas.clientWidth * Math.max(1.5, devicePixelRatio)));
    if (pixels && pixels !== canvas.width) canvas.width = canvas.height = pixels;
    schedule();
  }
  function reset() {
    goalX = goalY = 0;
    schedule();
  }
  function follow(event) {
    if (reduce.matches) return;
    const bounds = intro.getBoundingClientRect();
    goalX = (2 * (event.clientX - bounds.left)) / bounds.width - 1;
    goalY = (2 * (event.clientY - bounds.top)) / bounds.height - 1;
    schedule();
  }
  intro.addEventListener('pointermove', follow);
  canvas.addEventListener('pointerdown', follow);
  intro.addEventListener('pointerleave', reset);
  reduce.addEventListener('change', reset);
  window.addEventListener('resize', resize);
  x = -1;
  y = 0.9;
  resize();
})();
