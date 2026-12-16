import {useEffect,useRef} from 'react';import {gsap} from 'gsap';
export default function Cursor(){
 const d=useRef(),g=useRef(),t=useRef();
 useEffect(()=>{
  if(!matchMedia('(pointer:fine)').matches)return;
  const h=document.documentElement;h.classList.add('cx');gsap.set([d.current,g.current],{xPercent:-50,yPercent:-50});
  const q=(e,du,ea)=>[gsap.quickTo(e,'x',{duration:du,ease:ea}),gsap.quickTo(e,'y',{duration:du,ease:ea})],[xd,yd]=q(d.current,.08,'none'),[xg,yg]=q(g.current,.45,'power3');
  const mv=e=>{d.current.style.opacity=g.current.style.opacity=1;xd(e.clientX);yd(e.clientY);xg(e.clientX);yg(e.clientY);ov(e)};
  const ov=e=>{const el=e.target.closest&&e.target.closest('a,button,input,summary,label,[data-cur]'),lab=el&&el.dataset.cur;g.current.classList.toggle('h',!!el);g.current.classList.toggle('big',!!lab);t.current.textContent=lab||''};
  const dn=()=>g.current.classList.add('p'),up=()=>g.current.classList.remove('p');
  addEventListener('pointermove',mv);addEventListener('pointerover',ov);addEventListener('pointerdown',dn);addEventListener('pointerup',up);
  return()=>{h.classList.remove('cx');removeEventListener('pointermove',mv);removeEventListener('pointerover',ov);removeEventListener('pointerdown',dn);removeEventListener('pointerup',up)}
 },[]);
 return <><div ref={g} className="cg" aria-hidden="true"><span ref={t}/></div><div ref={d} className="cd" aria-hidden="true"/></>}
