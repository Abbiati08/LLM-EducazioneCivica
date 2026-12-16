import {useEffect,useRef} from 'react';import * as THREE from 'three';import {gsap} from 'gsap';
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
export default function Globe(){
 const ref=useRef();
 useEffect(()=>{
  const el=ref.current,R=new THREE.WebGLRenderer({antialias:true,alpha:true}),pr=Math.min(devicePixelRatio,2);
  R.setPixelRatio(pr);el.appendChild(R.domElement);R.domElement.style.cssText='width:100%;height:100%;display:block';
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(42,1,.1,100),G=new THREE.Group();C.position.z=7.5;S.add(G);if(!rm)G.scale.setScalar(.001);
  const sm=innerWidth<700,N=sm?150:280,P=[];
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;P.push(new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(2))}
  const adj=P.map(()=>[]),ed=[];
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(P[i].distanceTo(P[j])<(sm?.95:.7)){ed.push(i,j);adj[i].push(j);adj[j].push(i)}
  const act=new Float32Array(N),pg=new THREE.BufferGeometry(),aa=new THREE.BufferAttribute(act,1);
  pg.setAttribute('position',new THREE.Float32BufferAttribute(P.flatMap(v=>[v.x,v.y,v.z]),3));pg.setAttribute('a',aa);
  G.add(new THREE.Points(pg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{u:{value:pr}},
   vertexShader:'attribute float a;uniform float u;varying float vA,vF;void main(){vA=a;vec4 m=modelViewMatrix*vec4(position,1.);vF=mix(1.,.3,clamp((-m.z-5.5)/4.,0.,1.));gl_PointSize=(4.+16.*a)*u*(7.5/-m.z);gl_Position=projectionMatrix*m;}',
   fragmentShader:'varying float vA,vF;void main(){float d=length(gl_PointCoord-.5);float m=smoothstep(.5,0.,d);vec3 c=mix(vec3(.56,.49,1.),vec3(1.,.72,.3),vA);gl_FragColor=vec4(c*(.7+1.3*vA)*vF,m*(.55+.45*vA));}'})));
  const lg=new THREE.BufferGeometry(),lp=new Float32Array(ed.length*3),lc=new Float32Array(ed.length*3),la=new THREE.BufferAttribute(lc,3);
  ed.forEach((k,n)=>lp.set([P[k].x,P[k].y,P[k].z],n*3));lg.setAttribute('position',new THREE.BufferAttribute(lp,3));lg.setAttribute('color',la);
  G.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));
  const core=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.05,1)),new THREE.LineBasicMaterial({color:0xffb347,transparent:true,opacity:.5,blending:THREE.AdditiveBlending}));G.add(core);
  const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,200,120,.9)');gr.addColorStop(.25,'rgba(255,160,60,.3)');gr.addColorStop(.6,'rgba(255,160,60,.06)');gr.addColorStop(1,'rgba(255,160,60,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));G.add(glow);
  let waves=[],hit=null,mx=0,my=0,vis=true,raf;const now=()=>performance.now()/1e3,ray=new THREE.Raycaster(),sph=new THREE.Sphere(new THREE.Vector3(),2),tmp=new THREE.Vector3();
  const fire=i=>{const h=new Int16Array(N).fill(-1),q=[i];h[i]=0;for(let k=0;k<q.length;k++)adj[q[k]].forEach(v=>{if(h[v]<0){h[v]=h[q[k]]+1;q.push(v)}});waves.push({t:now(),h})};
  const rnd=()=>fire(Math.floor(Math.random()*N));
  const near=()=>{if(!hit)return Math.floor(Math.random()*N);let b=0,bd=9;P.forEach((p,i)=>{const d=p.distanceTo(hit);if(d<bd){bd=d;b=i}});return b};
  const pm=e=>{const b=el.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height)*2+1),C);
   sph.radius=2*G.scale.x;G.updateMatrixWorld();hit=ray.ray.intersectSphere(sph,tmp)?G.worldToLocal(tmp.clone()):null;hit?el.dataset.cur='attiva':delete el.dataset.cur};
  const wm=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};
  const lv=()=>{hit=null;delete el.dataset.cur},ck=()=>fire(near()),fr=()=>rnd(),bt=()=>{gsap.to(G.scale,{x:1,y:1,z:1,duration:2,ease:'elastic.out(1,.65)'});setTimeout(()=>fire(near()),500)};
  el.addEventListener('pointermove',pm);el.addEventListener('pointerleave',lv);el.addEventListener('click',ck);addEventListener('pointermove',wm);addEventListener('llm-fire',fr);addEventListener('llm-boot',bt);
  const ro=new ResizeObserver(()=>{const w=el.clientWidth,h=el.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()});ro.observe(el);
  const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(el);const iv=setInterval(()=>{if(vis&&!document.hidden)rnd()},3200);
  const tick=()=>{raf=requestAnimationFrame(tick);if(!vis||document.hidden)return;const t=now();
   if(!rm){G.rotation.y+=.0022+mx*.003;G.rotation.x+=(my*.5-G.rotation.x)*.05}
   for(let i=0;i<N;i++)act[i]*=.955;
   waves=waves.filter(w=>t-w.t<5);waves.forEach(w=>{const f=(t-w.t)*9;for(let i=0;i<N;i++)if(Math.abs(f-w.h[i])<.7)act[i]=1});
   if(hit)for(let i=0;i<N;i++){const d=P[i].distanceTo(hit);if(d<.9)act[i]=Math.max(act[i],1-d/.9)}
   aa.needsUpdate=true;let s=0;for(let i=0;i<N;i++)s+=act[i];
   for(let v=0;v<ed.length;v++){const a=act[ed[v]];lc[v*3]=.12+.88*a;lc[v*3+1]=.1+.55*a;lc[v*3+2]=.32-.12*a}la.needsUpdate=true;
   core.rotation.y-=.005;core.rotation.x+=.003;glow.scale.setScalar(2.4+.25*Math.sin(t*2)+Math.min(s/N*4,1));R.render(S,C)};
  tick();
  return()=>{cancelAnimationFrame(raf);clearInterval(iv);ro.disconnect();io.disconnect();el.removeEventListener('pointermove',pm);el.removeEventListener('pointerleave',lv);el.removeEventListener('click',ck);removeEventListener('pointermove',wm);removeEventListener('llm-fire',fr);removeEventListener('llm-boot',bt);R.dispose();R.domElement.remove()}
 },[]);
 return <div ref={ref} style={{width:'100%',height:'100%'}}/>}
