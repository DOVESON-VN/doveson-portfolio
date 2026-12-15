/* About hero with the "unmask" trail. Built into #mh. Needs css/mons.css. */
(function () {
  'use strict';
  var host = document.getElementById('mh');
  if (!host) return;
  var A = (window.DOVESON && DOVESON.about) || {};
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SRC = function (u) { return 'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(u) + '&w=2048&q=85'; };
  var URL_A = SRC('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261121_020044_2a50481c-2879-4750-9ba5-f6e6e1c4237e.png');
  var URL_B = SRC('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261121_020045_d3d98f0d-73d5-4c45-b4eb-72294778af75.png');
  var WORD = 'DOVESON', FW = 1440, FH = 900;
  var role = A.role || 'Multimedia Designer';

  var PIECES = [
    { n: 'Photography', t: 'PHOTOGRAPHY', s: ['Food, event & portrait photography', 'Photo retouching in Photoshop & Lightroom', 'Capture One colour grading'],
      hit: function (x, y) { return x >= 592 && x <= 818 && y >= 200 && y <= 300; } },
    { n: 'Brand', t: 'BRAND & GRAPHIC', s: ['Brand imagery & campaign design', 'Illustrator · InDesign · Photoshop', 'Brand Creative Specialist, 10/2025 – now'],
      hit: function (x, y) { return x >= 624 && x <= 792 && y >= 300 && y <= 420; } },
    { n: 'Concept', t: 'CONCEPT', s: ['Concept development', 'From the first idea to production', '13+ years in multimedia design'],
      hit: function (x, y) { var a = (x - 705) / 150, b = (y - 235) / 180; return a * a + b * b <= 1; } },
    { n: 'E-learning', t: 'E-LEARNING', s: ['E-learning design', 'TopenLand · TTC Group', 'Graphic communication materials'],
      hit: function (x, y) { return (x >= 585 && x <= 915 && y >= 590 && y <= 900) || (x >= 505 && x <= 640 && y >= 470 && y <= 640); } },
    { n: 'Video', t: 'VIDEO & MOTION', s: ['Videography & editing', 'Premiere Pro · After Effects · DaVinci Resolve', 'Event, advertising & animation video'],
      hit: function (x, y) { if (y <= 420 || x < 270 || x > 1125) return false; var a = (x - 697) / 440, b = (y - 930) / 520; return a * a + b * b <= 1; } }
  ];

  /* ---------- contour texture (marching squares over value noise) ---------- */
  function contours() {
    function h(x, y) { var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); }
    function vn(x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      xf = xf * xf * (3 - 2 * xf); yf = yf * yf * (3 - 2 * yf);
      var a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
      return (a + (b - a) * xf) + ((c + (d - c) * xf) - (a + (b - a) * xf)) * yf;
    }
    function f(x, y) { return vn(x / 260, y / 260) * .65 + vn(x / 120 + 9.3, y / 120 + 4.1) * .25 + vn(x / 55 + 2.7, y / 55 + 7.9) * .10; }
    var G = 12, nx = Math.ceil(FW / G) + 1, ny = Math.ceil(FH / G) + 1, F = [], i, j;
    for (j = 0; j < ny; j++) { F[j] = []; for (i = 0; i < nx; i++) F[j][i] = f(i * G, j * G); }
    var d = ['', '', '', ''];
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function seg(x1, y1, x2, y2) {
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = Math.abs(mx - FW / 2) / (FW / 2), dy = Math.abs(my - FH / 2) / (FH / 2);
      var w = clamp((Math.max(dx * 1.05, dy * .6) - .35) / .5);
      if (w <= .05) return;
      var g = Math.min(3, Math.floor(w * 4));
      d[g] += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    }
    for (var lv = .30; lv <= .8001; lv += .03) {
      for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
        var a = F[j][i], b = F[j][i + 1], c = F[j + 1][i + 1], dd = F[j + 1][i];
        var idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (dd > lv ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        var x0 = i * G, y0 = j * G;
        var T = [x0 + G * (lv - a) / (b - a), y0], R = [x0 + G, y0 + G * (lv - b) / (c - b)],
            B = [x0 + G * (lv - dd) / (c - dd), y0 + G], L = [x0, y0 + G * (lv - a) / (dd - a)];
        var S = {
          1: [L, B], 2: [B, R], 3: [L, R], 4: [T, R], 5: [T, L, B, R], 6: [T, B], 7: [T, L],
          8: [T, L], 9: [T, B], 10: [T, R, L, B], 11: [T, R], 12: [L, R], 13: [B, R], 14: [L, B]
        }[idx];
        for (var q = 0; q < S.length; q += 2) seg(S[q][0], S[q][1], S[q + 1][0], S[q + 1][1]);
      }
    }
    var op = [.18, .36, .55, .75], s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none" stroke="#9AA0A6" stroke-width="1" stroke-linecap="round">';
    for (var g = 0; g < 4; g++) if (d[g]) s += '<path stroke-opacity="' + op[g] + '" d="' + d[g] + '"/>';
    return s + '</svg>';
  }

  /* ---------- markup ---------- */
  var letters = WORD.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('');
  var slices = '';
  for (var si = 0; si < 6; si++) slices += '<span class="mh-slice" aria-hidden="true" style="clip-path:inset(' + (si * 100 / 6).toFixed(3) + '% 0 ' + (100 - (si + 1) * 100 / 6).toFixed(3) + '% 0)">' + WORD + '</span>';
  var strips = '';
  for (var li = 0; li < 10; li++) strips += '<i style="top:' + (li * 10) + '%;height:10.2%"></i>';
  var ldWord = 'DOVESON'.split('').map(function (c, n) { return '<span data-c="' + c + '" style="animation-delay:' + (40 + n * 70) + 'ms">' + c + '</span>'; }).join('');

  host.classList.toggle('reduced', RM);
  host.setAttribute('role', 'img');
  host.setAttribute('aria-label', 'Portrait hero. Hover to reveal the face behind the visor and mask.');
  host.innerHTML =
    '<div class="mh-tex mh-rv" id="mhTex">' + contours() + '</div>' +
    '<div class="mh-frame" id="mhFrame">' +
      '<svg class="mh-chev mh-tr mh-rv" id="mhChevTR" viewBox="0 0 1440 900" aria-hidden="true"><polygon points="560,-400 723,-400 1515,195 1352,195"/></svg>' +
      '<svg class="mh-chev mh-l mh-rv" id="mhChevL" viewBox="0 0 1440 900" aria-hidden="true"><polygon points="-54,462 101,462 281,642 281,660 -60,926 -60,792 134,636"/></svg>' +
      '<div class="mh-wm mh-rv" id="mhWm" aria-hidden="true"><span class="mh-band" id="mhBand">' + letters + '</span>' + slices +
        '<span class="mh-glass mh-g1 mh-rv" id="mhG1"></span><span class="mh-glass mh-g2 mh-rv" id="mhG2"></span></div>' +
      '<div class="mh-model mh-rv" id="mhModel"><img id="mhImg" alt="Portrait of the designer in a hooded rain shell, smoked visor and face mask" width="2048" height="1360" crossorigin="anonymous" decoding="async"><canvas id="mhGl" aria-hidden="true"></canvas></div>' +
      '<svg class="mh-deco mh-rv" id="mhDeco" viewBox="0 0 1440 900" aria-hidden="true">' +
        '<g class="mh-lead" id="mhLead"><path d="M403 411H447L527 448" stroke-opacity=".75"/><path d="M430 465H462L498 486" stroke-opacity=".75"/></g>' +
        '<path d="M282 626L462 497" stroke-opacity=".55"/>' +
        [[265, 83], [980, 433], [1188, 578]].map(function (p) { return '<g stroke-opacity=".8" stroke-width="1.2"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="7"/><path d="M' + (p[0] - 13) + ' ' + p[1] + 'H' + (p[0] + 13) + 'M' + p[0] + ' ' + (p[1] - 13) + 'V' + (p[1] + 13) + '"/></g>'; }).join('') +
      '</svg>' +
      '<div class="mh-tags mh-rv" id="mhTags" aria-hidden="true"><div class="mh-tagbox" id="mhTagbox">' +
        '<span class="mh-tag" style="left:288px;top:401px">TRK 01 / PHOTO</span><span class="mh-tag" style="left:262px;top:455px">TRK 02 / VIDEO + DESIGN</span>' +
        '<i class="mh-br mh-tl" style="left:281px;top:393px"></i><i class="mh-br mh-tl" style="left:255px;top:447px"></i><i class="mh-br mh-brr" style="left:396px;top:419px"></i><i class="mh-br mh-brr" style="left:423px;top:473px"></i>' +
      '</div></div>' +
    '</div>' +
    '<div class="mh-card mh-rv" id="mhCard"><p class="mh-eyebrow">' + role + '</p><h3>Create. Capture.<br>Edit. Inspire.</h3>' +
      '<svg class="mh-xh" viewBox="0 0 24 24" fill="none" stroke="#111012" stroke-width="1.2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v6M12 17v6M1 12h6M17 12h6"/></svg></div>' +
    '<div class="mh-hint mh-rv" id="mhHint"><p>Hover to unmask<br>click a piece to view</p><p>Scroll ↓</p></div>' +
    '<div class="mh-ld" id="mhLd"><div>' + strips + '</div><div class="mh-w">' + ldWord + '</div><div class="mh-bar"></div></div>';

  var $ = function (id) { return document.getElementById(id); };
  var frame = $('mhFrame'), wm = $('mhWm'), band = $('mhBand'), img = $('mhImg'), model = $('mhModel'), canvas = $('mhGl'), ld = $('mhLd');
  var tip = document.createElement('div'), spec = document.createElement('div');
  tip.className = 'mh-tip'; tip.setAttribute('aria-hidden', 'true'); spec.className = 'mh-spec'; spec.setAttribute('role', 'dialog');
  document.body.appendChild(tip); document.body.appendChild(spec);

  /* ---------- fit ---------- */
  var S = 1, FX = 0, FY = 0, K = 1, W = 0, H = 0, tier = 'l', BASE_FS = 326, wmFs = 326;
  function measureWord() {
    var t = document.createElement('span');
    t.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:900 100px/1 "Archivo X","Archivo",Impact,sans-serif;letter-spacing:-.012em';
    t.textContent = WORD; host.appendChild(t); var w = t.getBoundingClientRect().width; host.removeChild(t);
    return w / 100; /* width in em */
  }
  var wordEm = 4;
  function layoutWordmark(winL, winR, narrow) {
    /* font so the word's ink is 1280 frame px wide on the desktop frame */
    BASE_FS = 1280 / (wordEm - .02);
    var fs = BASE_FS, left;
    if (narrow) {
      var avail = winR - winL - 40;
      fs = BASE_FS * Math.min(1, avail / 1280);
      left = (winL + winR) / 2 - (wordEm - .02) * fs / 2 - .0755 * fs;
    } else left = 95 - .0755 * fs;
    wmFs = fs;
    wm.style.fontSize = fs.toFixed(2) + 'px';
    wm.style.left = left.toFixed(1) + 'px';
    wm.style.top = (131 - .107 * fs).toFixed(1) + 'px';
    var sp = band.children, first = sp[0], last = sp[sp.length - 1], em = fs;
    var g1 = $('mhG1'), g2 = $('mhG2');
    g1.style.cssText = 'left:' + (first.offsetLeft / em + .07) + 'em;top:.626em;width:1.03em;height:.26em';
    g2.style.cssText = 'left:' + (last.offsetLeft / em - .02) + 'em;top:.574em;width:' + (last.offsetWidth / em * .98) + 'em;height:.49em';
  }
  function fit() {
    W = host.clientWidth; H = host.clientHeight; if (!W || !H) return;
    var asp = W / H, card = $('mhCard'), hint = $('mhHint');
    host.classList.remove('t-l', 't-s', 't-p'); card.style.top = hint.style.top = '';
    var colR = 0, winL = 0, narrow = false;
    if (asp >= 1.05 && H >= 560) {
      tier = 'l'; S = W / FW; FX = 0; FY = asp > 1.6 ? 0 : H - FH * S; K = Math.min(W / FW, H / FH);
    } else if (asp >= 1.05) {
      tier = 's'; S = H / FH; FX = .64 * W - 700 * S; FY = 0; K = S;
      var colw = Math.max(190, Math.min(330, FX + 300 * S - 32)); host.style.setProperty('--colw', colw + 'px'); colR = 16 + colw; narrow = true;
    } else {
      tier = 'p'; K = Math.min(1, W / 900); host.classList.add('t-p');
      host.style.setProperty('--k', K);
      var ch = card.offsetHeight, hh = hint.offsetHeight;
      hint.style.top = (64 + ch + 10) + 'px';
      var stackBottom = 64 + ch + 10 + hh + 12;
      S = Math.min(W / 420, (H - stackBottom) / 780, W / 900 * 1.9); if (S < .12) S = .12;
      FX = W / 2 - 705 * S; FY = H - FH * S; narrow = true;
    }
    host.classList.add('t-' + tier);
    host.style.setProperty('--k', K); host.style.setProperty('--s', S);
    host.style.setProperty('--fx', FX + 'px'); host.style.setProperty('--fy', FY + 'px');
    var wlF = (colR - FX) / S, wrF = (W - FX) / S;
    layoutWordmark(narrow ? wlF : 0, narrow ? wrF : FW, narrow);
    host.style.setProperty('--clx', narrow ? (-FX / S) + 'px' : '0px');
    host.style.setProperty('--crx', narrow ? Math.max(0, wrF - FW) + 'px' : '0px');
    host.style.setProperty('--tagx', (narrow ? Math.max(0, wlF + 16 / S - 255) : 0) + 'px');
    host.classList.toggle('hide-tags', (tier === 'p' && W < 640) || (tier === 's' && W < 700));
    if (gl) sizeGL();
  }

  /* ---------- WebGL + trail ---------- */
  var gl = null, glReady = false, texA, texB, texT, prog, uT, tc = document.createElement('canvas'), tx2 = tc.getContext('2d');
  tc.width = 360; tc.height = 239; tx2.fillStyle = '#000'; tx2.fillRect(0, 0, 360, 239);
  var energy = 0, rafT = 0, lastT = 0, last = null, drawing = false, t0 = performance.now();
  function sizeGL() {
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.max(256, Math.min(2048, Math.round(FW * S * dpr)));
    if (canvas.width !== w) { canvas.width = w; canvas.height = Math.round(w * 956 / 1440); }
    if (glReady) render(performance.now());
  }
  function buildGL(ia, ib) {
    try { gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }) || canvas.getContext('experimental-webgl'); } catch (e) { gl = null; }
    if (!gl) return false;
    var vs = 'attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    var fsrc = 'precision mediump float;uniform sampler2D A,B,T;uniform float t;varying vec2 uv;' +
      'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}' +
      'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}' +
      'float tr(vec2 u){return texture2D(T,u).r;}' +
      'void main(){' +
      'float nz=vn(uv*vec2(14.,9.3)+t*vec2(.35,-.2))*.55+vn(uv*vec2(34.,22.)-t*.5)*.45;' +
      'float v=tr(uv)+(nz-.5)*.16;' +
      'float m=smoothstep(.40,.47,v);' +
      'vec4 c=mix(texture2D(A,uv),texture2D(B,uv),m);' +
      'vec2 dx=vec2(1.6/360.,0.),dy=vec2(0.,1.6/239.);' +
      'float grad=length(vec2(tr(uv+dx)-tr(uv-dx),tr(uv+dy)-tr(uv-dy)));' +
      'float edge=smoothstep(.012,.07,grad);' +
      'float glow=edge*(1.-smoothstep(0.,.2,abs(v-.43)));' +
      'float line=edge*smoothstep(.405,.43,v)*(1.-smoothstep(.43,.455,v));' +
      'vec3 red=vec3(.878,.192,.247);' +
      'vec3 rgb=c.rgb/max(c.a,.001);' +
      'rgb=mix(rgb,red,glow*.78);rgb=mix(rgb,vec3(1.,.86,.87),line*.9);rgb+=red*glow*glow*.25;' +
      'gl_FragColor=vec4(rgb*c.a,c.a);}';
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    try {
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fsrc)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(prog);
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      var mk = function (unit, src, linear) {
        var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t;
      };
      texA = mk(0, ia); texB = mk(1, ib); texT = mk(2, tc);
      gl.uniform1i(gl.getUniformLocation(prog, 'A'), 0); gl.uniform1i(gl.getUniformLocation(prog, 'B'), 1); gl.uniform1i(gl.getUniformLocation(prog, 'T'), 2);
      uT = gl.getUniformLocation(prog, 't'); glReady = true; sizeGL(); render(performance.now());
      model.classList.add('mh-gl'); return true;
    } catch (e) { gl = null; glReady = false; return false; }
  }
  function render(now) {
    if (!glReady) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, texT);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc);
    gl.uniform1f(uT, (now - t0) / 1000);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  function loop(now) {
    var dt = Math.min(64, now - lastT); lastT = now;
    tx2.globalCompositeOperation = 'source-over';
    tx2.fillStyle = 'rgba(0,0,0,' + (1 - Math.pow(.05, dt / 850)) + ')'; tx2.fillRect(0, 0, 360, 239);
    energy *= Math.pow(.05, dt / 900);
    render(now);
    if (energy > .004) rafT = requestAnimationFrame(loop);
    else { rafT = 0; tx2.fillStyle = '#000'; tx2.fillRect(0, 0, 360, 239); render(now); }
  }
  function wake() { energy = 1; if (!rafT) { lastT = performance.now(); rafT = requestAnimationFrame(loop); } }
  function stamp(x, y) {
    if (last && Math.hypot(x - last.x, y - last.y) > 70) last = null;
    var px = last ? last.x : x, py = last ? last.y : y, dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
    var r = 24 + 10 * Math.min(1, d / 18), step = Math.max(1, r * .25), n = Math.max(1, Math.ceil(d / step));
    tx2.globalCompositeOperation = 'lighter';
    for (var i = 1; i <= n; i++) {
      var cx = px + dx * i / n, cy = py + dy * i / n, g = tx2.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.6, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      tx2.fillStyle = g; tx2.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    tx2.globalCompositeOperation = 'source-over'; last = { x: x, y: y };
  }

  /* ---------- parallax ---------- */
  var tgx = 0, tgy = 0, cx = 0, cy = 0, pRaf = 0, pLast = 0;
  var layers = [];
  function addL(id, d, unit) { var e = $(id); if (e) layers.push({ e: e, d: d, u: unit }); }
  addL('mhChevTR', 24, 'f'); addL('mhChevL', 24, 'f'); addL('mhTags', 20, 'f'); addL('mhDeco', 18, 'f'); addL('mhWm', 14, 'f');
  addL('mhTex', 8, 'v'); addL('mhCard', 7, 'v'); addL('mhHint', 7, 'v');
  var glass = [$('mhG1'), $('mhG2')];
  function applyPar() {
    for (var i = 0; i < layers.length; i++) {
      var l = layers[i], m = l.u === 'v' ? K : 1;
      l.e.style.translate = (-cx * l.d * m).toFixed(2) + 'px ' + (-cy * l.d * .7 * m).toFixed(2) + 'px';
    }
    for (var g = 0; g < 2; g++) glass[g].style.translate = (-cx * 9).toFixed(2) + 'px ' + (-cy * 9 * .7).toFixed(2) + 'px';
  }
  function parLoop(now) {
    var dt = Math.min(64, now - pLast); pLast = now;
    var a = 1 - Math.exp(-dt / 220); cx += (tgx - cx) * a; cy += (tgy - cy) * a; applyPar();
    if (Math.abs(tgx - cx) > .002 || Math.abs(tgy - cy) > .002) pRaf = requestAnimationFrame(parLoop); else pRaf = 0;
  }
  function par() { if (RM) return; if (!pRaf) { pLast = performance.now(); pRaf = requestAnimationFrame(parLoop); } }

  /* ---------- pieces: hit test, tip, spec ---------- */
  function toFrame(ev) {
    var r = host.getBoundingClientRect(); return { x: (ev.clientX - r.left - FX) / S, y: (ev.clientY - r.top - FY) / S, rx: ev.clientX - r.left, ry: ev.clientY - r.top, r: r };
  }
  function pick(p) { for (var i = 0; i < PIECES.length; i++) if (PIECES[i].hit(p.x, p.y)) return PIECES[i]; return null; }
  var hover = null, specOpen = null;
  function showTip(pc, ev) {
    if (!pc) { tip.classList.remove('on'); host.style.cursor = ''; hover = null; return; }
    if (hover !== pc) { tip.innerHTML = '<b>' + pc.n + '</b><i>CLICK TO VIEW <u>[SPECS]</u></i>'; hover = pc; }
    host.style.cursor = 'pointer'; tip.classList.add('on');
    var w = tip.offsetWidth, h = tip.offsetHeight, x = ev.clientX + 18, y = ev.clientY + 16;
    if (x + w > innerWidth - 8) x = ev.clientX - 18 - w; if (y + h > innerHeight - 8) y = ev.clientY - 16 - h;
    tip.style.transform = 'translate(' + Math.max(4, x) + 'px,' + Math.max(4, y) + 'px)';
  }
  function openSpec(pc, ev) {
    spec.innerHTML = '<button type="button" aria-label="Close">×</button><h4>' + pc.t + '</h4>' + pc.s.map(function (t) { return '<p>' + t + '</p>'; }).join('');
    spec.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); closeSpec(); });
    spec.style.left = spec.style.top = '0'; spec.classList.add('on'); specOpen = pc;
    var w = spec.offsetWidth, h = spec.offsetHeight, x, y;
    if (innerWidth < 640) { x = (innerWidth - w) / 2; y = innerHeight - h - 16; }
    else { x = ev.clientX + 20; y = ev.clientY - h / 2; if (x + w > innerWidth - 12) x = ev.clientX - 20 - w; }
    spec.style.left = Math.max(12, x) + 'px'; spec.style.top = Math.max(12, Math.min(innerHeight - h - 12, y)) + 'px';
  }
  function closeSpec() { spec.classList.remove('on'); specOpen = null; }

  host.addEventListener('pointermove', function (ev) {
    var p = toFrame(ev), touch = ev.pointerType !== 'mouse';
    tgx = Math.max(-1, Math.min(1, (p.rx / W - .5) * 2)); tgy = Math.max(-1, Math.min(1, (p.ry / H - .5) * 2)); par();
    if (!touch) showTip(pick(p), ev);
    if (RM || !glReady) return;
    if (touch && !(ev.buttons & 1)) return;
    stamp((p.x) / FW * 360, (p.y + 28) / 956 * 239); wake();
  });
  host.addEventListener('pointerleave', function () { tgx = tgy = 0; par(); showTip(null); last = null; });
  host.addEventListener('pointerup', function (ev) { if (ev.pointerType !== 'mouse') { tgx = tgy = 0; par(); last = null; } });
  host.addEventListener('pointerdown', function (ev) { last = null; });
  host.addEventListener('click', function (ev) {
    var pc = pick(toFrame(ev)); if (pc) openSpec(pc, ev); else closeSpec();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSpec(); });
  addEventListener('scroll', function () { showTip(null); }, { passive: true });

  /* ---------- intro ---------- */
  var started = false;
  function reveal(extraDelay) {
    host.classList.add('done');
    if (RM || !host.animate) { ld.style.display = 'none'; return; }
    var E = 'cubic-bezier(.2,.7,.2,1)';
    var an = function (id, kf, o) { var e = typeof id === 'string' ? $(id) : id; if (e) e.animate(kf, Object.assign({ fill: 'backwards' }, o)); };
    var strips = ld.querySelectorAll('i');
    ld.classList.add('out');
    for (var i = 0; i < strips.length; i++) {
      strips[i].style.transitionDelay = Math.round(Math.random() * 170) + 'ms';
      strips[i].style.transform = 'translateX(' + (i % 2 ? '104%' : '-104%') + ')';
    }
    var sl = wm.querySelectorAll('.mh-slice');
    sl.forEach(function (s, j) { s.style.setProperty('--sx', (j % 2 ? 1 : -1) * (40 + Math.random() * 90) + 'px'); s.style.animation = 'mhsl .36s steps(5) ' + (60 + j * 30) + 'ms backwards'; });
    band.style.visibility = 'hidden'; setTimeout(function () { band.style.visibility = ''; }, 440);
    setTimeout(function () { sl.forEach(function (s) { s.remove(); }); }, 520);
    an('mhModel', [{ opacity: 0, filter: 'brightness(1.9) contrast(.6)' }, { opacity: 1, filter: 'none' }], { duration: 420, delay: 120, easing: E });
    an('mhChevL', [{ opacity: 0, translate: '-420px 0' }, { opacity: 1, translate: '0 0' }], { duration: 520, delay: 180, easing: 'cubic-bezier(.2,.8,.2,1)' });
    an('mhChevTR', [{ opacity: 0, translate: '420px 0' }, { opacity: 1, translate: '0 0' }], { duration: 520, delay: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
    var hud = ['mhTex', 'mhDeco', 'mhG1', 'mhG2', 'mhTags', 'mhCard', 'mhHint'];
    hud.forEach(function (id, n) {
      var y = (id === 'mhCard' || id === 'mhHint') ? 14 : 8;
      an(id, [{ opacity: 0, transform: 'translateY(' + y + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 360 + n * 55, easing: 'cubic-bezier(.16,.84,.24,1)' });
    });
    setTimeout(function () { ld.remove(); }, 700);
  }
  function start() {
    if (started) return; started = true;
    var t1 = performance.now(), fin = false;
    function ready(okImgs) {
      if (fin) return; fin = true;
      if (okImgs && okImgs.length === 2 && !RM) buildGL(okImgs[0], okImgs[1]);
      fit();
      var wait = Math.max(0, 420 - (performance.now() - t1));
      ld.classList.add('full');
      setTimeout(function () { reveal(); }, wait + 90);
    }
    if (!RM) { ld.classList.add('go'); }
    var load = function (u) { return new Promise(function (res) { var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = u; }); };
    var fonts = document.fonts && document.fonts.load ? Promise.all(['900 100px "Archivo X"', '500 12px "JB Mono"', '600 20px "Sora"', '400 40px "Silk"'].map(function (f) { return document.fonts.load(f, 'DOVESON'); })).catch(function () {}) : Promise.resolve();
    Promise.all([load(URL_A), load(URL_B), fonts]).then(function (r) {
      wordEm = measureWord(); layoutWordmark(0, FW, false);
      ready(r[0] && r[1] ? [r[0], r[1]] : null);
    });
    setTimeout(function () { if (!fin) { fin = true; fit(); host.classList.add('done'); if (ld.parentNode) ld.remove(); } }, 5000);
  }

  img.src = URL_A;
  if (RM) host.classList.add('done');
  wordEm = measureWord(); fit();
  addEventListener('resize', function () { fit(); applyPar(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { fit(); }).observe(host);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); start(); } }, { threshold: .25 });
    io.observe(host);
  } else start();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { wordEm = measureWord(); fit(); });
})();
