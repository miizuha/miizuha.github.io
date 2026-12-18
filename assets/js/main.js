(function () {
  var root = document.documentElement;
  root.classList.add('js'); // đã gắn sớm trong <head>, giữ lại phòng khi thiếu

  /* ---- sáng / tối ---- */
  function isDark() {
    if (root.dataset.theme) return root.dataset.theme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      function apply() {
        root.dataset.theme = next;
        try { localStorage.setItem('theme', next); } catch (e) {}
      }
      // màn mới loang thành vòng tròn từ chính nút bấm
      if (!document.startViewTransition || reduced.matches) { apply(); return; }
      var r = toggle.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.classList.add('vt-theme');
      var vt = document.startViewTransition(apply);
      vt.ready.then(function () {
        root.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 520, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function () {});
      vt.finished.catch(function () {}).then(function () { root.classList.remove('vt-theme'); });
    });
  }

  /* ---- phần mở màn trang chủ: đánh dấu đã xem trong phiên ---- */
  if (document.querySelector('.intro')) {
    try { sessionStorage.setItem('intro-seen', '1'); } catch (e) {}
  }

  /* ---- mục lục: tô mục đang đọc, vạch quét khi nhảy tới ---- */
  var toc = document.querySelector('.page-toc');
  if (toc) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var heads = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    function setActive(id) {
      links.forEach(function (a) { a.classList.toggle('is-active', a === byId[id]); });
    }
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
      }, { rootMargin: '-20% 0px -70% 0px' });
      heads.forEach(function (h) { spy.observe(h); });
    }
    function arrive(id) {
      var h = document.getElementById(id);
      if (!h) return;
      h.classList.remove('arrive');
      void h.offsetWidth; // chạy lại hiệu ứng khi bấm lại cùng mục
      h.classList.add('arrive');
      setActive(id);
    }
    links.forEach(function (a) {
      a.addEventListener('click', function () { arrive(a.getAttribute('href').slice(1)); });
    });
    if (location.hash) arrive(location.hash.slice(1));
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
