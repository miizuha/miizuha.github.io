(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* ---- sáng / tối ---- */
  function isDark() {
    if (root.dataset.theme) return root.dataset.theme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---- hiện dần khi cuộn ---- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- dòng chỉ có một link trong bài viết -> nút ---- */
  document.querySelectorAll('.prose p').forEach(function (p) {
    var links = p.querySelectorAll('a');
    if (links.length !== 1) return;
    var rest = p.textContent.replace(links[0].textContent, '').replace(/[\s👉➡️→]/gu, '');
    if (rest === '') p.classList.add('link-line');
  });

  /* ---- tìm tài liệu ---- */
  var search = document.getElementById('course-search');
  if (search) {
    var cards = document.querySelectorAll('#course-list > [data-search]');
    var none = document.getElementById('no-result');
    var norm = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase(); };
    search.addEventListener('input', function () {
      var q = norm(search.value.trim());
      var shown = 0;
      cards.forEach(function (c) {
        var ok = !q || norm(c.dataset.search).indexOf(q) !== -1;
        c.hidden = !ok;
        if (ok) shown++;
      });
      if (none) none.hidden = shown !== 0;
    });
  }

  /* ---- nền: các điểm dữ liệu trôi nhẹ, nối với nhau khi ở gần ---- */
  var canvas = document.getElementById('dots');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H, pts = [];
  var mouse = { x: -9999, y: -9999 };

  function colors() {
    var cs = getComputedStyle(root);
    return ['--c0', '--c1', '--c2', '--c3'].map(function (v) { return cs.getPropertyValue(v).trim(); });
  }
  var palette = colors();
  new MutationObserver(function () { palette = colors(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(70, W * H / 22000));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
        r: 1.5 + Math.random() * 2.5, c: i % 4
      });
    }
  }
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
  resize();

  var LINK = 120;
  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 14400) { p.x += dx * .012; p.y += dy * .012; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
    }
    ctx.lineWidth = 1;
    for (i = 0; i < pts.length; i++) {
      for (var j = i + 1; j < pts.length; j++) {
        var a = pts[i], b = pts[j];
        var ex = a.x - b.x, ey = a.y - b.y, e2 = ex * ex + ey * ey;
        if (e2 < LINK * LINK) {
          ctx.globalAlpha = (1 - Math.sqrt(e2) / LINK) * .22;
          ctx.strokeStyle = palette[a.c];
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for (i = 0; i < pts.length; i++) {
      ctx.globalAlpha = .55;
      ctx.fillStyle = palette[pts[i].c];
      ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, pts[i].r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
