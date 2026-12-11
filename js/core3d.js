/* The agent core: a liquid chrome sphere with the twelve agents in orbit. No AI runs here; it is plain WebGL.
   LLD.core.init(canvas) returns false when WebGL is missing, so the page falls back to flat art. */
(function(){
if(!window.THREE){window.LLD=window.LLD||{};LLD.core={init:()=>false,setVisible(){},setMode(){},setLayout(){},setScroll(){},focus(){}};return}
const NOISE=`vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 m289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return m289(((x*34.)+1.)*x);}vec4 tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
i=m289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 nr=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nr.x;p1*=nr.y;p2*=nr.z;p3*=nr.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
const VS=`uniform float uTime,uAmp,uFreq,uRip,uRipT;uniform vec2 uMouse;varying vec3 vN;varying vec3 vW;varying float vD;
${NOISE}
float disp(vec3 p){vec3 q=normalize(p);float n=snoise(q*uFreq+vec3(0.,0.,uTime*.22));n+=.5*snoise(q*uFreq*2.1-vec3(uTime*.16));
 float m=dot(q,normalize(vec3(uMouse,1.2)))*.5+.5;float r=sin(distance(q,normalize(vec3(uMouse,1.)))*9.-uRipT*9.)*exp(-uRipT*1.8)*uRip;
 return n*uAmp*(.65+.7*m)+r*.14;}
void main(){vec3 p=position;vec3 n=normalize(normal);vec3 t=normalize(cross(n,abs(n.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.)));vec3 b=cross(n,t);
 float e=.012;float d=disp(p);vec3 p0=p+n*d;vec3 pt=p+t*e;pt+=normalize(pt)*disp(pt);vec3 pb=p+b*e;pb+=normalize(pb)*disp(pb);
 vec3 nn=normalize(cross(pt-p0,pb-p0));vD=d;vec4 w=modelMatrix*vec4(p0,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*nn);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`uniform vec3 uA,uB,uC;uniform float uTime,uIri;varying vec3 vN;varying vec3 vW;varying float vD;
void main(){vec3 n=normalize(vN);vec3 v=normalize(cameraPosition-vW);float nv=max(dot(n,v),0.);float f=pow(1.-nv,2.);
 vec3 ir=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+f*1.1+vD*2.4+uTime*.025));vec3 l=normalize(vec3(.5,.9,.6));float dif=max(dot(n,l),0.);
 vec3 r=reflect(-v,n);float sky=smoothstep(-.2,.9,r.y);vec3 env=mix(uA,uB,sky);float band=(1.-smoothstep(0.,.04,abs(r.y-.18)))*.9;
 float sp=pow(max(dot(r,l),0.),80.);vec3 col=env*(.35+.75*dif);col=mix(col,ir,f*uIri);col+=uC*(pow(f,3.5)*1.3+band*.35);col+=vec3(sp*1.1);
 gl_FragColor=vec4(col,1.);
 #include <encodings_fragment>
}`;
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
const MODES=[{amp:.16,freq:1.3,iri:.55,spread:1,speed:1},{amp:.1,freq:3.2,iri:.9,spread:.9,speed:.6},{amp:.34,freq:1.9,iri:.75,spread:1.05,speed:1.6},{amp:.22,freq:1.1,iri:1,spread:1.45,speed:2.4}];
let R,S,C,G,core,mat,sats=[],hits=[],dust,ray,ptr=new THREE.Vector2(9,9),mouse=new THREE.Vector2(),mt=new THREE.Vector2(),visible=true,mode=0,layout='hero',scroll=0;
let cur={...MODES[0]},hover=null,ripT=9,t0=performance.now(),last=t0,canvas,api;
function envMap(){const s=new THREE.Scene();const g=new THREE.SphereGeometry(10,32,16);
 s.add(new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{a:{value:lin('#0b0c10')},b:{value:lin('#1b2cff')},c:{value:lin('#f4f5f7')}},
  vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a,b,c;varying vec3 p;void main(){float y=normalize(p).y;vec3 col=mix(a,b,smoothstep(-.6,.2,y));col=mix(col,c,smoothstep(.55,.95,y));gl_FragColor=vec4(col,1.);}'})));
 const pl=(x,y,z,w,h,col,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:lin(col).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 pl(6,5,4,5,2.5,'#ffffff',3);pl(-6,2,-3,3,4,'#d4ff3f',1.6);pl(0,-6,5,8,1,'#7fb2ff',1.2);
 const pm=new THREE.PMREMGenerator(R);const t=pm.fromScene(s,.03).texture;pm.dispose();return t}
function shapeGeo(k){return k===0?new THREE.SphereGeometry(.2,32,16):k===1?new THREE.BoxGeometry(.3,.3,.3,1,1,1):new THREE.TorusGeometry(.17,.07,16,48)}
function build(){const small=Math.min(innerWidth,innerHeight)<700;
 G=new THREE.Group();S.add(G);
 mat=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{uTime:{value:0},uAmp:{value:.16},uFreq:{value:1.3},uRip:{value:0},uRipT:{value:9},uMouse:{value:new THREE.Vector2()},
  uA:{value:lin('#0b0c10')},uB:{value:lin('#e8ecff')},uC:{value:lin('#d4ff3f')},uIri:{value:.55}}});
 core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,small?28:44),mat);core.name='core';G.add(core);
 const env=envMap();
 (LLD.ORBIT||LLD.AGENTS).forEach((a,i)=>{const piv=new THREE.Group();const tilt=(i%4-1.5)*.32,inc=((i*37)%11)/11*Math.PI;piv.rotation.set(tilt,inc,0);G.add(piv);
  const r=2.15+(i%3)*.42;const m=new THREE.Mesh(shapeGeo(a.seed%3),new THREE.MeshStandardMaterial({color:lin(a.color),metalness:.55,roughness:.22,envMap:env,envMapIntensity:1.2}));
  m.position.x=r;piv.add(m);const h=new THREE.Mesh(new THREE.SphereGeometry(.36,8,6),new THREE.MeshBasicMaterial({visible:false}));m.add(h);h.userData.i=i;hits.push(h);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.004,4,160),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.14}));ring.rotation.x=Math.PI/2;piv.add(ring);
  sats.push({a,piv,m,ring,r,ang:i*.9,spd:.11+((i*13)%7)*.02})});
 const N=small?260:520,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*2-1,t=Math.random()*6.283,rr=3+Math.random()*5;const s=Math.sqrt(1-u*u);pos.set([Math.cos(t)*s*rr,u*rr*.7,Math.sin(t)*s*rr],i*3)}
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pos,3));
 dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xffffff,size:.025,transparent:true,opacity:.55,depthWrite:false}));G.add(dust);
 S.add(new THREE.HemisphereLight(0xeef0ff,0x0b0c10,.7));const dl=new THREE.DirectionalLight(0xffffff,1.6);dl.position.set(3,4,5);S.add(dl)}
function size(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();place()}
function place(){const wide=(canvas.clientWidth||innerWidth)>900;
 const tg=layout==='hero'?(wide?[2.1,0,0,1]:[0,-.6,0,.82]):layout==='left'?(wide?[-2.4,0,0,.95]:[0,1.4,0,.62]):[0,0,0,1];G.userData.tg=tg}
function pick(){ray.setFromCamera(ptr,C);const h=ray.intersectObjects(hits,false)[0];return h?sats[h.object.userData.i]:null}
function frame(n){requestAnimationFrame(frame);if(!visible||document.hidden){last=n;return}
 const dt=Math.min(.05,(n-last)/1000);last=n;const t=(n-t0)/1000,M=MODES[mode],k=1-Math.pow(.02,dt);
 for(const key in M)cur[key]+=(M[key]-cur[key])*k;
 mouse.lerp(mt,1-Math.pow(.05,dt));const U=mat.uniforms;U.uTime.value=t;U.uAmp.value=cur.amp;U.uFreq.value=cur.freq;U.uIri.value=cur.iri;U.uMouse.value.copy(mouse);
 ripT+=dt;U.uRipT.value=ripT;U.uRip.value=ripT<4?1:0;
 const tg=G.userData.tg||[0,0,0,1],sc=tg[3]*(1-scroll*.25);G.position.x+=(tg[0]-G.position.x)*k;G.position.y+=(tg[1]+scroll*1.2-G.position.y)*k;G.scale.setScalar(G.scale.x+(sc-G.scale.x)*k);
 core.rotation.y+=dt*.12;core.rotation.x+=((mouse.y*.35)-core.rotation.x)*k;G.rotation.y+=((mouse.x*.3+scroll*.8)-G.rotation.y)*k;
 sats.forEach(s=>{s.ang+=dt*s.spd*cur.speed;const r=s.r*cur.spread;s.m.position.set(Math.cos(s.ang)*r,0,Math.sin(s.ang)*r);s.ring.scale.setScalar(cur.spread);s.m.rotation.x+=dt*.6;s.m.rotation.y+=dt*.4;
  const on=hover===s;s.m.scale.setScalar(s.m.scale.x+((on?1.6:1)-s.m.scale.x)*k)});
 dust.rotation.y+=dt*.02;
 R.render(S,C);
 if(api.onHover){const h=pick();if(h!==hover){hover=h;canvas.style.cursor=h?'pointer':'';api.onHover(h?h.a:null)}
  if(hover){const v=new THREE.Vector3();hover.m.getWorldPosition(v);v.project(C);api.onMove&&api.onMove((v.x*.5+.5)*canvas.clientWidth,(-v.y*.5+.5)*canvas.clientHeight)}}}
function setPtr(e){const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=-(e.clientY-r.top)/r.height*2+1;mt.set(x,y);if(e.target===canvas)ptr.set(x,y);else ptr.set(9,9)}
api={init(cv){canvas=cv;if(!window.THREE)return false;
  try{R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})}catch(e){return false}
  R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.outputEncoding=THREE.sRGBEncoding;R.setClearColor(0x1b2cff,1);
  S=new THREE.Scene();S.fog=new THREE.Fog(0x1b2cff,8,16);C=new THREE.PerspectiveCamera(38,1,.1,60);C.position.set(0,.4,8.2);C.lookAt(0,0,0);ray=new THREE.Raycaster();
  build();size();addEventListener('resize',size);
  addEventListener('pointermove',setPtr,{passive:true});
  canvas.addEventListener('pointerdown',e=>{setPtr(e);const h=pick();if(h){api.onPick&&api.onPick(h.a);return}ripT=0});
  canvas.addEventListener('pointerleave',()=>{ptr.set(9,9)});
  requestAnimationFrame(n=>{last=n;frame(n)});return true},
 setVisible(v){visible=v},setMode(i){mode=Math.max(0,Math.min(MODES.length-1,i));ripT=0},setLayout(l){layout=l;place()},setScroll(p){scroll=p},
 focus(id){const s=sats.find(x=>x.a.id===id);hover=s||null},
 get state(){return{mode,layout,visible,hover:hover&&hover.a.id,cam:C,scene:S,sats}},onHover:null,onMove:null,onPick:null};
window.LLD=window.LLD||{};LLD.core=api;
})();
