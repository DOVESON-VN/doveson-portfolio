/* DOVESON portfolio - vanilla JS, no dependencies.
   Mọi nội dung đọc từ thư mục /data. Bạn không cần sửa file này. */
(function () {
  'use strict';

  var doc = document, html = doc.documentElement, body = doc.body;
  var D = window.DOVESON || {};
  var P = D.profile || {};
  var C = P.contact || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BASE_TITLE = doc.title;
  var DEF_RATIO = 1.5;

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function warn() { if (window.console) console.warn.apply(console, ['[DOVESON]'].concat([].slice.call(arguments))); }
  function visible(list) { return (list || []).filter(function (x) { return x && !x.hidden && x.status !== 'draft' && x.status !== 'pending'; }); }
  function url(s) { s = String(s || ''); return /%[0-9a-f]{2}/i.test(s) ? s : encodeURI(s); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }

  /* Mục chưa có nội dung thì ẩn cả mục lẫn link điều hướng, không hiện chữ "coming soon" */
  function hideSection(id) {
    var s = doc.getElementById(id);
    if (s) s.hidden = true;
    $$('a[href="#' + id + '"]').forEach(function (a) { a.hidden = true; });
  }

  var photos = visible(D.photos);
  var videos = visible(D.videos);
  var projects = visible(D.projects);
  var clients = visible(D.clients);

  /* Nguồn dữ liệu trung tâm là data/projects.js. Mỗi project tự thành một ô album trong PHOTO,
     và video khai báo trong project tự vào mục VIDEO. Không cần khai báo lặp ở photo.js / video.js. */
  var projectTiles = [];
  projects.forEach(function (p) {
    if (p.cover && p.tile !== false && !photos.some(function (ph) { return ph.project === p.id && ph.album; })) {
      projectTiles.push({ src: p.cover, thumb: p.thumb || '', w: p.w, h: p.h, title: p.title, category: p.category, alt: p.title + (p.category ? ' - ' + p.category : ''), project: p.id, album: true });
    }
    (p.videos || []).forEach(function (v) { if (v && !v.hidden && v.url) videos.push(Object.assign({ project: p.id }, v)); });
  });
  /* nhiều video cùng một project -> gộp thành 1 ô duy nhất trong mục VIDEO, bấm vào xem lần lượt */
  (function () {
    var by = {};
    videos.forEach(function (v) { if (v.project) (by[v.project] = by[v.project] || []).push(v); });
    var done = {};
    videos = videos.reduce(function (out, v) {
      var g = v.project && by[v.project];
      if (!g || g.length < 2) { out.push(v); return out; }
      if (done[v.project]) return out;
      done[v.project] = 1;
      var pr = find(projects, v.project);
      out.push(Object.assign({}, v, { title: pr ? pr.title : v.title, grp: g }));
      return out;
    }, []);
  })();
  photos = projectTiles.concat(photos); /* giữ đúng thứ tự project trong data/projects.js */
  /* tab DESIGN: các project gắn  design: "F&B" / "Real Estate"  (xem data/design.js) */
  var designs = projects.filter(function (p) { return p.design && p.cover; }).map(function (p) {
    return { src: p.cover, thumb: p.thumb || '', w: p.w, h: p.h, title: p.title, category: p.design, alt: p.title + ' - ' + p.design, project: p.id, album: true };
  });

  function clientName(ref) {
    if (!ref) return '';
    var c = find(D.clients || [], ref);
    return c ? c.name : ref;
  }

  /* scroll lock (supports stacked overlays) */
  var locks = 0;
  function lock(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    html.classList.toggle('lock', locks > 0);
  }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- reveal on scroll (stagger) ---------- */
  var io = null;
  if ('IntersectionObserver' in window && !reduced) {
    io = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.transitionDelay = Math.min(k++, 8) * 70 + 'ms';
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  }
  function reveal(nodes) {
    nodes.forEach(function (n) {
      if (io) io.observe(n); else n.classList.add('in');
    });
  }

  /* ---------- video url parsing ---------- */
  function parseVideo(u) {
    u = String(u || '').trim();
    if (!u) return null;
    var m = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);
    if (m) return { type: 'youtube', id: m[1] };
    if (/^[\w-]{11}$/.test(u)) return { type: 'youtube', id: u };
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
    if (m) return { type: 'vimeo', id: m[1], hash: m[2] || '' };
    if (/\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(u)) return { type: 'file', src: u };
    return null;
  }
  function videoThumb(v) {
    if (v.thumb) return v.thumb;
    var p = parseVideo(v.url);
    return p && p.type === 'youtube' ? 'https://img.youtube.com/vi/' + p.id + '/maxresdefault.jpg' : '';
  }
  var RATIOS = { landscape: 16 / 9, portrait: 9 / 16, square: 1 };
  var PLAY = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3.5v17l14-8.5z"/></svg></span>';

  /* ---------- profile / brand ---------- */
  function bindProfile() {
    var b = P.brand || {};
    var name = b.logoText || 'DOVESON';
    var logo = b.logoImage;
    $$('[data-brand]').forEach(function (n) {
      if (logo) {
        n.innerHTML = '<img src="' + esc(url(logo)) + '" alt="' + esc(name) + '" width="1998" height="375">';
        $('img', n).addEventListener('error', function () { warn('Không tìm thấy logo:', logo); n.textContent = name; });
      } else n.textContent = name;
    });
    if (b.subtitle) { if ($('#hero-sub')) $('#hero-sub').textContent = b.subtitle; $('#menu-sub').textContent = b.subtitle; }
    if (P.intro && $('#hero-intro')) $('#hero-intro').textContent = P.intro;

    if ($('#stack')) { /* hero cũ (ảnh xếp lớp); phần mở đầu mới dùng js/hero.js */
    /* heroImages: mỗi phần tử là một ô; ô có thể là 1 ảnh hoặc một danh sách ảnh sẽ tự xoay */
    var slots = (P.heroImages || []).map(function (s) { return (Array.isArray(s) ? s : [s]).filter(function (i) { return i && i.src; }); })
      .filter(function (s) { return s.length; }).slice(0, 3);
    var cls = ['a', 'b', 'c'];
    $('#stack').innerHTML = slots.map(function (list, i) {
      var speed = [0.025, -0.02, 0.04][i];
      return '<div class="fig fig-' + cls[i] + '" data-speed="' + speed + '"><div class="rise"><div class="frame">' + list.map(function (im, k) {
        return '<img src="' + esc(url(im.src)) + '" alt="' + esc(k === 0 ? (im.alt || '') : '') + '"' + (k === 0 ? ' fetchpriority="high"' : ' aria-hidden="true" loading="lazy"') + ' decoding="async">';
      }).join('') + '</div></div></div>';
    }).join('');
    /* ảnh đầu tiên của mỗi ô hiện sau khi trang vẽ xong để hiệu ứng zoom chậm chạy từ đầu */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { $$('#stack .frame').forEach(function (fr) { if (fr.firstElementChild) fr.firstElementChild.classList.add('on'); }); });
    });
    $$('#stack img').forEach(function (img) { img.addEventListener('error', function () { warn('Không tìm thấy ảnh hero:', img.getAttribute('src')); img.remove(); }); });
    /* xoay ảnh nhẹ nhàng; tắt khi người dùng chọn giảm chuyển động hoặc khi tab đang ẩn */
    if (!reduced) {
      $$('#stack .frame').forEach(function (fr, i) {
        if (fr.children.length < 2) return;
        var n = 0;
        setTimeout(function () {
          setInterval(function () {
            if (doc.hidden) return;
            var imgs = fr.children; if (imgs.length < 2) return;
            imgs[n % imgs.length].classList.remove('on');
            n++;
            var nx = imgs[n % imgs.length];
            nx.removeAttribute('loading'); nx.classList.add('on');
          }, 5500);
        }, 2200 + i * 1800);
      });
    }
    }

    $('#copy').textContent = P.copyright || ('© ' + new Date().getFullYear() + ' ' + name + '. All rights reserved.');
  }

  /* ---------- contact ---------- */
  /* ---------- icons (SVG nội tuyến, không tải thêm gì) ---------- */
  var IC = {
    mail: '<path d="M3 6.5h18v11H3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m3.5 7 8.5 6.5L20.5 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>',
    phone: '<path d="M6.6 3.5h2.7l1.3 3.6-1.7 1.3a11 11 0 0 0 5.7 5.7l1.3-1.7 3.6 1.3v2.7a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>',
    facebook: '<path d="M13.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.7 1.8-1.7h1.5V3.4S15.5 3.2 14.3 3.2c-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5V13h2.7v8z" fill="currentColor"/>',
    vimeo: '<path d="M21.5 7.3c-.1 2-1.5 4.7-4.2 8.2-2.8 3.6-5.1 5.4-7 5.4-1.2 0-2.2-1.1-3-3.3L5.5 12c-.4-2.2-.9-3.3-1.4-3.3-.1 0-.5.2-1.2.7L2 8.3c.8-.7 1.5-1.3 2.3-2 1-.9 1.9-1.4 2.4-1.4 1.3-.1 2.1.8 2.4 2.7.3 2.1.5 3.3.6 3.6.4 1.7.8 2.5 1.2 2.5.3 0 .8-.5 1.5-1.5.7-1 1.1-1.8 1.1-2.3.1-.9-.3-1.3-1.1-1.3-.4 0-.8.1-1.2.3.8-2.6 2.3-3.9 4.5-3.8 1.600 0 2.400 1.100 2.300 3.100z" fill="currentColor"/>',
    behance: '<path d="M3 6.5h5.2c1.900 0 3 1 3 2.600 0 1.100-.6 1.900-1.600 2.300 1.300.3 2.100 1.300 2.100 2.700 0 1.900-1.400 3.100-3.600 3.100H3zm2.300 4.100h2.300c.9 0 1.400-.4 1.400-1.100s-.5-1.100-1.400-1.100H5.300zm0 4.300h2.600c1 0 1.500-.5 1.500-1.300s-.5-1.300-1.500-1.300H5.300z" fill="currentColor"/><path d="M14 6.400h5.500v1.400H14zM16.800 10.300c-2.200 0-3.700 1.600-3.700 3.900s1.500 3.900 3.900 3.900c1.800 0 3-.8 3.500-2.300h-1.900c-.3.600-.8.900-1.600.9-1.100 0-1.800-.7-1.900-1.800h5.600c.2-2.700-1.200-4.600-3.900-4.600zm-1.800 3.200c.1-1 .8-1.600 1.800-1.600s1.600.6 1.700 1.600z" fill="currentColor"/>',
    zalo: '<path d="M12 3.500c-4.700 0-8.500 3.200-8.500 7.200 0 2.300 1.200 4.300 3.200 5.600L5.800 20l3.300-1.800c.9.200 1.900.3 2.900.3 4.700 0 8.500-3.200 8.500-7.200S16.700 3.500 12 3.500z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.600 8.800h3.300l-3.300 3.900h3.500M13.500 8.800v3.900M16.300 10.700a1.300 1.300 0 1 0 0 2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  function ico(name) { return '<svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' + (IC[name] || '') + '</svg>'; }
  function iconLink(href, name, label, cls, newTab) {
    return '<a class="btn btn-ico ' + (cls || '') + '" href="' + esc(href) + '"' + (newTab ? ' target="_blank" rel="noopener noreferrer"' : '') +
      ' aria-label="' + esc(label) + '" title="' + esc(label) + '">' + ico(name) + '</a>';
  }

  function ext(href, label, cls) {
    return '<a class="btn ' + (cls || '') + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>';
  }
  function handleLink(v, base) {
    v = String(v || '').trim();
    if (!v) return '';
    return /^https?:\/\//i.test(v) ? v : base + v.replace(/^@/, '');
  }
  function social(kind, v) {
    v = String(v || '').trim();
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    v = v.replace(/^@/, '');
    return (kind === 'instagram' ? 'https://instagram.com/' : 'https://facebook.com/') + v;
  }
  function zaloLink(v) {
    v = String(v || '').trim();
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    var d = v.replace(/\D/g, '');
    return d ? 'https://zalo.me/' + d : '';
  }
  function copyText(text) {
    function fallback() {
      var ta = doc.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = doc.execCommand('copy'); } catch (e) { /* ignore */ }
      body.removeChild(ta);
      toast(ok ? 'Email copied' : 'Press and hold to copy');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast('Email copied'); }, fallback);
    } else fallback();
  }

  function renderContact() {
    var email = String(C.email || '').trim();
    var phone = String(C.phone || '').trim();
    var zalo = zaloLink(C.zalo);
    var ig = social('instagram', C.instagram);
    var fb = social('facebook', C.facebook);
    var vimeo = handleLink(C.vimeo, 'https://vimeo.com/');
    var behance = handleLink(C.behance, 'https://www.behance.net/');
    var acts = '';
    if (email) acts += iconLink('mailto:' + email, 'mail', 'Email me', 'btn-solid');
    if (phone) acts += iconLink('tel:' + phone.replace(/[^\d+]/g, ''), 'phone', 'Call ' + phone);
    if (zalo) acts += iconLink(zalo, 'zalo', 'Zalo', '', true);
    if (ig) acts += iconLink(ig, 'instagram', 'Instagram', '', true);
    if (fb) acts += iconLink(fb, 'facebook', 'Facebook', '', true);
    if (vimeo) acts += iconLink(vimeo, 'vimeo', 'Vimeo', '', true);
    if (behance) acts += iconLink(behance, 'behance', 'Behance', '', true);
    if (email) acts += '<button class="btn btn-ico" type="button" id="copy-email" aria-label="Copy email" title="Copy email">' + ico('copy') + '</button>';
    $('#contact-actions').innerHTML = acts;

    var info = '';
    if (email) info += '<li>' + ico('mail') + '<a href="mailto:' + esc(email) + '">' + esc(email) + '</a></li>';
    if (phone) info += '<li>' + ico('phone') + '<a href="tel:' + esc(phone.replace(/[^\d+]/g, '')) + '">' + esc(phone) + '</a></li>';
    $('#contact-info').innerHTML = info;
    if (!acts) {
      $('#contact-info').remove();
      warn('Chưa điền thông tin liên hệ trong data/profile.js');
    }
    var cp = $('#copy-email');
    if (cp) cp.addEventListener('click', function () { copyText(email); });

    var s = '';
    if (ig) s += '<li><a href="' + esc(ig) + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">' + ico('instagram') + '</a></li>';
    if (fb) s += '<li><a href="' + esc(fb) + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">' + ico('facebook') + '</a></li>';
    if (vimeo) s += '<li><a href="' + esc(vimeo) + '" target="_blank" rel="noopener noreferrer" aria-label="Vimeo" title="Vimeo">' + ico('vimeo') + '</a></li>';
    if (behance) s += '<li><a href="' + esc(behance) + '" target="_blank" rel="noopener noreferrer" aria-label="Behance" title="Behance">' + ico('behance') + '</a></li>';
    if (zalo) s += '<li><a href="' + esc(zalo) + '" target="_blank" rel="noopener noreferrer" aria-label="Zalo" title="Zalo">' + ico('zalo') + '</a></li>';
    if (email) s += '<li><a href="mailto:' + esc(email) + '" aria-label="Email" title="Email">' + ico('mail') + '</a></li>';
    $('#foot-social').innerHTML = s;
  }

  /* ---------- about ---------- */
  function renderAbout() {
    var A = D.about, host = $('#about-body');
    if (!A || !host) { hideSection('about'); return; }
    var h = '';
    var cv = A.cv || {};
    if (cv.image) {
      h += '<div class="about-cv reveal"><a href="' + esc(url(cv.file || cv.image)) + '" target="_blank" rel="noopener" aria-label="Open CV in full size">' +
        '<img src="' + esc(url(cv.image)) + '" alt="CV of ' + esc(A.name || '') + '" width="1414" height="2000" loading="lazy" decoding="async"></a>' +
        (cv.file ? '<a class="textlink" href="' + esc(url(cv.file)) + '" download="CV-' + esc((A.name || 'DOVESON').replace(/\s+/g, '-')) + '.jpg">Download CV</a>' : '') + '</div>';
    }
    h += '<div class="about-text">';
    h += '<div class="about-intro reveal"><p class="about-role">' + esc(A.role || '') + '</p>' +
      (A.headline ? '<h3>' + esc(A.headline) + '</h3>' : '') +
      ((A.tags || []).length ? '<p class="about-tags">' + A.tags.map(esc).join('<span>/</span>') + '</p>' : '') +
      (A.summary ? '<p class="about-sum">' + esc(A.summary) + '</p>' : '') + '</div>';
    if ((A.expertise || []).length) h += '<div class="about-block reveal"><h4>Expertise</h4><ul class="chips">' + A.expertise.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    if ((A.tools || []).length) h += '<div class="about-block reveal"><h4>Tools</h4><ul class="chips">' + A.tools.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    if ((A.experience || []).length) h += '<div class="about-block reveal"><h4>Experience</h4><ol class="tl">' + A.experience.map(function (e) {
      return '<li><div class="tl-top"><b>' + esc(e.org || '') + '</b><time>' + esc(e.period || '') + '</time></div>' +
        (e.role ? '<i>' + esc(e.role) + '</i>' : '') + (e.text ? '<p>' + esc(e.text) + '</p>' : '') + '</li>';
    }).join('') + '</ol></div>';
    if ((A.education || []).length) h += '<div class="about-block reveal"><h4>Education</h4><ol class="tl">' + A.education.map(function (e) {
      return '<li><div class="tl-top"><b>' + esc(e.school || '') + '</b><time>' + esc(e.period || '') + '</time></div>' + (e.major ? '<i>' + esc(e.major) + '</i>' : '') + '</li>';
    }).join('') + '</ol></div>';
    h += '</div>';
    host.innerHTML = h;
    reveal($$('.reveal', host));
  }

  /* ---------- clients ---------- */
  function renderClients() {
    var host = $('#clients-list');
    if (!clients.length) { hideSection('clients'); return; }
    host.innerHTML = clients.map(function (c) {
      var name = esc(c.name || '');
      var inner = c.logo
        ? '<img src="' + esc(url(c.logo)) + '" alt="' + name + '" loading="lazy" decoding="async">'
        : '<span class="slot">' + name + '<br>Logo</span>';
      if (c.url && c.logo) inner = '<a href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + name + '">' + inner + '</a>';
      else if (c.url) inner = '<a href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>';
      return '<li class="client reveal' + (c.logo ? '' : ' is-slot') + '">' + inner + '</li>';
    }).join('');
    $$('.client img', host).forEach(function (img) {
      img.addEventListener('error', function () { warn('Không tìm thấy logo:', img.getAttribute('src')); img.closest('.client').style.display = 'none'; });
    });
    reveal($$('.client', host));
  }

  /* ---------- gallery (filter + justified grid) ---------- */
  function mountGallery(cfg) {
    var grid = $('#' + cfg.id + '-grid');
    var filt = $('#' + cfg.id + '-filters');
    if (!cfg.items.length) {
      hideSection(cfg.id);
      return;
    }
    var cats = (cfg.cats || []).slice();
    cfg.items.forEach(function (it) {
      if (it.category && cats.indexOf(it.category) < 0) { warn('Danh mục "' + it.category + '" chưa có trong danh sách categories:', it.title); cats.push(it.category); }
    });
    cats = cats.filter(function (c) { return cfg.items.some(function (it) { return it.category === c; }); });

    var cur = 'All', list = cfg.items;
    function paint() {
      list = cur === 'All' ? cfg.items : cfg.items.filter(function (it) { return it.category === cur; });
      grid.innerHTML = list.map(cfg.tile).join('');
      $$('.tile', grid).forEach(function (t) {
        var img = $('img', t);
        if (!img) return;
        function ok() {
          img.classList.add('ok');
          if (t.dataset.auto === '1' && img.naturalWidth && img.naturalHeight) t.style.setProperty('--r', (img.naturalWidth / img.naturalHeight).toFixed(4));
        }
        if (img.complete && img.naturalWidth) ok();
        else {
          img.addEventListener('load', ok);
          img.addEventListener('error', function () {
            if (cfg.onImgError && cfg.onImgError(img)) return;
            warn('Không tìm thấy ảnh:', img.getAttribute('src'));
            t.classList.add('broken');
          });
        }
      });
      reveal($$('.tile', grid).map(function (t) { t.classList.add('reveal'); return t; }));
    }
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]');
      if (b) cfg.open(list, +b.getAttribute('data-i'), b);
    });

    if (cats.length > 1) {
      filt.innerHTML = ['All'].concat(cats).map(function (c) {
        return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (c === 'All') + '">' + esc(c) + '</button>';
      }).join('');
      filt.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-c]');
        if (!b || b.getAttribute('data-c') === cur) return;
        cur = b.getAttribute('data-c');
        $$('button', filt).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        if (reduced) { paint(); return; }
        grid.classList.add('out');
        setTimeout(function () { paint(); requestAnimationFrame(function () { grid.classList.remove('out'); }); }, 280);
      });
    } else filt.style.display = 'none';
    paint();
  }

  /* bấm ô album: mở slide của cả project, ô lẻ: mở ảnh đó */
  function openAlbumTile(list, i, from) {
    var it = list[i];
    var album = it.album ? albumItems(projectOf(it.project)) : null;
    if (album && album.length > 1) openLightbox(album, 0, from);
    else openLightbox(list, i, from);
  }

  function photoTile(p, i) {
    var auto = !(p.w && p.h);
    var r = auto ? DEF_RATIO : p.w / p.h;
    var src = p.thumb || p.src;
    var album = p.album ? albumItems(projectOf(p.project)) : null;
    if (album) p = Object.assign({}, p, { title: projectOf(p.project).title || p.title }); /* tên album = tên project */
    var label = album && album.length > 1 ? esc(p.category || '') + '  ·  ' + album.length + ' photos' : esc(p.category || '');
    return '<figure class="tile" style="--r:' + r + '" data-auto="' + (auto ? 1 : 0) + '"><button class="tile-btn" type="button" data-i="' + i + '" aria-label="' + (album && album.length > 1 ? 'Open album: ' : 'Open photo: ') + esc(p.title || '') + '">' +
      '<img src="' + esc(url(src)) + '" alt="' + esc(p.alt || p.title || '') + '" loading="lazy" decoding="async">' +
      '<span class="cap"><b>' + esc(p.title || '') + '</b><i>' + label + '</i></span></button></figure>';
  }
  function videoTile(v, i) {
    var r = RATIOS[v.orientation] || RATIOS.landscape;
    var t = videoThumb(v);
    return '<figure class="tile" style="--r:' + r.toFixed(4) + '"><button class="tile-btn" type="button" data-i="' + i + '" aria-label="Play video: ' + esc(v.title || '') + '">' +
      (t ? '<img src="' + esc(url(t)) + '" alt="' + esc(v.title || '') + ' (video thumbnail)" loading="lazy" decoding="async">' : '') +
      PLAY + '<span class="cap"><b>' + esc(v.title || '') + '</b><i>' + esc(v.category || '') + (v.grp ? '  ·  ' + v.grp.length + ' videos' : '') + '</i></span></button></figure>';
  }

  /* ---------- focus trap ---------- */
  function trap(e, root) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href],button:not([disabled])', root).filter(function (n) { return n.offsetParent !== null || n === doc.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function openOverlay(el) { el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); lock(true); }
  function closeOverlay(el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); lock(false); }
  function isOpen(el) { return el.classList.contains('open'); }

  /* ---------- project link helper ---------- */
  function projectOf(ref) { return ref ? find(projects, ref) : null; }
  /* album = ảnh bìa + toàn bộ gallery của project, dùng cho slide */
  function albumItems(p) {
    if (!p) return null;
    var out = [];
    if (p.cover) out.push({ src: p.cover, alt: p.title, caption: '' });
    galleryItems(p).forEach(function (g) { if (g.src !== p.cover) out.push(g); });
    return out.map(function (g) {
      return { src: g.src, title: p.title, description: g.caption || '', alt: g.alt || g.caption || p.title, category: p.category, year: p.year, project: p.id };
    });
  }
  function setProjectLink(a, ref) {
    var p = projectOf(ref);
    if (!p) { a.hidden = true; return; }
    a.hidden = false;
    a.setAttribute('href', '#project/' + encodeURIComponent(p.id));
  }

  /* ---------- lightbox ---------- */
  var lb = { busy: false, el: $('#lightbox'), img: $('#lb-img'), list: [], i: 0, from: null };
  function lbShow(i, dir) {
    var n = lb.list.length;
    if (lb.busy) {   /* finish the running soak at once so every press counts */
      lb.busy = false;
      if (window.DOVESON_INK) DOVESON_INK.cancel();
      lb.img.classList.add('ok'); lb.img.src = url(lb.list[lb.i].src);
    }
    var prevI = lb.i;
    lb.i = (i + n) % n;
    var it = lb.list[lb.i];
    $('#lb-title').textContent = it.title || '';
    $('#lb-meta').textContent = [it.category, it.year].filter(Boolean).join('  ·  ');
    $('#lb-desc').textContent = it.description || '';
    $('#lb-count').textContent = (lb.i + 1) + ' / ' + n;
    setProjectLink($('#lb-project'), it.project);
    var multi = n > 1;
    $('#lb-prev').hidden = !multi; $('#lb-next').hidden = !multi;
    function plain() {
      lb.img.classList.remove('ok');
      lb.img.onload = function () { lb.img.classList.add('ok'); };
      lb.img.onerror = function () { warn('Không tìm thấy ảnh:', it.src); lb.img.classList.add('ok'); };
      lb.img.alt = it.alt || it.title || '';
      lb.img.src = url(it.src);
    }
    var fx = !reduced && dir && multi && prevI !== lb.i && isOpen(lb.el) && lb.img.classList.contains('ok') && window.DOVESON_INK;
    if (fx) {
      var btn = $(dir > 0 ? '#lb-next' : '#lb-prev'), r = btn.getBoundingClientRect();
      lb.busy = true; lb.img.alt = it.alt || it.title || '';
      var started = DOVESON_INK.swap(lb.img, url(it.src), { x: r.left + r.width / 2, y: r.top + r.height / 2 }, function (ok) {
        lb.busy = false;
        if (!ok) plain();
      });
      if (!started) { lb.busy = false; plain(); }
    } else plain();
    if (multi) { new Image().src = url(lb.list[(lb.i + 1) % n].src); new Image().src = url(lb.list[(lb.i - 1 + n) % n].src); }
  }
  function openLightbox(list, i, from) {
    lb.list = list; lb.from = from || doc.activeElement;
    if (window.DOVESON_INK) DOVESON_INK.cancel(); lb.busy = false; lb.i = -1;
    lbShow(i);
    openOverlay(lb.el);
    $('#lb-close').focus({ preventScroll: true });
  }
  function closeLightbox() {
    if (!isOpen(lb.el)) return;
    closeOverlay(lb.el);
    if (lb.from && lb.from.focus && doc.contains(lb.from)) lb.from.focus({ preventScroll: true });
  }
  function bindLightbox() {
    $('#lb-close').addEventListener('click', closeLightbox);
    $('#lb-prev').addEventListener('click', function () { lbShow(lb.i - 1, -1); });
    $('#lb-next').addEventListener('click', function () { lbShow(lb.i + 1, 1); });
    $('#lb-project').addEventListener('click', function () { closeLightbox(); closePlayer(); });
    $('#lb-stage').addEventListener('click', function (e) { if (e.target === this) closeLightbox(); });
    lb.el.addEventListener('keydown', function (e) { trap(e, lb.el); });
    var sx = 0, sy = 0, tracking = false;
    lb.el.addEventListener('touchstart', function (e) { if (e.touches.length !== 1) { tracking = false; return; } tracking = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.el.addEventListener('touchend', function (e) {
      if (!tracking) return; tracking = false;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) lbShow(lb.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- video player ---------- */
  var pl = { el: $('#player'), frame: $('#pl-frame'), from: null };
  function embedFor(p, title) {
    var ttl = esc(title || 'Video');
    if (p.type === 'youtube') return '<iframe src="https://www.youtube-nocookie.com/embed/' + p.id + '?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="' + ttl + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    if (p.type === 'vimeo') return '<iframe src="https://player.vimeo.com/video/' + p.id + '?autoplay=1' + (p.hash ? '&h=' + p.hash : '') + '" title="' + ttl + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    if (p.type === 'file') return '<video src="' + esc(p.src) + '" controls playsinline autoplay preload="none"></video>';
    return '';
  }
  function showVideo(v) {
    var p = parseVideo(v.url);
    pl.frame.className = 'pl-frame ' + (v.orientation || 'landscape');
    $('#pl-title').textContent = v.title || '';
    $('#pl-meta').textContent = v.category || '';
    setProjectLink($('#pl-project'), v.project);
    pl.frame.innerHTML = p ? embedFor(p, v.title)
      : '<div class="pl-msg"><b>No video link yet</b><span>' + (v.url ? 'This link is not a valid YouTube, Vimeo or .mp4 URL.' : 'Add a YouTube URL in data/video.js.') + '</span></div>';
  }
  function openPlayer(v, from) {
    pl.from = from || doc.activeElement;
    var list = $('#pl-list');
    if (v.grp && v.grp.length > 1) {
      list.innerHTML = v.grp.map(function (g, k) {
        var t = videoThumb(g);
        return '<button type="button" class="pl-item' + (k === 0 ? ' on' : '') + '" data-k="' + k + '" aria-label="Play: ' + esc(g.title || '') + '">' +
          (t ? '<img src="' + esc(url(t)) + '" alt="" loading="lazy">' : '') + '<span>' + esc(g.title || '') + '</span></button>';
      }).join('');
      list.hidden = false;
      pl.el.classList.add('has-list');
      list.onclick = function (e) {
        var b = e.target.closest('.pl-item'); if (!b) return;
        $$('.pl-item', list).forEach(function (n) { n.classList.toggle('on', n === b); });
        showVideo(v.grp[+b.getAttribute('data-k')]);
      };
      showVideo(v.grp[0]);
    } else {
      list.hidden = true; list.innerHTML = '';
      pl.el.classList.remove('has-list');
      showVideo(v);
    }
    openOverlay(pl.el);
    $('#pl-close').focus({ preventScroll: true });
  }
  function closePlayer() {
    if (!isOpen(pl.el)) return;
    closeOverlay(pl.el);
    pl.frame.innerHTML = ''; /* stops playback & releases the video */
    if (pl.from && pl.from.focus && doc.contains(pl.from)) pl.from.focus({ preventScroll: true });
  }
  function bindPlayer() {
    window.DOVESON_PLAY = function (v) { openPlayer(v); };   /* dùng cho phần mở đầu (js/hero.js) */
    $('#pl-close').addEventListener('click', closePlayer);
    pl.el.addEventListener('click', function (e) { if (e.target === pl.el || e.target.classList.contains('pl-wrap')) closePlayer(); });
    $('#pl-project').addEventListener('click', function () { closePlayer(); });
    pl.el.addEventListener('keydown', function (e) { trap(e, pl.el); });
  }

  /* ---------- project detail ---------- */
  var pj = { el: $('#project'), body: $('#proj-body'), scroll: $('#proj-scroll'), id: null, savedY: null, viaClick: false, from: null };

  function galleryItems(p) {
    return (p.gallery || []).map(function (g) {
      return typeof g === 'string' ? { src: g } : g;
    }).filter(function (g) { return g && g.src; });
  }
  function renderProject(p, idx) {
    var cn = clientName(p.client);
    var meta = '';
    if (cn) meta += '<div><dt>Client</dt><dd>' + esc(cn) + '</dd></div>';
    if (p.category) meta += '<div><dt>Category</dt><dd>' + esc(p.category) + '</dd></div>';
    if (p.year) meta += '<div><dt>Year</dt><dd>' + esc(p.year) + '</dd></div>';
    if (p.location) meta += '<div><dt>Location</dt><dd>' + esc(p.location) + '</dd></div>';
    if (p.behance) meta += '<div><dt>Behance</dt><dd><a class="textlink" href="' + esc(p.behance) + '" target="_blank" rel="noopener noreferrer">View project &nearr;</a></dd></div>';

    var g = galleryItems(p);
    var vid = parseVideo(p.video);
    var h = '<header class="proj-head"><div class="ph-main"><p class="eyebrow">' + esc(p.category || 'Project') + '</p><h2>' + esc(p.title || '') + '</h2>' +
      (p.description ? '<p class="proj-desc">' + esc(p.description) + '</p>' : '') + '</div>' +
      (meta ? '<dl class="proj-meta">' + meta + '</dl>' : '') + '</header>';
    if (p.cover) h += '<div class="proj-cover"><img src="' + esc(url(p.cover)) + '" alt="' + esc(p.title || '') + '" decoding="async"></div>';
    if (vid) {
      var vt = p.videoThumb || (vid.type === 'youtube' ? 'https://img.youtube.com/vi/' + vid.id + '/maxresdefault.jpg' : p.cover || '');
      h += '<button type="button" class="proj-video ' + esc(p.videoOrientation || 'landscape') + '" id="proj-play" aria-label="Play video: ' + esc(p.title || '') + '">' +
        (vt ? '<img src="' + esc(url(vt)) + '" alt="" loading="lazy" decoding="async">' : '') + PLAY + '</button>';
    }
    if (g.length) {
      h += '<div class="pgal">' + g.map(function (it, n) {
        return '<figure class="pg land reveal" data-n="' + n + '"><img src="' + esc(url(it.src)) + '"' + (it.thumb ? ' srcset="' + esc(url(it.thumb)) + ' 800w, ' + esc(url(it.src)) + ' ' + (it.w || 2000) + 'w" sizes="(min-width:800px) 45vw, 92vw"' : '') + ' alt="' + esc(it.alt || it.caption || p.title || '') + '" loading="lazy" decoding="async"></figure>';
      }).join('') + '</div>';
    }
    var n = projects.length;
    if (n > 1) {
      var pv = projects[(idx - 1 + n) % n], nx = projects[(idx + 1) % n];
      h += '<nav class="proj-nav" aria-label="Project navigation"><a class="pv" href="#project/' + encodeURIComponent(pv.id) + '" data-nav><small>&larr; Previous Project</small><b>' + esc(pv.title) + '</b></a>' +
        '<a class="nx" href="#project/' + encodeURIComponent(nx.id) + '" data-nav><small>Next Project &rarr;</small><b>' + esc(nx.title) + '</b></a></nav>';
    }
    pj.body.innerHTML = h;

    /* gallery layout from each image's real ratio (no cropping) */
    var portIdx = 0;
    $$('.pg', pj.body).forEach(function (fig) {
      var img = $('img', fig);
      function layout() {
        if (fig.dataset.done || !img.naturalWidth) return;
        fig.dataset.done = '1';
        var r = img.naturalWidth / img.naturalHeight;
        if (r < 0.95) {
          fig.classList.remove('land'); fig.classList.add('port');
          fig.classList.add(portIdx++ % 2 === 0 ? 'left' : 'right');
        } else if (r < 1.15) { fig.classList.add('shift'); }
      }
      img.addEventListener('load', layout);
      img.addEventListener('error', function () { warn('Không tìm thấy ảnh:', img.getAttribute('src')); fig.style.display = 'none'; });
      if (img.complete) layout();
      fig.addEventListener('click', function () {
        var items = g.map(function (it) { return { src: it.src, title: p.title, description: it.caption || '', alt: it.alt || it.caption || p.title, category: p.category, year: p.year }; });
        openLightbox(items, +fig.dataset.n, fig);
      });
    });
    reveal($$('.pg', pj.body));
    var play = $('#proj-play');
    if (play) play.addEventListener('click', function () {
      openPlayer({ title: p.title, category: p.category, url: p.video, orientation: p.videoOrientation || 'landscape' }, play);
    });
    $$('[data-nav]', pj.body).forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); location.replace(a.getAttribute('href')); });
    });
    var im = $('.proj-cover img', pj.body);
    if (im) im.addEventListener('error', function () { warn('Không tìm thấy ảnh bìa:', im.getAttribute('src')); im.parentNode.style.display = 'none'; });
  }

  function openProject(id) {
    var idx = -1;
    projects.forEach(function (p, i) { if (p.id === id) idx = i; });
    if (idx < 0) { warn('Không tìm thấy project:', id); history.replaceState(null, '', location.pathname + location.search + '#photo'); return; }
    var wasOpen = isOpen(pj.el);
    if (!wasOpen) { pj.savedY = pj.viaClick ? window.scrollY : null; pj.from = doc.activeElement; }
    pj.id = id;
    renderProject(projects[idx], idx);
    pj.scroll.scrollTop = 0;
    if (!window.DOVESON_OPEN_PROJECT) doc.title = projects[idx].title + ' | ' + BASE_TITLE;
    if (!wasOpen) openOverlay(pj.el);
    $('#proj-back').focus({ preventScroll: true });
  }
  function hideProject() {
    if (!isOpen(pj.el)) return;
    closeOverlay(pj.el);
    pj.id = null;
    doc.title = BASE_TITLE;
    if (pj.savedY != null) {
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, pj.savedY);
      html.style.scrollBehavior = '';
    }
    pj.viaClick = false;
  }
  function backToPortfolio() {
    if (window.DOVESON_OPEN_PROJECT) location.href = doc.baseURI + '#photo'; /* trang tĩnh /p/<id>/ -> về trang chủ */
    else if (pj.savedY != null && history.length > 1) history.back();
    else location.hash = '#photo';
  }
  function route() {
    var m = location.hash.match(/^#project\/(.+)$/);
    if (m) openProject(decodeURIComponent(m[1]));
    else hideProject();
  }
  function bindProject() {
    $('#proj-back').addEventListener('click', backToPortfolio);
    $('#proj-close').addEventListener('click', backToPortfolio);
    pj.el.addEventListener('keydown', function (e) { trap(e, pj.el); });
    /* mark navigations that come from a click inside the page */
    doc.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#project/"]');
      if (a && !isOpen(pj.el)) pj.viaClick = true;
    }, true);
    window.addEventListener('hashchange', route);
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }

  /* ---------- header, menu, scroll spy, parallax ---------- */
  function bindChrome() {
    var header = $('#header'), menu = $('#menu'), burger = $('#burger');
    var navLinks = $$('.nav a');
    function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
    onScroll();

    function setMenu(on) {
      menu.classList.toggle('open', on);
      menu.setAttribute('aria-hidden', !on);
      burger.setAttribute('aria-expanded', on);
      burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
      if (on !== menu._on) { lock(on); menu._on = on; }
    }
    menu._on = false;
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.matchMedia('(min-width:860px)').addEventListener && window.matchMedia('(min-width:860px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });
    bindChrome.closeMenu = function () { if (menu.classList.contains('open')) { setMenu(false); return true; } return false; };

    /* scroll spy */
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          navLinks.forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false'); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['photo', 'video', 'design', 'about', 'clients', 'contact'].forEach(function (id) { var s = doc.getElementById(id); if (s) spy.observe(s); });
      var heroSpy = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) navLinks.forEach(function (a) { a.setAttribute('aria-current', 'false'); });
      }, { rootMargin: '-40% 0px -50% 0px' });
      heroSpy.observe($('#top'));
    }

    /* parallax (subtle) */
    var px = $$('[data-speed]');
    var ticking = false;
    function frame() {
      ticking = false;
      onScroll();
      if (reduced || !px.length) return;
      var vh = window.innerHeight;
      px.forEach(function (n) {
        var r = n.parentNode.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) return;
        var off = (r.top + r.height / 2 - vh / 2) * -(+n.dataset.speed);
        n.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0)';
      });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    window.addEventListener('resize', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } });
    frame();
  }

  /* ---------- keyboard ---------- */
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (isOpen(pl.el)) closePlayer();
      else if (isOpen(lb.el)) closeLightbox();
      else if (bindChrome.closeMenu && bindChrome.closeMenu()) { /* menu closed */ }
      else if (isOpen(pj.el)) backToPortfolio();
    } else if (isOpen(lb.el) && !isOpen(pl.el)) {
      if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(lb.i + 1, 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(lb.i - 1, -1); }
    }
  });

  /* ---------- loader ---------- */
  function finishLoader() {
    var l = $('#loader');
    if (!l || l.classList.contains('done')) return;
    l.classList.add('done');
    body.classList.add('loaded');
    setTimeout(function () { if (l.parentNode) l.parentNode.removeChild(l); }, 1000);
  }

  /* ---------- init ---------- */
  function safe(fn, name) { try { fn(); } catch (err) { warn('Lỗi ở phần "' + name + '":', err); } }

  safe(bindProfile, 'profile');
  safe(renderAbout, 'about');
  safe(renderContact, 'contact');
  safe(renderClients, 'clients');
  safe(function () {
    mountGallery({
      id: 'photo', items: photos, cats: D.photoCategories, tile: photoTile, open: openAlbumTile
    });
  }, 'photo');
  safe(function () {
    mountGallery({
      id: 'video', items: videos, cats: D.videoCategories, tile: videoTile, open: function (list, i, from) { openPlayer(list[i], from); },
      onImgError: function (img) {
        var m = img.src.match(/vi\/([\w-]{11})\/maxresdefault\.jpg/);
        if (m) { img.src = 'https://img.youtube.com/vi/' + m[1] + '/hqdefault.jpg'; return true; }
        return false;
      }
    });
  }, 'video');
  safe(function () {
    var be = handleLink(C.behance, 'https://www.behance.net/');
    var cta = $('#design-cta');
    if (designs.length) mountGallery({ id: 'design', items: designs, cats: D.designCategories, tile: photoTile, open: openAlbumTile });
    else {
      $('#design-filters').style.display = 'none';
      $('#design-grid').innerHTML = '<p class="empty">Real Estate and F&amp;B design projects are being added.' + (be ? ' The full portfolio is on Behance.' : '') + '</p>';
      if (!be) hideSection('design');
    }
    if (be) { cta.innerHTML = '<a class="btn" href="' + esc(be) + '" target="_blank" rel="noopener noreferrer" aria-label="View more projects on Behance"><span class="btn-in">' + ico('behance') + 'View more projects on Behance</span></a>'; cta.hidden = false; }
  }, 'design');
  safe(bindLightbox, 'lightbox');
  safe(bindPlayer, 'player');
  safe(bindProject, 'project');
  safe(bindChrome, 'chrome');
  reveal($$('.sec-head, .contact .reveal, .sec .reveal').filter(function (n, i, a) { return a.indexOf(n) === i && !n.classList.contains('tile') && !n.classList.contains('client') && !n.classList.contains('pg'); }));
  if (window.DOVESON_OPEN_PROJECT) safe(function () { openProject(window.DOVESON_OPEN_PROJECT); }, 'project page');
  else if (location.hash.indexOf('#project/') === 0) safe(route, 'route');

  var started = Date.now();
  function ready() { setTimeout(finishLoader, Math.max(0, 450 - (Date.now() - started))); }
  ready(); /* không chờ tải hết ảnh: loading chỉ kéo dài tối thiểu ~0,45 giây */
  setTimeout(finishLoader, 2500);
  /* cài như app trên điện thoại: đăng ký service worker (chỉ chạy trên https hoặc localhost) */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* bỏ qua */ }); });
  }
  setTimeout(function () { html.classList.add('reveal-all'); }, 6000); /* failsafe */
})();


/* ---- Visitor counter: tries abacus, then counterapi (both free, no sign-up). Counts once per browser per day; hidden unless a real number comes back. ---- */
(function () {
  var el = document.getElementById('visits'); if (!el) return;
  var NS = 'doveson-portfolio-site';
  var d = new Date(), day = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  var seen = false; try { seen = localStorage.getItem('dv-visit2') === day; } catch (e) {}
  var svc = [
    { u: function (k) { return 'https://abacus.jasoncameron.dev/' + (seen ? 'get' : 'hit') + '/' + NS + '/' + k; }, n: function (o) { return o.value; } },
    { u: function (k) { return 'https://api.counterapi.dev/v1/' + NS + '/' + k + (seen ? '' : '/up'); }, n: function (o) { return o.count; } }
  ];
  function ask(s, k) {
    return fetch(s.u(k)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) {
      var n = Number(s.n(o)); if (!isFinite(n) || n < 1 && !seen) throw 0; return Math.max(n, 0);
    });
  }
  function both(i) {
    if (i >= svc.length) return Promise.reject();
    return Promise.all([ask(svc[i], 'total'), ask(svc[i], 'd-' + day)]).catch(function () { return both(i + 1); });
  }
  both(0).then(function (v) {
    try { localStorage.setItem('dv-visit2', day); } catch (e) {}
    var f = function (n) { return n.toLocaleString('en-US'); };
    el.innerHTML = '<span>Total visits <b>' + f(v[0]) + '</b></span><span>Today <b>' + f(v[1]) + '</b></span>';
    el.hidden = false;
  }).catch(function () {});
})();
