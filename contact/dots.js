(function(){
var IMG='../assets/contact/pigeon.webp',N=66000,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var root=document.getElementById('dh'),cv=root.querySelector('canvas'),ld=root.querySelector('.dh-ld'),
 cnt=ld.querySelector('.dh-n'),lab=ld.querySelector('.dh-l'),ring=ld.querySelector('svg');
for(var i=0;i<96;i++){var a=i/96*Math.PI*2-Math.PI/2,c=document.createElementNS('http://www.w3.org/2000/svg','circle');
 c.setAttribute('cx',(92*Math.cos(a)).toFixed(2));c.setAttribute('cy',(92*Math.sin(a)).toFixed(2));c.setAttribute('r','1.6');ring.appendChild(c);}
var cs=[].slice.call(ring.children);
function setProg(p){var v=Math.round(Math.min(1,p)*100);cnt.textContent=String(v).padStart(3,'0');ld.setAttribute('aria-valuenow',v);
 cs.forEach(function(c,i){if(i/96<p)c.setAttribute('data-on','');else c.removeAttribute('data-on');});}
function fail(){cnt.textContent='Could not load';cnt.style.fontSize='16px';lab.textContent='Refresh to try again';}
function load(){return fetch(IMG).then(function(r){if(!r.ok)throw 0;var len=+r.headers.get('Content-Length')||0,rd=r.body.getReader(),ch=[],got=0;
 return (function pump(){return rd.read().then(function(x){if(x.done)return new Blob(ch);ch.push(x.value);got+=x.value.length;setProg(len?got/len*.999:Math.min(.95,got/4e4));return pump();});})();})
 .then(function(b){return new Promise(function(ok,no){var im=new Image();im.onload=function(){ok(im)};im.onerror=no;im.src=URL.createObjectURL(b);});});}
function sample(im){
 var w=320,h=Math.round(w*im.naturalHeight/im.naturalWidth),k=document.createElement('canvas');k.width=w;k.height=h;
 var x=k.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);var d=x.getImageData(0,0,w,h).data,m=new Uint8Array(w*h),L=new Float32Array(w*h);
 for(var i=0;i<w*h;i++){var r=d[i*4],g=d[i*4+1],b=d[i*4+2],mn=Math.min(r,g,b);m[i]=d[i*4+3]>90?1:0;L[i]=(.3*r+.59*g+.11*b)/255;}
 // inflate silhouette into a relief: chamfer distance -> circular profile, plus brightness detail
 var dist=new Float32Array(w*h),BIG=1e4,i2,x2,y2;
 for(i2=0;i2<w*h;i2++)dist[i2]=m[i2]?BIG:0;
 for(y2=1;y2<h-1;y2++)for(x2=1;x2<w-1;x2++){i2=y2*w+x2;if(!m[i2])continue;dist[i2]=Math.min(dist[i2],dist[i2-1]+1,dist[i2-w]+1,dist[i2-w-1]+1.414,dist[i2-w+1]+1.414);}
 for(y2=h-2;y2>0;y2--)for(x2=w-2;x2>0;x2--){i2=y2*w+x2;if(!m[i2])continue;dist[i2]=Math.min(dist[i2],dist[i2+1]+1,dist[i2+w]+1,dist[i2+w+1]+1.414,dist[i2+w-1]+1.414);}
 var Z=new Float32Array(w*h),R=46;
 for(i2=0;i2<w*h;i2++){if(!m[i2])continue;var q=Math.min(1,dist[i2]/R);Z[i2]=.2*Math.sqrt(1-(1-q)*(1-q))+.05*Math.pow(L[i2],.8);}
 for(var pass=0;pass<3;pass++){var Z2=new Float32Array(Z);for(y2=1;y2<h-1;y2++)for(x2=1;x2<w-1;x2++){i2=y2*w+x2;Z2[i2]=(Z[i2]*4+Z[i2-1]+Z[i2+1]+Z[i2-w]+Z[i2+w])/8;}Z=Z2;}
 var asp=w/h,dxu=asp/w,dyu=1/h;
 var pos=new Float32Array(N*3),nor=new Float32Array(N*3),lum=new Float32Array(N),rnd=new Float32Array(N),n=0,guard=0;
 while(n<N&&guard++<N*60){var px=Math.random()*w,py=Math.random()*h,ix=px|0,iy=py|0,id=iy*w+ix;if(!m[id]||ix<1||iy<1||ix>=w-1||iy>=h-1)continue;
  pos[n*3]=(px/w-.5)*asp;pos[n*3+1]=.5-py/h;pos[n*3+2]=Z[id];
  var gx=(Z[id+1]-Z[id-1])/(2*dxu),gy=-(Z[id+w]-Z[id-w])/(2*dyu),nl=Math.hypot(gx,gy,1);
  nor[n*3]=-gx/nl;nor[n*3+1]=-gy/nl;nor[n*3+2]=1/nl;
  var e=Math.abs(L[id]-L[id+1])+Math.abs(L[id]-L[id+w]);
  lum[n]=Math.min(1,L[id]+e*2.4);rnd[n]=Math.random();n++;}
 return {pos:pos,nor:nor,lum:lum,rnd:rnd,n:n,asp:asp};}
var VS='attribute vec3 aHome,aN;attribute float aLum,aRand;uniform vec2 uRes,uLight,uHead;uniform float uPPU,uTime,uAssemble,uShine,uGlint,uDpr,uRing;'+
'varying float vB,vA,vSh,vGl;'+
'mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}'+
'mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}'+
'void main(){float r2=fract(sin(aRand*91.7)*43758.5453);'+
' float hd=smoothstep(-.1,.3,aHome.y);'+
' mat3 R=rotY(uHead.x*.55*(.2+.8*hd))*rotX(uHead.y*.35*hd);vec3 pv=vec3(0.,.12,0.);'+
' vec3 H=R*(aHome-pv)+pv;vec3 n=normalize(R*aN);H+=n*sin(uTime*1.4+aRand*60.)*.0035;'+
' float f=1./(1.-H.z*.9);vec2 P=H.xy*f*uPPU;'+
' float t=clamp((uAssemble-aRand*.45)/.55,0.,1.);float e=t<.5?4.*t*t*t:1.-pow(-2.*t+2.,3.)/2.;'+
' float ang=aRand*6.2831853-1.5707963;float rad=uRing*(1.+(r2-.5)*.06);vec2 S=vec2(cos(ang),-sin(ang))*rad;'+
' vec2 Q=mix(S,P,e)+vec2(sin(aRand*40.+uTime*.3),cos(aRand*31.))*sin(e*3.14159)*(26.+r2*50.);'+
' vec3 Lp=vec3(uLight/uPPU,.5);vec3 tl=Lp-H;'+
' float lit=max(dot(n,normalize(tl)),0.)/(1.+dot(tl,tl)*5.);'+
' float key=max(dot(n,normalize(vec3(-.5,.6,.7))),0.);'+
' float rim=pow(1.-abs(n.z),3.);'+
' float det=mix(.3,1.,pow(aLum,.6));'+
' float b=(.18+key*.2+lit*1.6+rim*.22)*det+.04;'+
' b*=.7+r2*.5;'+
' float band=aHome.y-aHome.x*.5-uShine;float sh=exp(-band*band*60.);b+=sh*.9;'+
' float gl=smoothstep(.07,0.,abs(aHome.x-uGlint));b+=gl*.5*(.3+aLum);'+
' vB=b;vA=mix(.75,1.,e);vSh=sh;vGl=gl;'+
' gl_PointSize=uDpr*f*(1.2+r2*r2*2.6)*(1.+sh*.6);'+
' gl_Position=vec4(Q/(uRes*.5),0.,1.);}';
var FS='precision mediump float;varying float vB,vA,vSh,vGl;void main(){vec2 d=gl_PointCoord-.5;float r2=dot(d,d);if(r2>.25)discard;float a=exp(-16.*r2)*vA;'+
' vec3 c=mix(vec3(.788,.831,.722),vec3(.941,.898,.784),clamp(vSh*.6,0.,1.));c=mix(c,vec3(.498,.659,.639),clamp(vGl*.8,0.,1.));gl_FragColor=vec4(c*vB*a,1.);}';
function sh(gl,t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;}
load().then(function(im){
 var D=sample(im),gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)throw 0;
 var pg=gl.createProgram();gl.attachShader(pg,sh(gl,gl.VERTEX_SHADER,VS));gl.attachShader(pg,sh(gl,gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);
 if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pg));gl.useProgram(pg);
 function buf(name,arr,sz){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);var l=gl.getAttribLocation(pg,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,0,0);}
 buf('aHome',D.pos,3);buf('aN',D.nor,3);buf('aLum',D.lum,1);buf('aRand',D.rnd,1);
 var U={};['uRes','uLight','uHead','uPPU','uTime','uAssemble','uShine','uGlint','uDpr','uRing'].forEach(function(k){U[k]=gl.getUniformLocation(pg,k);});
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(.059,.067,.051,1);
 var dpr=Math.min(devicePixelRatio||1,2),W=1,H=1;
 function size(){W=root.clientWidth||1;H=root.clientHeight||1;cv.width=W*dpr;cv.height=H*dpr;gl.viewport(0,0,cv.width,cv.height);}
 size();new ResizeObserver(size).observe(root);
 var ptr=null,lastT=0,L=[0,0],Hd=[0,0],ready=false;
 function mv(e){var r=root.getBoundingClientRect();ptr=[e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2)];if(e.pointerType==='touch')lastT=performance.now();}
 root.addEventListener('pointermove',mv);root.addEventListener('pointerdown',mv);root.addEventListener('pointerleave',function(){ptr=null;});
 function ease(a,b,dt,k){return a+(b-a)*(1-Math.exp(-dt*k));}
 var t0,prev;
 function go(){setProg(1);setTimeout(function(){t0=prev=performance.now();requestAnimationFrame(fr);},RM?0:380);}
 function fr(now){
  var dt=Math.min(.05,(now-prev)/1e3);prev=now;var t=(now-t0)/1e3,as=RM?1:Math.min(1,t/2.6);
  if(!ready&&as>.55){ready=true;root.dataset.phase='ready';}
  if(ptr&&lastT&&now-lastT>1500)ptr=null;
  var tl,th;
  if(ptr){tl=ptr;th=[Math.max(-1,Math.min(1,ptr[0]/(W/2))),Math.max(-1,Math.min(1,ptr[1]/(H/2)))];}
  else{tl=[W*.28*Math.sin(.45*t),H*.2*Math.cos(.33*t)+H*.1];th=[.35*Math.sin(.45*t),.2*Math.cos(.33*t)];}
  if(RM){L=tl;Hd=[0,0];}else{L[0]=ease(L[0],tl[0],dt,5);L[1]=ease(L[1],tl[1],dt,5);Hd[0]=ease(Hd[0],th[0],dt,ptr?3:1.5);Hd[1]=ease(Hd[1],th[1],dt,ptr?3:1.5);}
  var ppu=Math.min(H*.94,W*.94/D.asp),s=(t-2.34)/2.2,shine=(!RM&&s>=0&&s<=1)?.75-(1-(1-s)*(1-s))*1.7:9,gl_=-9;
  if(!RM&&t>=4.6){var k=(t-4.6)%4.2;gl_=k<.9?-.45+.9*(k/.9):-9;}
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(U.uRes,W,H);gl.uniform2f(U.uLight,L[0],L[1]);gl.uniform2f(U.uHead,Hd[0],-Hd[1]);gl.uniform1f(U.uPPU,ppu);
  gl.uniform1f(U.uTime,RM?0:t);gl.uniform1f(U.uAssemble,as);gl.uniform1f(U.uShine,shine);gl.uniform1f(U.uGlint,gl_);gl.uniform1f(U.uDpr,dpr);gl.uniform1f(U.uRing,92);
  gl.drawArrays(gl.POINTS,0,D.n);requestAnimationFrame(fr);}
 go();
}).catch(function(e){console.error(e);fail();});
})();
