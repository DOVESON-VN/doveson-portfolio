import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js';

const GLB='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261115_071021_742152ba-5554-4270-9dc5-286bcff36a1a.glb';
const N=66000, RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.getElementById('dh'), stage=root.querySelector('.dh-stage'), ld=root.querySelector('.dh-ld');
const cnt=ld.querySelector('.dh-n'), lab=ld.querySelector('.dh-l'), ring=ld.querySelector('svg');
for(let i=0;i<96;i++){const a=i/96*Math.PI*2-Math.PI/2,c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('cx',(92*Math.cos(a)).toFixed(2));c.setAttribute('cy',(92*Math.sin(a)).toFixed(2));c.setAttribute('r','1.6');ring.appendChild(c);}
const cs=[...ring.children];
function setProg(p){const v=Math.round(Math.min(1,p)*100);cnt.textContent=String(v).padStart(3,'0');ld.setAttribute('aria-valuenow',v);
  cs.forEach((c,i)=>{if(i/96<p)c.setAttribute('data-on','');else c.removeAttribute('data-on');});}
function fail(){cnt.textContent='Could not load';cnt.style.fontSize='16px';lab.textContent='Refresh to try again';}

async function download(){
  const r=await fetch(GLB);if(!r.ok)throw new Error('http '+r.status);
  const len=+r.headers.get('Content-Length')||0,rd=r.body.getReader(),ch=[];let got=0;
  for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;
    setProg(len?got/len*0.999:Math.min(.95,got/1.5e6));}
  const out=new Uint8Array(got);let o=0;for(const c of ch){out.set(c,o);o+=c.length;}
  return out.buffer;
}
const parse=buf=>new Promise((ok,no)=>new GLTFLoader().parse(buf,'',ok,no));

function build(gltf){
  let mesh=null;gltf.scene.traverse(o=>{if(!mesh&&o.isMesh)mesh=o;});
  gltf.scene.updateMatrixWorld(true);
  const geo=mesh.geometry.clone();geo.applyMatrix4(mesh.matrixWorld);
  if(!geo.attributes.normal)geo.computeVertexNormals();
  const sm=new MeshSurfaceSampler(new THREE.Mesh(geo)).build();
  const C=N*5,P=new Float32Array(C*3),Nn=new Float32Array(C*3),v=new THREE.Vector3(),nv=new THREE.Vector3();
  for(let i=0;i<C;i++){sm.sample(v,nv);P[i*3]=v.x;P[i*3+1]=v.y;P[i*3+2]=v.z;Nn[i*3]=nv.x;Nn[i*3+1]=nv.y;Nn[i*3+2]=nv.z;}
  const px=i=>P[i*3],py=i=>P[i*3+1],pz=i=>P[i*3+2];
  // visor
  const W=.215,CL=.028,top=x=>.378-.022*(x/W)**2,low=x=>.282+.032*Math.exp(-((x/.034)**2))+.026*(x/W)**4;
  const H=new Map(),cell=(a,b)=>(a+200)*1000+(b+200);
  for(let i=0;i<C;i++){const x=px(i),y=py(i);if(Nn[i*3+2]<.2||x<-.32||x>.32||y<.2||y>.45)continue;
    const k=cell(Math.floor(x/.01),Math.floor(y/.01)),z=pz(i);if(!(H.get(k)>=z))H.set(k,z);}
  const fh=(x,y)=>{const a=Math.floor(x/.01),b=Math.floor(y/.01);let m=-Infinity;
    for(let da=-1;da<=1;da++)for(let db=-1;db<=1;db++){const z=H.get(cell(a+da,b+db));if(z!==undefined&&z>m)m=z;}return m;};
  let front=-Infinity;for(let x=-.06;x<=.0601;x+=.01)for(let y=.3;y<=.3601;y+=.01)front=Math.max(front,fh(x,y));
  front+=CL;
  let wrap=Infinity;
  for(let x=-W;x<=W+1e-6;x+=.01){if(Math.abs(x)<.05)continue;let need=-Infinity;
    for(let y=low(x);y<=top(x);y+=.01)need=Math.max(need,fh(x,y));
    if(need===-Infinity)continue;wrap=Math.min(wrap,(front-need-.7*CL)/(x*x));}
  if(!isFinite(wrap)||wrap<=0)wrap=2.4;
  const zf=x=>front-wrap*x*x,rr=Math.random,vis=[];
  const push=(x,y,z,part)=>vis.push([x,y,z,part]);
  const jt=()=>(rr()-.5)*.004;
  for(let i=0;i<950;i++){const x=(rr()*2-1)*W;push(x+jt(),top(x)-rr()*rr()*.016+jt(),zf(x)+.004+jt(),2);}
  for(let i=0;i<380;i++){const x=(rr()*2-1)*W;push(x+jt(),low(x)+jt(),zf(x)+.002+jt(),2);}
  for(const s of[-1,1])for(let i=0;i<70;i++){const y=low(W)+rr()*(top(W)-low(W));push(s*W+jt(),y,zf(W)+jt(),2);}
  for(let i=0;i<1500;i++){const x=(rr()*2-1)*W,y=low(x)+rr()*(top(x)-low(x));push(x,y,zf(x),3);}
  for(const s of[-1,1])for(let i=0;i<70;i++){const t=rr();push(s*(W+.03*t),top(W)-.008+jt(),zf(W)-.15*t,2);}
  // leaves & bust
  const leaf=[],rest=[];
  for(let i=0;i<C;i++){const x=px(i),y=py(i),z=pz(i);
    if(x>.13&&y>.6&&(x-.02)**2+(z+.06)**2>.035)leaf.push(i);else rest.push(i);}
  const nLeaf=Math.floor(leaf.length*.6),nBust=N-vis.length-nLeaf,target=1.8*nBust,V=.022;
  const vk=i=>((Math.floor(px(i)/V)+300)*1024+(Math.floor(py(i)/V)+300))*1024+(Math.floor(pz(i)/V)+300);
  const vc=new Map(),keys=new Array(rest.length);
  rest.forEach((i,j)=>{const k=vk(i);keys[j]=k;vc.set(k,(vc.get(k)||0)+1);});
  const counts=[...vc.values()];let lo=1,hi=Math.max(...counts);
  const tot=c=>counts.reduce((s,n)=>s+Math.min(n,c),0);
  while(lo<hi){const m=(lo+hi)>>1;if(tot(m)>=target)hi=m;else lo=m+1;}
  const used=new Map(),pool=[];
  rest.forEach((i,j)=>{const k=keys[j],u=used.get(k)||0;if(u<lo){used.set(k,u+1);pool.push(i);}});
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(rr()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const picked=pool.slice(0,nBust);
  if(picked.length<nBust){const s=new Set(picked);for(const i of rest){if(picked.length>=nBust)break;if(!s.has(i))picked.push(i);}}
  // final arrays
  const pos=new Float32Array(N*3),nor=new Float32Array(N*3),rnd=new Float32Array(N),part=new Float32Array(N),shd=new Float32Array(N*2);
  const MP=new Float32Array(N*3),MN=new Float32Array(N*3);let k=0,mnX=Infinity,mxX=-Infinity;
  const put=(x,y,z,nx,ny,nz,p)=>{MP[k*3]=x;MP[k*3+1]=y;MP[k*3+2]=z;MN[k*3]=nx;MN[k*3+1]=ny;MN[k*3+2]=nz;part[k]=p;
    const wx=x*2.8;pos[k*3]=wx;pos[k*3+1]=y*2.8-.68;pos[k*3+2]=z*2.8;nor[k*3]=nx;nor[k*3+1]=ny;nor[k*3+2]=nz;rnd[k]=rr();
    if(p>0){mnX=Math.min(mnX,wx);mxX=Math.max(mxX,wx);}k++;};
  for(const i of picked)put(px(i),py(i),pz(i),Nn[i*3],Nn[i*3+1],Nn[i*3+2],0);
  for(let j=0;j<nLeaf;j++){const i=leaf[j];put(px(i),py(i),pz(i),Nn[i*3],Nn[i*3+1],Nn[i*3+2],1);}
  for(const [x,y,z,p] of vis){const nx=2*wrap*x,l=Math.hypot(nx,1);put(x,y,z,nx/l,0,1/l,p);}
  // depth values
  const R=.03,g=new Map(),half=C>>1,gk=(a,b,c)=>((a+200)*512+(b+200))*512+(c+200);
  for(let i=0;i<half;i++){const q=gk(Math.floor(px(i)/R),Math.floor(py(i)/R),Math.floor(pz(i)/R));let a=g.get(q);if(!a)g.set(q,a=[]);a.push(i);}
  const ridge=new Float32Array(N),ncnt=new Float32Array(N);
  for(let d=0;d<N;d++){const x=MP[d*3],y=MP[d*3+1],z=MP[d*3+2],a=Math.floor(x/R),b=Math.floor(y/R),c=Math.floor(z/R);let n=0,sx=0,sy=0,sz=0;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++){const arr=g.get(gk(a+i,b+j,c+l));if(!arr)continue;
      for(const q of arr){const dx=px(q)-x,dy=py(q)-y,dz=pz(q)-z;if(dx*dx+dy*dy+dz*dz<=R*R){n++;sx+=dx;sy+=dy;sz+=dz;}}}
    ncnt[d]=n;if(n){sx/=n;sy/=n;sz/=n;ridge[d]=-(sx*MN[d*3]+sy*MN[d*3+1]+sz*MN[d*3+2])/R;}}
  const ab=Array.from(ridge,Math.abs).sort((a,b)=>a-b),p90=ab[Math.floor(N*.9)]||1;
  const cs=Array.from(ncnt).sort((a,b)=>a-b),med=cs[N>>1]||1;
  for(let d=0;d<N;d++){shd[d*2]=Math.max(-1,Math.min(1,ridge[d]/p90));shd[d*2+1]=Math.max(0,Math.min(1,1-ncnt[d]/(.55*med)));}
  return {pos,nor,rnd,part,shd,mnX,mxX};
}

const VS=`
uniform float uTime,uAssemble,uSize,uGlint,uShine,uRingRadius;uniform vec2 uHead;uniform vec3 uLight,uRingCenter;
attribute float aRand,aPart;attribute vec2 aShade;
varying float vB,vA,vShine,vGlint,vLens;
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
void main(){
 vec3 home=position;float head=smoothstep(-1.3,-.6,home.y);
 mat3 R=rotY(uHead.x*(.25+.75*head))*rotX(uHead.y*head);vec3 pv=vec3(0.,-1.,0.);
 vec3 hp=R*(home-pv)+pv;vec3 n=normalize(R*normal);
 hp+=n*sin(uTime*1.4+aRand*60.)*.006;
 float r2=fract(sin(aRand*91.7)*43758.5453);
 float t=clamp((uAssemble-aRand*.45)/.55,0.,1.);
 float e=t<.5?4.*t*t*t:1.-pow(-2.*t+2.,3.)/2.;
 float ang=aRand*6.2831853-1.5707963,rad=uRingRadius*(1.+(r2-.5)*.06);
 vec3 st=uRingCenter+vec3(cos(ang)*rad,-sin(ang)*rad,0.);
 vec3 p=mix(st,hp,e)+vec3(sin(aRand*40.+uTime*.3),cos(aRand*31.),.9+r2*1.4)*sin(e*3.14159265)*.45;
 vec3 tl=uLight-hp;
 float lit=max(dot(n,normalize(tl)),0.)/(1.+dot(tl,tl)*.32);
 float key=max(dot(n,normalize(vec3(-.5,.6,.7))),0.);
 float facing=(normalMatrix*n).z;float rim=pow(1.-abs(facing),3.);
 float b=.3+key*.22+lit*1.5+rim*.14;
 b*=mix(.55,1.,smoothstep(-.3,.25,facing));
 b*=aShade.x>0.?1.+aShade.x*.7:1.+aShade.x*.5;
 b+=aShade.y*(.26+key*.3);
 if(aPart>.5&&aPart<1.5)b*=.9;
 if(aPart>1.5)b*=.78;
 if(aPart>2.5)b*=.7;
 b*=.7+r2*.5;
 float gl=aPart>.5?smoothstep(.09,0.,abs(home.x-uGlint)):0.;
 b+=gl*1.2;
 float band=hp.y-hp.x*.5-uShine;float sh=exp(-band*band*4.);
 b+=sh*1.3;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 vB=b;vA=mix(.75,1.,e);vShine=sh;vGlint=gl;vLens=aPart>2.5?1.:0.;
 gl_PointSize=uSize*(.45+r2*r2*1.3)*(1.+sh*.6)/-mv.z;
 gl_Position=projectionMatrix*mv;}`;
const FS=`
uniform vec3 uInk,uBlue,uCream;varying float vB,vA,vShine,vGlint,vLens;
void main(){vec2 d=gl_PointCoord-.5;float r2=dot(d,d);if(r2>.25)discard;
 float a=exp(-16.*r2)*vA;
 vec3 c=mix(uInk,uCream,clamp(vShine*.6,0.,1.));c=mix(c,uBlue,.6*vLens);c=mix(c,uBlue,clamp(vGlint*.7,0.,1.));
 gl_FragColor=vec4(c*vB*a,1.);}`;

(async()=>{
  try{
    if(!window.WebGLRenderingContext)throw 0;
    const data=build(await parse(await download()));
    const W0=()=>root.clientWidth||innerWidth,H0=()=>root.clientHeight||innerHeight;
    const dpr=Math.min(devicePixelRatio||1,2);
    const rn=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
    rn.setPixelRatio(dpr);rn.setClearColor(0x0f110d,1);stage.appendChild(rn.domElement);
    const cam=new THREE.PerspectiveCamera(30,1,.1,100),tgt=new THREE.Vector3(0,-.15,0),T15=Math.tan(Math.PI/12);
    const col=h=>new THREE.Color(h),U=(v)=>({value:v});
    const bu={uTime:U(0),uAssemble:U(RM?1:0),uSize:U(26*dpr),uGlint:U(-9),uShine:U(99),uHead:U(new THREE.Vector2()),
      uLight:U(new THREE.Vector3(-1.4,1.2,1.6)),uRingCenter:U(new THREE.Vector3(0,-.15,0)),uRingRadius:U(1),
      uInk:U(col('#c9d4b8')),uBlue:U(col('#7fa8a3')),uCream:U(col('#f0e5c8'))};
    const mk=(g,vs,fs,u)=>{const p=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));p.frustumCulled=false;return p;};
    const bg=new THREE.BufferGeometry();
    bg.setAttribute('position',new THREE.BufferAttribute(data.pos,3));bg.setAttribute('normal',new THREE.BufferAttribute(data.nor,3));
    bg.setAttribute('aRand',new THREE.BufferAttribute(data.rnd,1));bg.setAttribute('aPart',new THREE.BufferAttribute(data.part,1));
    bg.setAttribute('aShade',new THREE.BufferAttribute(data.shd,2));
    const bust=mk(bg,VS,FS,bu);
    // light
    const lu={uPos:U(new THREE.Vector3()),uOn:U(RM?1:0),uSize:U(240*dpr)};
    const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3),3));
    const light=mk(lg,`uniform vec3 uPos;uniform float uOn,uSize;void main(){vec4 mv=modelViewMatrix*vec4(uPos,1.);gl_PointSize=uSize*uOn/-mv.z;gl_Position=projectionMatrix*mv;}`,
      `uniform float uOn;void main(){float r=2.*length(gl_PointCoord-.5);if(r>1.)discard;float core=1.-smoothstep(.08,.14,r);float gl=exp(-4.*r)*.45+exp(-12.*r)*.7;gl_FragColor=vec4(vec3(core+gl)*uOn,1.);}`,lu);
    // dust
    const DN=900,dp=new Float32Array(DN*3),dr=new Float32Array(DN);
    for(let i=0;i<DN;i++){dp[i*3]=-9+Math.random()*18;dp[i*3+1]=-6+Math.random()*12;dp[i*3+2]=-6+Math.random()*8;dr[i]=Math.random();}
    const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));dg.setAttribute('aRand',new THREE.BufferAttribute(dr,1));
    const du={uTime:U(0),uOn:U(RM?1:0),uSize:U(22*dpr),uInk:bu.uInk};
    const dust=mk(dg,`uniform float uTime,uSize;attribute float aRand;varying float vR;void main(){vec3 p=position;p.y=mod(p.y+uTime*(.03+aRand*.05)+6.,12.)-6.;p.x+=sin(uTime*.2+aRand*40.)*.15;
      vec4 mv=modelViewMatrix*vec4(p,1.);vR=aRand;gl_PointSize=uSize*(.5+aRand)/-mv.z;gl_Position=projectionMatrix*mv;}`,
      `uniform vec3 uInk;uniform float uOn;varying float vR;void main(){vec2 d=gl_PointCoord-.5;float r2=dot(d,d);if(r2>.25)discard;gl_FragColor=vec4(uInk*(.1+vR*.18)*uOn*exp(-16.*r2),1.);}`,du);
    const scene=new THREE.Scene();scene.add(bust,dust,light);
    function size(){const w=W0(),h=H0();rn.setSize(w,h);cam.aspect=w/h;
      const dist=Math.max(2.35/T15,1.7/(T15*cam.aspect));cam.position.set(0,-.15,dist);cam.lookAt(tgt);cam.updateProjectionMatrix();
      bu.uRingRadius.value=92*(2*dist*T15/h);}
    size();new ResizeObserver(size).observe(root);addEventListener('resize',size);
    // pointer
    const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,0,1),-2.6),hit=new THREE.Vector3(),ndc=new THREE.Vector2();
    let has=false,lastTouch=0;const lt=new THREE.Vector3(),hd=new THREE.Vector2(),hT=new THREE.Vector2();
    const mv=e=>{const r=root.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);has=true;if(e.pointerType==='touch')lastTouch=performance.now();};
    root.addEventListener('pointermove',mv);root.addEventListener('pointerdown',mv);
    root.addEventListener('pointerleave',()=>{has=false;});
    setProg(1);if(!RM)await new Promise(r=>setTimeout(r,380));
    let t0=performance.now(),prev=t0,gl0=-9,on=RM?1:0,dOn=RM?1:0,ready=false;
    const ease=(a,b,dt,k)=>a+(b-a)*(1-Math.exp(-dt*k));
    function frame(now){
      const dt=Math.min(.05,(now-prev)/1e3);prev=now;const t=(now-t0)/1e3;
      if(!RM){bu.uTime.value=t;du.uTime.value=t;}
      const as=RM?1:Math.min(1,t/2.6);bu.uAssemble.value=as;
      if(!ready&&as>.55){ready=true;root.dataset.phase='ready';}
      if(!RM){on=ease(on,Math.min(1,1.6*as),dt,4);dOn=ease(dOn,1,dt,.8);lu.uOn.value=on;du.uOn.value=dOn;
        const s=(t-2.34)/2.2;bu.uShine.value=(s>=0&&s<=1)?2.8-(1-(1-s)*(1-s))*7.4:99;
        if(t>=4.6){const k=(t-4.6)%4.2;bu.uGlint.value=k<.9?(data.mnX-.15)+(data.mxX-data.mnX+.3)*(k/.9):-9;}}
      if(has){ray.setFromCamera(ndc,cam);if(ray.ray.intersectPlane(plane,hit))lt.copy(hit);hT.set(.5*ndc.x,.18*ndc.y);}
      else{lt.set(1.9*Math.sin(.45*t),.5+.8*Math.cos(.33*t),2.6);hT.set(.35*Math.sin(.45*t),.12*Math.cos(.33*t));}
      if(has&&lastTouch&&performance.now()-lastTouch>1500)has=false;
      if(RM){if(has){hd.copy(hT);bu.uLight.value.copy(lt);}else{hd.set(0,0);bu.uLight.value.copy(lt);}}
      else{bu.uLight.value.x=ease(bu.uLight.value.x,lt.x,dt,5);bu.uLight.value.y=ease(bu.uLight.value.y,lt.y,dt,5);bu.uLight.value.z=ease(bu.uLight.value.z,lt.z,dt,5);
        const k=has?3:1.5;hd.x=ease(hd.x,hT.x,dt,k);hd.y=ease(hd.y,hT.y,dt,k);}
      if(RM&&!has)hd.set(0,0);
      bu.uHead.value.set(hd.x,-hd.y);lu.uPos.value.copy(bu.uLight.value);
      rn.render(scene,cam);requestAnimationFrame(frame);}
    requestAnimationFrame(n=>{t0=prev=n;frame(n);});
  }catch(e){console.error(e);fail();}
})();
