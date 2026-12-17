// Living portrait: one photo on a soft stretchy WebGL sheet (grab & pull, ripples, leans toward the cursor).
(function(){
var SRC='../assets/contact/me.webp';
var OVER=1.7,N=72,M=N+1,SPAN=OVER/N,ORIGIN=.5-OVER/2;
var WOBBLE=2.3*2*Math.PI,REACH=.085/SPAN,C=REACH*WOBBLE,GAMMA=2*.14*WOBBLE,NU=.2*C;
var wrap=document.getElementById('pt'),canvas=document.getElementById('ptGl'),fb=document.getElementById('ptFb');
var gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});if(!gl)return;
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var VS='attribute vec2 a,d;attribute float s;varying vec2 vUv;varying float vS;uniform vec2 lean;uniform float overS;void main(){vUv=a;vS=s;vec2 p=a+d+lean;gl_Position=vec4(vec2(p.x-.5,.5-p.y)*2./overS,0.,1.);}';
var FS='precision highp float;varying vec2 vUv;varying float vS;uniform sampler2D tex;void main(){if(vUv.x<0.||vUv.y<0.||vUv.x>1.||vUv.y>1.){gl_FragColor=vec4(0.);return;}vec4 c=texture2D(tex,vUv);if(c.a<.004){gl_FragColor=vec4(0.);return;}gl_FragColor=vec4(c.rgb*vS,c.a);}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o;}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
var uLean=gl.getUniformLocation(pr,'lean');gl.uniform1f(gl.getUniformLocation(pr,'overS'),OVER);gl.uniform1i(gl.getUniformLocation(pr,'tex'),0);
var count=M*M,ux=new Float32Array(count),uy=new Float32Array(count),vx=new Float32Array(count),vy=new Float32Array(count);
var rest=new Float32Array(count*2),dyn=new Float32Array(count*3),sx=new Float32Array(count),sy=new Float32Array(count),restX=new Float32Array(count),restY=new Float32Array(count);
for(var j=0,k=0;j<M;j++)for(var i=0;i<M;i++){rest[k++]=ORIGIN+i*SPAN;rest[k++]=ORIGIN+j*SPAN;}
for(k=0;k<count;k++){restX[k]=rest[k*2];restY[k]=rest[k*2+1];}
var idx=new Uint16Array(N*N*6);for(j=0,k=0;j<N;j++)for(i=0;i<N;i++){var a=j*M+i,b=a+1,c=a+M,d=c+1;idx[k++]=a;idx[k++]=c;idx[k++]=b;idx[k++]=b;idx[k++]=c;idx[k++]=d;}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,rest,gl.STATIC_DRAW);
var aa=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(aa);gl.vertexAttribPointer(aa,2,gl.FLOAT,false,0,0);
var dynBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,dynBuf);gl.bufferData(gl.ARRAY_BUFFER,dyn,gl.DYNAMIC_DRAW);
var ad=gl.getAttribLocation(pr,'d'),as=gl.getAttribLocation(pr,'s');
gl.enableVertexAttribArray(ad);gl.vertexAttribPointer(ad,2,gl.FLOAT,false,12,0);gl.enableVertexAttribArray(as);gl.vertexAttribPointer(as,1,gl.FLOAT,false,12,8);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
var brush=null;
function takeHold(u,v,radius){radius=radius||.2;var list=[];for(var k=0;k<count;k++){var dx=rest[k*2]+ux[k]-u,dy=rest[k*2+1]+uy[k]-v,w=Math.exp(-(dx*dx+dy*dy)/(radius*radius));if(w>.02)list.push([k,w,ux[k],uy[k]]);}brush={u:u,v:v,list:list,px:0,py:0};}
var GAP=SPAN*.34,lineA=new Float32Array(M),lineB=new Float32Array(M),lineP=new Float32Array(M);
function order(start,stride,field,base){for(var i=0;i<M;i++){var k=start+i*stride;lineP[i]=base[k]+field[k];}lineA[0]=lineP[0];for(i=1;i<M;i++)lineA[i]=Math.max(lineP[i],lineA[i-1]+GAP);lineB[N]=lineP[N];for(i=N-1;i>=0;i--)lineB[i]=Math.min(lineP[i],lineB[i+1]-GAP);for(i=0;i<M;i++){k=start+i*stride;field[k]=(lineA[i]+lineB[i])/2-base[k];}}
function untangle(){for(var p=0;p<2;p++){for(var j=0;j<M;j++)order(j*M,1,sx,restX);for(var i=0;i<M;i++)order(i,M,sy,restY);}}
var H=1/240,simLeft=0;
function step(dt){var c2=C*C,wo2=WOBBLE*WOBBLE;
 for(var j=1;j<N;j++)for(var i=1;i<N;i++){var k=j*M+i,l=k-1,r=k+1,t=k-M,b=k+M;
  var lx=ux[l]+ux[r]+ux[t]+ux[b]-4*ux[k],ly=uy[l]+uy[r]+uy[t]+uy[b]-4*uy[k],lvx=vx[l]+vx[r]+vx[t]+vx[b]-4*vx[k],lvy=vy[l]+vy[r]+vy[t]+vy[b]-4*vy[k];
  vx[k]+=(c2*lx-wo2*ux[k]-GAMMA*vx[k]+NU*lvx)*dt;vy[k]+=(c2*ly-wo2*uy[k]-GAMMA*vy[k]+NU*lvy)*dt;}
 if(brush)for(var q=0;q<brush.list.length;q++){var e=brush.list[q],kk=e[0],w=e[1],K=3000*w,D=90*w;vx[kk]+=((e[2]+brush.px*w-ux[kk])*K-vx[kk]*D)*dt;vy[kk]+=((e[3]+brush.py*w-uy[kk])*K-vy[kk]*D)*dt;}
 for(var n=0;n<count;n++){ux[n]+=vx[n]*dt;uy[n]+=vy[n]*dt;}}
function poke(u,v,dx,dy,radius){radius=radius||.09;for(var k=0;k<count;k++){var ax=rest[k*2]-u,ay=rest[k*2+1]-v,w=Math.exp(-(ax*ax+ay*ay)/(radius*radius));vx[k]+=dx*w;vy[k]+=dy*w;}}
var alphaMap=null,ready=false,tex=null,visible=true,pressed=false,pu=.5,pv=.5,awake=false,lastX=0,lastY=0,hover=false;
var leanX=0,leanY=0,lvX=0,lvY=0,last=performance.now(),lastMove=0,nextNudge=0;
function toUv(x,y){var r=canvas.getBoundingClientRect();return[((x-r.left)/r.width-.5)*OVER+.5,((y-r.top)/r.height-.5)*OVER+.5];}
function solid(u,v){return alphaMap&&u>=0&&v>=0&&u<1&&v<1&&alphaMap[((v*128|0)*128+(u*128|0))*4+3]>40;}
addEventListener('pointermove',function(e){var dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;var uv=toUv(e.clientX,e.clientY);pu=uv[0];pv=uv[1];awake=true;lastMove=performance.now();
 hover=solid(pu,pv);wrap.style.cursor=pressed?'grabbing':hover?'grab':'';
 if(hover&&!pressed)poke(pu,pv,dx*.00035,dy*.00035,.07);
 if(pressed&&brush){var px=pu-brush.u,py=pv-brush.v,L=Math.hypot(px,py),lim=.24;if(L>0){var kk=lim*(1-Math.exp(-L/lim))/L;px*=kk;py*=kk;}brush.px=px;brush.py=py;}});
wrap.addEventListener('pointerdown',function(e){var uv=toUv(e.clientX,e.clientY);if(!solid(uv[0],uv[1]))return;pressed=true;takeHold(uv[0],uv[1]);try{wrap.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();});
function release(){if(!pressed)return;pressed=false;brush=null;wrap.style.cursor=hover?'grab':'';}
addEventListener('pointerup',release);addEventListener('pointercancel',release);
new IntersectionObserver(function(es){visible=es[0].isIntersecting;},{threshold:0}).observe(canvas);
new ResizeObserver(function(){var r=Math.min(devicePixelRatio||1,2),b=canvas.getBoundingClientRect();canvas.width=b.width*r;canvas.height=b.height*r;gl.viewport(0,0,canvas.width,canvas.height);}).observe(canvas);
function frame(now){requestAnimationFrame(frame);var dt=Math.min(.04,(now-last)/1000);last=now;if(!ready||!visible)return;
 // gentle idle life: breathing nudge every few seconds
 if(!reduced&&now>nextNudge){poke(.5,.62,0,.18,.2);nextNudge=now+3200;}
 var tx=awake?(pu-.5)*.014:0,ty=awake?(pv-.4)*.008:0;if(pressed&&brush){tx+=brush.px*.16;ty+=brush.py*.16;}
 tx+=Math.sin(now*.0009)*.0015;ty+=Math.sin(now*.0013)*.0022;
 lvX+=((tx-leanX)*70-lvX*8)*dt;lvY+=((ty-leanY)*70-lvY*8)*dt;leanX+=lvX*dt;leanY+=lvY*dt;
 simLeft+=dt;var steps=0;while(simLeft>=H&&steps<9){step(H);simLeft-=H;steps++;}if(steps===9)simLeft=0;
 for(var j=0;j<M;j++)for(var i=0;i<M;i++){var k=j*M+i,edge=i===0||j===0||i===N||j===N;
  sx[k]=edge?ux[k]:(ux[k]*4+ux[k-1]+ux[k+1]+ux[k-M]+ux[k+M])/8;sy[k]=edge?uy[k]:(uy[k]*4+uy[k-1]+uy[k+1]+uy[k-M]+uy[k+M])/8;}
 untangle();
 for(k=0;k<count;k++){}
 for(var k2=0,o=0;k2<count;k2++){dyn[o++]=sx[k2];dyn[o++]=sy[k2];var r=k2%M,c=k2/M|0,s=1;if(r>0&&r<N&&c>0&&c<N)s=Math.max(.86,Math.min(1.16,1-((sx[k2+1]-sx[k2-1])+(sy[k2+M]-sy[k2-M]))*1.8));dyn[o++]=s;}
 gl.bindBuffer(gl.ARRAY_BUFFER,dynBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,dyn);
 gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform2f(uLean,leanX,leanY);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);}
var im=new Image();im.crossOrigin='anonymous';im.onload=function(){
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
 [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(p){gl.texParameteri(gl.TEXTURE_2D,p[0],p[1]);});
 var a=document.createElement('canvas');a.width=a.height=128;var ac=a.getContext('2d',{willReadFrequently:true});ac.drawImage(im,0,0,128,128);alphaMap=ac.getImageData(0,0,128,128).data;
 fb.style.visibility='hidden';ready=true;requestAnimationFrame(frame);};
im.src=SRC;
})();
