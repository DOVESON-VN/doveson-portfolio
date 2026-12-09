/* DOVESON portfolio - showreel mở đầu (toàn màn hình, kiểu điện ảnh).
   Dữ liệu: data/hero.js + video.js + projects.js. Video phát nền từ Vimeo (không tải file lên GitHub). */
(function () {
  'use strict';
  var D = window.DOVESON || {}, H = D.hero || {}, doc = document;
  var root = doc.getElementById('top');
  if (!root || !root.classList.contains('reel')) return;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* ---------- dữ liệu ---------- */
  var videos = D.videos || [], projects = D.projects || [];
  var items = (H.items || []).map(function (it) {
    if (it.video) {
      var v = videos.filter(function (x) { return String(x.vimeoId) === String(it.video) || String(x.url).indexOf(it.video) >= 0; })[0];
      if (!v) { console.warn('[hero] Không thấy video', it.video, 'trong data/video.js'); return null; }
      return { kind: 'video', id: String(it.video), title: v.title, tags: [v.category, 'Film'], poster: v.thumb, start: +it.start || 0,
        dur: it.end ? Math.max(4, it.end - (+it.start || 0)) : (+H.interval || 7), ref: v };
    }
    var p = projects.filter(function (x) { return x.id === it.project; })[0];
    if (!p) { console.warn('[hero] Không thấy dự án', it.project, 'trong data/projects.js'); return null; }
    var focus = it.focus || (+p.h > +p.w ? '50% 30%' : '50% 50%');   /* ảnh dọc trên màn ngang: ưu tiên phần trên (mặt người) */
    return { kind: 'photo', id: p.id, title: p.title, tags: [p.category, 'Photography', p.year].filter(Boolean), poster: p.cover, focus: focus, dur: +H.interval || 7, ref: p };
  }).filter(Boolean);
  if (!items.length) return;

  /* ---------- khung ---------- */
  var total = items.length;
  /* video đầu tiên đã được index.html cho tải ngay từ đầu (iframe #reel-early) -> giữ nguyên, không tạo lại */
  var early = doc.getElementById('reel-early');
  if (early && (reduced || !(items[0].kind === 'video' && early.getAttribute('data-vimeo') === items[0].id))) { early.parentNode.removeChild(early); early = null; }
  Array.prototype.slice.call(root.children).forEach(function (n) { if (n !== early) root.removeChild(n); });
  root.insertAdjacentHTML('beforeend',
    '<h1 class="sr-only">DOVESON | Photography &amp; Videography</h1>' +
    '<div class="reel-media" aria-hidden="true">' + items.map(function (it, i) {
      var fs = it.focus ? ' style="object-position:' + esc(it.focus) + ';transform-origin:' + esc(it.focus) + '"' : '';
      return '<div class="reel-slide ' + it.kind + '" data-i="' + i + '"><img src="' + esc(it.poster) + '" alt="" decoding="async"' + fs +
        (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + '></div>';
    }).join('') + '</div>' +
    '<div class="reel-shade" aria-hidden="true"></div>' +
    '<div class="reel-ui">' +
      '<div class="reel-side">' +
        '<p class="reel-count"><span id="reel-n">01</span><span class="reel-of">' + pad(total) + '</span></p>' +
        '<ul class="reel-tags" id="reel-tags"></ul>' +
      '</div>' +
      '<div class="reel-title" aria-hidden="true"><div class="reel-track" id="reel-track"></div></div>' +
      '<p class="sr-only" aria-live="polite" id="reel-live"></p>' +
      '<div class="reel-foot">' +
        '<p class="reel-clock"><span class="dot" aria-hidden="true"></span><span id="reel-clock">--:--:--</span> GMT+7</p>' +
        '<ol class="reel-list" id="reel-list" aria-label="Selected work">' + items.map(function (it, i) {
          return '<li><button type="button" data-go="' + i + '"><span class="no">' + pad(i + 1) + '</span><span class="nm">' + esc(it.title) + '</span></button></li>';
        }).join('') + '</ol>' +
        '<div class="reel-ctrl">' +
          '<button type="button" class="reel-arrow" data-step="-1" aria-label="Previous project"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button>' +
          '<a class="reel-cta" id="reel-cta" href="#">View Project <span aria-hidden="true">&rarr;</span></a>' +
          '<button type="button" class="reel-arrow" data-step="1" aria-label="Next project"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button>' +
        '</div>' +
      '</div>' +
      '<div class="reel-bar" aria-hidden="true"><i id="reel-bar"></i></div>' +
    '</div>' +
    '<a class="reel-down" href="#photo" aria-label="Scroll to work"><span></span></a>');

  var $ = function (s) { return root.querySelector(s); };
  var slides = root.querySelectorAll('.reel-slide'), track = $('#reel-track'), bar = $('#reel-bar');
  var cur = -1, timer = 0, t0 = 0, left = 0, paused = false, onScreen = true;

  /* ---------- đồng hồ ---------- */
  function tick() {   /* giờ Việt Nam, đúng dù người xem ở múi giờ khác */
    var d = new Date(Date.now() + (new Date().getTimezoneOffset() + 420) * 60e3);
    $('#reel-clock').textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  tick(); setInterval(tick, 1000);

  /* ---------- video nền Vimeo ----------
     Hiện video ngay khi Vimeo báo đang phát (không chờ cố định). Video kế tiếp được tải sẵn (tạm dừng) để chuyển là chạy ngay. */
  var frames = {};
  function vcall(f, method, value) {
    try { f.contentWindow.postMessage(JSON.stringify(value === undefined ? { method: method } : { method: method, value: value }), 'https://player.vimeo.com'); } catch (e) {}
  }
  function listen(f) { vcall(f, 'addEventListener', 'play'); vcall(f, 'addEventListener', 'timeupdate'); }
  window.addEventListener('message', function (e) {
    if (!/^https:\/\/player\.vimeo\.com$/.test(e.origin)) return;
    var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!d || !d.event) return;
    Object.keys(frames).forEach(function (k) {
      var f = frames[k]; if (!f || f.contentWindow !== e.source) return;
      if (d.event === 'ready') listen(f);
      if (d.event === 'play' || d.event === 'timeupdate' || d.event === 'playProgress') {
        if (+k === cur) { f.classList.add('ready'); preloadNext(); }
        else if (!f._parked) { f._parked = true; vcall(f, 'pause'); }       /* video tải sẵn: dừng chờ tới lượt */
      }
    });
  });
  function vsrc(it) { return 'https://player.vimeo.com/video/' + it.id + '?background=1&muted=1&autopause=0&dnt=1' + (it.start ? '#t=' + it.start + 's' : ''); }
  function mountVideo(i) {
    var it = items[i];
    if (reduced || it.kind !== 'video') return;
    var f = frames[i];
    if (f) {   /* đã tải sẵn: quay về điểm bắt đầu và phát */
      f._parked = false; vcall(f, 'setCurrentTime', it.start || 0); vcall(f, 'play');
      if (i === cur) setTimeout(function () { f.classList.add('ready'); }, 120);
      return;
    }
    f = doc.createElement('iframe');
    f.src = vsrc(it); f.title = it.title; f.tabIndex = -1; f.setAttribute('allow', 'autoplay; fullscreen'); f.setAttribute('aria-hidden', 'true');
    f.addEventListener('load', function () { listen(f); setTimeout(function () { if (i === cur) f.classList.add('ready'); }, 2500); });
    slides[i].appendChild(f); frames[i] = f;
  }
  function preloadNext() {
    var n = (cur + 1) % total;
    if (!reduced && onScreen && items[n].kind === 'video' && !frames[n]) mountVideo(n);
  }
  function unmountVideo(i, now) {
    var f = frames[i]; if (!f) return;
    var drop = function () { if (i === cur || i === (cur + 1) % total) { f.classList.remove('ready'); return; } if (f.parentNode) f.parentNode.removeChild(f); delete frames[i]; };
    if (now) { if (f.parentNode) f.parentNode.removeChild(f); delete frames[i]; return; }
    setTimeout(drop, 1400);
  }
  if (early) {   /* đăng ký iframe tải sớm cho dự án 01 */
    early.classList.add('reel-early-on'); frames[0] = early; listen(early);
    early.addEventListener('load', function () { listen(early); setTimeout(function () { if (cur === 0) early.classList.add('ready'); }, 2500); });
  }

  /* ---------- chuyển dự án ---------- */
  function show(i) {
    i = (i + total) % total;
    if (i === cur) return;
    var prev = cur; cur = i;
    var it = items[i];
    if (early) early.classList.toggle('reel-early-on', i === 0 && frames[0] === early);
    slides.forEach(function (s, k) { s.classList.toggle('on', k === i); if (k === i) { var im = s.querySelector('img'); im.removeAttribute('loading'); } });
    if (prev >= 0) unmountVideo(prev);
    if (onScreen) mountVideo(i);
    $('#reel-n').textContent = pad(i + 1);
    $('#reel-tags').innerHTML = it.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var word = esc(it.title) + '<span class="sep" aria-hidden="true">&mdash;</span>';
    track.innerHTML = '<span>' + new Array(5).join(word) + '</span><span>' + new Array(5).join(word) + '</span>';
    track.classList.remove('in'); void track.offsetWidth; track.classList.add('in');
    root.querySelectorAll('[data-go]').forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    var cta = $('#reel-cta');
    cta.href = it.kind === 'photo' ? '#project/' + it.id : '#video';
    cta.setAttribute('aria-label', 'View project: ' + it.title);
    $('#reel-live').textContent = pad(i + 1) + ' / ' + pad(total) + ': ' + it.title;
    restart();
    var nx = slides[(i + 1) % total].querySelector('img'); if (nx) nx.removeAttribute('loading');   /* tải trước ảnh kế tiếp */
  }
  function restart() { left = items[cur].dur * 1000; run(); }
  function run() {
    clearTimeout(timer);
    bar.style.transition = 'none'; bar.style.transform = 'scaleX(' + (1 - left / (items[cur].dur * 1000)) + ')';
    if (reduced || paused || !onScreen || doc.hidden) return;
    void bar.offsetWidth;
    bar.style.transition = 'transform ' + left + 'ms linear'; bar.style.transform = 'scaleX(1)';
    t0 = Date.now();
    timer = setTimeout(function () { show(cur + 1); }, left);
  }
  function hold(on) {
    if (on === paused) return;
    if (on) { left = Math.max(0, left - (Date.now() - t0)); paused = true; clearTimeout(timer); bar.style.transition = 'none';
      bar.style.transform = 'scaleX(' + (1 - left / (items[cur].dur * 1000)) + ')'; }
    else { paused = false; run(); }
  }

  /* ---------- mở dự án ---------- */
  function open(e) {
    var it = items[cur];
    if (it.kind === 'video') {
      if (e) e.preventDefault();
      if (typeof window.DOVESON_PLAY === 'function') window.DOVESON_PLAY(it.ref);
      else location.hash = '#video';
    } /* ảnh: href="#project/<id>" -> app.js mở trang dự án */
  }
  $('#reel-cta').addEventListener('click', open);
  root.querySelector('.reel-media').addEventListener('click', function () { var a = $('#reel-cta'); if (items[cur].kind === 'video') open(); else location.hash = a.getAttribute('href'); });
  root.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]'), s = e.target.closest('[data-step]');
    if (g) show(+g.dataset.go); else if (s) show(cur + +s.dataset.step);
  });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { show(cur + 1); } else if (e.key === 'ArrowLeft') { show(cur - 1); }
  });
  /* dừng khi rê chuột lên danh sách / nút; vuốt trên điện thoại */
  var ui = root.querySelector('.reel-foot');
  ui.addEventListener('mouseenter', function () { hold(true); }); ui.addEventListener('mouseleave', function () { hold(false); });
  root.addEventListener('focusin', function () { hold(true); }); root.addEventListener('focusout', function () { hold(false); });
  var sx = 0, sy = 0;
  root.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* chỉ phát khi phần mở đầu đang hiện trên màn hình (tiết kiệm dữ liệu di động) */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      onScreen = en[0].isIntersecting;
      if (onScreen) { mountVideo(cur); run(); } else { hold(true); paused = false; if (frames[cur]) { vcall(frames[cur], 'pause'); frames[cur]._parked = true; } }
    }, { threshold: 0.15 }).observe(root);
  }
  doc.addEventListener('visibilitychange', function () { if (doc.hidden) hold(true); else hold(false); });

  show(0);
  requestAnimationFrame(function () { root.classList.add('ready'); });
})();
