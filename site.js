/* The site navigation, email copy buttons and project walkthroughs. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* Nav: a hairline once the page has moved, and the section in view marked in the links. */
  var navEl = document.querySelector('header.nav');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav nav a[href^="#"]'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function navState() {
    if (navEl) navEl.classList.toggle('scrolled', window.scrollY > 8);
    var line = window.innerHeight * 0.35, at = -1;
    for (var i = 0; i < targets.length; i++) { if (targets[i] && targets[i].getBoundingClientRect().top <= line) at = i; }
    // Past the last linked section (the closing call to action), nothing is marked.
    var end = document.getElementById('contact');
    if (end && end.getBoundingClientRect().top <= line) at = -1;
    links.forEach(function (a, i) { if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  var navTick = false;
  window.addEventListener('scroll', function () { if (!navTick) { navTick = true; requestAnimationFrame(function () { navTick = false; navState(); }); } }, { passive: true });
  window.addEventListener('resize', navState);
  navState();

  /* Copy buttons */
  document.querySelectorAll('.copy[data-copy]').forEach(function (btn) {
    var email = btn.previousElementSibling;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1600); };
      var fallback = function () {
        var r = document.createRange(); r.selectNodeContents(email);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        btn.textContent = 'Press Ctrl+C';
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fallback); }
        else { fallback(); }
      } catch (e) { fallback(); }
    });
  });

  /* Scroll reveal */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Case studies: each screen shows the lit step. While a case is on screen its steps play in turn;
     hovering a step holds it, and tapping one jumps to it. */
  var DUR = 4500;
  function countUp(el) {
    var to = +el.getAttribute('data-to'), t0 = 0;
    function f(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(f); }
    if (reduce) el.textContent = to.toLocaleString('en-US'); else requestAnimationFrame(f);
  }
  document.querySelectorAll('.case').forEach(function (cs) {
    var lis = Array.prototype.slice.call(cs.querySelectorAll('.flow li'));
    var panes = Array.prototype.slice.call(cs.querySelectorAll('.pane'));
    if (!lis.length || panes.length !== lis.length) return;
    var at = 0, timer = 0, inView = false, held = false;
    cs.style.setProperty('--dur', DUR + 'ms');
    function show(i) {
      var changed = i !== at || !panes[i].classList.contains('on');
      at = i;
      lis.forEach(function (li, k) { li.classList.toggle('on', k === i); li.classList.remove('run'); });
      panes.forEach(function (p, k) { p.classList.toggle('on', k === i); });
      if (changed) panes[i].querySelectorAll('[data-to]').forEach(countUp);
      clearTimeout(timer);
      if (inView && !held && !reduce && !document.hidden) {
        void lis[i].offsetWidth; // restart the progress line
        lis[i].classList.add('run');
        timer = setTimeout(function () { show((at + 1) % lis.length); }, DUR);
      }
    }
    lis.forEach(function (li, k) {
      li.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { held = true; show(k); } });
      li.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { held = false; show(at); } });
      li.addEventListener('click', function () { show(k); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { inView = es[0].isIntersecting; show(at); }, { threshold: 0.35 }).observe(cs);
    }
    document.addEventListener('visibilitychange', function () { show(at); });
    show(0);
  });
})();
