import {useEffect,useRef} from 'react';import {gsap} from 'gsap';import Logo from './Logo.jsx';
const TK=['Capire','gli','LLM,','MCP','ed','etica','dell’AI'];
export default function Loader({onDone}){
 const r=useRef();
 useEffect(()=>{
  const c=gsap.context(()=>{
   const o={v:0},cnt=r.current.querySelector('.cnt');
   r.current.querySelectorAll('[data-d]').forEach(e=>{const l=e.getTotalLength();gsap.set(e,{strokeDasharray:l,strokeDashoffset:l})});
   gsap.timeline()
    .to('[data-d]',{strokeDashoffset:0,duration:1.4,stagger:.2,ease:'power2.inOut'})
    .from('.nuc',{scale:0,svgOrigin:'24 24',duration:.7,ease:'back.out(3)'},.9)
    .to('.pmt',{duration:1.5,scrambleText:{text:'> scrivi una guida su LLM, MCP ed etica dell’AI',chars:'01▌▍',speed:.7}},.4)
    .from('.chip',{opacity:0,y:20,scale:.6,stagger:.22,duration:.4,ease:'back.out(2)'},1.2)
    .to(o,{v:1,duration:2.8,ease:'power1.inOut',onUpdate:()=>{cnt.textContent=Math.round(o.v*128000).toLocaleString('it-IT');gsap.set('.bar2',{scaleX:o.v})}},.2)
    .to('.ld-in',{opacity:0,y:-24,duration:.5},'>+.15')
    .to('.col',{yPercent:-101,duration:1,stagger:{each:.07,from:'center'},ease:'expo.inOut'},'<.1')
    .add(onDone,'<.5').set(r.current,{display:'none'});
  },r);
  return()=>c.revert();
 },[]);
 return <div ref={r} className="ld" aria-hidden="true"><div className="cols">{Array.from({length:8},(_,i)=><div key={i} className="col"/>)}</div>
  <div className="ld-in"><Logo size={96}/><div className="pmt">&nbsp;</div><div className="chips">{TK.map(t=><span key={t} className="chip">{t}</span>)}</div>
  <div className="ctx">contesto <b className="cnt">0</b> / 128.000 token</div><div className="bar2"/></div></div>}
