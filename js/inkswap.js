/* Photo change in the project viewer: the old picture goes soft and melts into the new one,
   soaking outward from the arrow that was pressed (WebGL2, no libraries). Falls back silently. */
(function () {
  'use strict';
  function make(canvas) {
  var gl = null, prog, texA, texB, loc = {}, raf = 0, token = 0, imgA = 1, imgB = 1;
  var DUR = window.DOVESON_INK_DUR || 1.7;
  var VS = '#version 300 es\nin vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;in vec2 q;out vec4 o;' +
    'uniform sampler2D A,B;uniform vec2 R,O;uniform float asA,asB,e,t,el,front,wave;' +
    'vec4 tap(sampler2D S,float as,vec2 px){' +
    ' float bw=R.x,bh=R.y;float fw=min(bw,bh*as),fh=fw/as;vec2 off=(vec2(bw,bh)-vec2(fw,fh))*.5;' +
    ' vec2 u=(px-off)/vec2(fw,fh);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);' +
    ' vec4 c=texture(S,u);return vec4(c.rgb*c.a,c.a);}' +
    'vec4 blur(sampler2D S,float as,vec2 px,float spread,float h){' +
    ' vec4 s=vec4(0.);float rad=.62*(spread-1.);' +
    ' for(int i=0;i<10;i++){float a=float(i)*2.39996;float r=sqrt((float(i)+.5)/10.)*rad;s+=tap(S,as,px+vec2(cos(a),sin(a))*r);}' +
    ' return s/10.;}' +
    'void main(){' +
    ' vec2 px=vec2(q.x,1.-q.y)*R;' +
    ' vec2 dv=px-O;float ang=atan(dv.y,dv.x);' +
    ' float d=length(dv)/R.y-front-wave*sin(3.*ang+t*.7);' +
    ' float wet=d>0.?1.-smoothstep(0.,.5,d):1.-smoothstep(0.,.34,-d);wet*=wet;wet*=smoothstep(0.,.14,el);' +
    ' vec2 push=normalize(dv+1e-4)*wet*.02*R.y;' +
    ' vec2 pp=px-push;' +
    ' float h=min(R.y,R.x/min(asA,asB));' +
    ' float spread=1.+(exp2(3.7*wet)-1.)*(h/600.);' +
    ' vec4 a=blur(A,asA,pp,spread,h),b=blur(B,asB,pp,spread,h);' +
    ' float k=smoothstep(-.26,.26,d);' +
    ' o=mix(b,a,k);}';
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function init() {
    if (gl !== null) return !!gl;
    try {
      gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!gl) { gl = false; return false; }
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(prog);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var l = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
      ['A', 'B', 'R', 'O', 'asA', 'asB', 'e', 't', 'el', 'front', 'wave'].forEach(function (n) { loc[n] = gl.getUniformLocation(prog, n); });
      gl.uniform1i(loc.A, 0); gl.uniform1i(loc.B, 1);
      texA = gl.createTexture(); texB = gl.createTexture();
      return true;
    } catch (e) { gl = false; return false; }
  }
  function upload(unit, tex, src) {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }
  function ease(x) { /* cubic-bezier(.22,.24,.6,.84) */
    var lo = 0, hi = 1, t = x, i, bx;
    for (i = 0; i < 24; i++) { t = (lo + hi) / 2; bx = 3 * (1 - t) * (1 - t) * t * .22 + 3 * (1 - t) * t * t * .6 + t * t * t; if (bx < x) lo = t; else hi = t; }
    return 3 * (1 - t) * (1 - t) * t * .24 + 3 * (1 - t) * t * t * .84 + t * t * t;
  }
  function stop(imgEl) {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    canvas.style.display = 'none';
    if (imgEl) imgEl.style.visibility = '';
  }
  /* swap(imgEl, newSrc, originClient {x,y}, done(ok)). Returns false at once if the effect is unavailable. */
  function swap(imgEl, newSrc, origin, done) {
    if (!init() || !imgEl.complete || !imgEl.naturalWidth) return false;
    var my = ++token, nb = new Image();
    nb.onerror = function () { if (my === token) done(false); };
    nb.onload = function () {
      if (my !== token) return;
      try {
        var dpr = Math.min(2, window.devicePixelRatio || 1), cr = imgEl.getBoundingClientRect();
        canvas.width = Math.max(2, Math.round(cr.width * dpr)); canvas.height = Math.max(2, Math.round(cr.height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
        upload(0, texA, imgEl); upload(1, texB, nb);
        imgA = imgEl.naturalWidth / imgEl.naturalHeight; imgB = nb.naturalWidth / nb.naturalHeight;
        var R = [canvas.width, canvas.height];
        var ox = Math.max(0, Math.min(R[0], ((origin && origin.x != null ? origin.x : cr.left + cr.width / 2) - cr.left) * dpr));
        var oy = Math.max(0, Math.min(R[1], ((origin && origin.y != null ? origin.y : cr.top + cr.height / 2) - cr.top) * dpr));
        /* nearest / farthest distance from origin to the picture box, in canvas heights */
        var fwA = Math.min(R[0], R[1] * Math.min(imgA, imgB)), fhA = fwA / Math.min(imgA, imgB);
        var cx0 = (R[0] - fwA) / 2, cx1 = cx0 + fwA, cy0 = (R[1] - fhA) / 2, cy1 = cy0 + fhA;
        var near = Math.hypot(Math.max(cx0 - ox, 0, ox - cx1), Math.max(cy0 - oy, 0, oy - cy1)) / R[1];
        var far = Math.max(Math.hypot(ox - cx0, oy - cy0), Math.hypot(ox - cx1, oy - cy0), Math.hypot(ox - cx0, oy - cy1), Math.hypot(ox - cx1, oy - cy1)) / R[1];
        var f0 = near - .5 * .56 - .03, f1 = far + .34 + .03 + .01;
        gl.uniform2f(loc.R, R[0], R[1]); gl.uniform2f(loc.O, ox, oy);
        gl.uniform1f(loc.asA, imgA); gl.uniform1f(loc.asB, imgB);
        var t0 = performance.now();
        canvas.style.display = 'block'; imgEl.style.visibility = 'hidden';
        var frame = function (now) {
          if (my !== token) return;
          var el = (now - t0) / 1000, p = Math.min(1, el / (window.DOVESON_INK_DUR || DUR)), e = ease(p);
          gl.uniform1f(loc.e, e); gl.uniform1f(loc.t, el); gl.uniform1f(loc.el, el);
          gl.uniform1f(loc.front, f0 + (f1 - f0) * e); gl.uniform1f(loc.wave, .03 * (1 - .7 * e));
          gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          if (p < 1) { raf = requestAnimationFrame(frame); return; }
          raf = 0;
          imgEl.onload = function () { imgEl.onload = null; stop(imgEl); done(true); };
          imgEl.src = newSrc;
          if (imgEl.complete) { imgEl.onload = null; stop(imgEl); done(true); }
        };
        raf = requestAnimationFrame(frame);
      } catch (err) { stop(imgEl); done(false); }
    };
    nb.src = newSrc;
    return true;
  }
  return { swap: swap, cancel: function (imgEl) { token++; stop(imgEl); } };
  }
  var c0 = document.getElementById('lb-gl');
  var inst = c0 ? make(c0) : null;
  window.DOVESON_INK_MAKE = make;
  window.DOVESON_INK = inst ? { swap: inst.swap, cancel: function () { inst.cancel(document.getElementById('lb-img')); } } : null;
})();
