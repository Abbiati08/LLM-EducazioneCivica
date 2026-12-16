import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {SplitText} from 'gsap/SplitText';import {ScrambleTextPlugin} from 'gsap/ScrambleTextPlugin';
import Lenis from 'lenis';
import Galaxy from './rb/Galaxy.jsx';import DecryptedText from './rb/DecryptedText.jsx';
import ScrollFloat from './rb/ScrollFloat.jsx';import ScrambledText from './rb/ScrambledText.jsx';import SpotlightCard from './rb/SpotlightCard.jsx';
import D from './content.json';
import Globe from './Globe.jsx';import Cursor from './Cursor.jsx';import Loader from './Loader.jsx';import Logo from './Logo.jsx';
gsap.registerPlugin(ScrollTrigger,SplitText,ScrambleTextPlugin);
const W=['divano','letto','tetto','pavimento','frigorifero'],L=[3,2.4,1.6,1.2,-.5];
const pr=t=>{const e=L.map(x=>Math.exp(x/t)),s=e.reduce((a,b)=>a+b);return e.map(x=>x/s)};
const rm=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const Cards=({a,cls})=><div className="grid">{a.map(([t,p])=><SpotlightCard key={t} className="sc" spotlightColor="rgba(142,124,255,.5)"><h3>{t}</h3><p>{p}</p></SpotlightCard>)}</div>;
const H=({children})=><ScrollFloat animationDuration={1} ease="back.inOut(2)" stagger={0.03}>{children}</ScrollFloat>;
const Lead=({children})=><div className="lead"><ScrambledText radius={90} duration={1} speed={.5} scrambleChars=".:" fontFamily="inherit">{children}</ScrambledText></div>;
export default function App(){
 const lnR=useRef(),[ready,setReady]=useState(rm),[t,setT]=useState(1),[cur,setCur]=useState(0),[auto,setAuto]=useState(!rm),[tab,setTab]=useState(0),[ck,setCk]=useState(()=>D.C.map(()=>false));
 const p=pr(t),pick=()=>{const r=Math.random();let a=0;for(let i=0;i<p.length;i++){a+=p[i];if(r<=a)return i}return 0};
 useEffect(()=>{if(!auto)return;const i=setInterval(()=>{if(!document.hidden)setCur(pick())},3000);return()=>clearInterval(i)});
 useEffect(()=>{window.dispatchEvent(new Event('llm-fire'))},[cur]);
 const n=ck.filter(Boolean).length;
 useEffect(()=>{
  let ln;if(!rm){ln=new Lenis({lerp:.09});lnR.current=ln;ln.stop();ln.on('scroll',ScrollTrigger.update);gsap.ticker.add(tm=>ln.raf(tm*1000));gsap.ticker.lagSmoothing(0)}
  const ctx=gsap.context(()=>{
   gsap.to('#pg',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.2}});
   document.querySelectorAll('[data-n]').forEach(e=>{const o={v:0},s=e.dataset.s;gsap.to(o,{v:+e.dataset.n,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:e,start:'top 90%',once:true},onUpdate:()=>{e.textContent=Math.round(o.v).toLocaleString('it-IT')+s}})});
   document.querySelectorAll('#hub .ln').forEach(l=>{const L=l.getTotalLength();gsap.set(l,{strokeDasharray:L,strokeDashoffset:L})});
   gsap.timeline({scrollTrigger:{trigger:'#hub',start:'top 80%',end:'center 55%',scrub:.6}}).to('#hub .ln',{strokeDashoffset:0,stagger:.12,ease:'none'}).from('#hub .nd rect,#hub .nd text',{opacity:0,stagger:.04},.2);
   gsap.to('.tlf',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 70%',end:'bottom 60%',scrub:.4}});
   document.querySelectorAll('#tl li').forEach(li=>ScrollTrigger.create({trigger:li,start:'top 70%',onEnter:()=>li.classList.add('on'),onLeaveBack:()=>li.classList.remove('on')}));
  });
  const go=e=>{const a=e.target.closest('a[href^="#"]');if(!a||!ln)return;const el=document.querySelector(a.getAttribute('href'));if(el){e.preventDefault();ln.scrollTo(el,{offset:-60})}};
  document.addEventListener('click',go);
  return()=>{document.removeEventListener('click',go);ctx.revert();ln&&ln.destroy()}
 },[]);
 const E=D.E[tab];
 return <>
 {!rm&&<Loader onDone={()=>{lnR.current&&lnR.current.start();setReady(true);window.dispatchEvent(new Event('llm-boot'));gsap.from('.hero .k,.hero .sub,.hero .cta',{y:36,opacity:0,stagger:.14,duration:1.1,ease:'power3.out'})}}/>}
 <Cursor/>
 <div id="pg"/>
 <div className="bg" aria-hidden="true"><Galaxy hueShift={250} density={1} glowIntensity={.35} saturation={.6} starSpeed={.4} speed={.8} mouseRepulsion mouseInteraction repulsionStrength={2} twinkleIntensity={.4} rotationSpeed={.05}/></div>
 <header><nav><b className="brand"><Logo/>AI in chiaro</b><a href="#llm">LLM</a><a href="#mcp">MCP</a><a href="#etica">Etica</a><a href="#norme">Norme</a><a href="#pratica">In pratica</a><a href="#fonti">Fonti</a></nav></header>
 <main>
 <div className="hero">
  <div className="globe"><Globe/></div>
  <div className="w">
   <p className="k">LLM, MCP ed etica dell’AI: la guida · dicembre 2026</p>
   <h1><DecryptedText key={'h'+ready} text="Dentro la macchina che scrive" animateOn="view" sequential speed={38} revealDirection="start"/></h1>
   <p className="sub">Un LLM scrive prevedendo, un token alla volta, la parola che viene dopo. Collegato agli strumenti con MCP, passa dal testo all’azione. Questa guida spiega come funziona, dove sbaglia e quali regole lo riguardano, tra AI Act e legge italiana.</p>
   <div className="cta"><a className="btn" href="#prova">Fai una prova</a><a className="btn ghost" href="#llm">Come funziona</a></div>
   
  </div></div>
 <section id="prova"><div className="w"><H>Un LLM scrive indovinando</H>
  <Lead>Dopo una frase, il modello assegna una probabilità a ogni parola possibile e ne sceglie una. La temperatura decide quanto rischiare: muovila e guarda cambiare le barre.</Lead>
  <div className="two"><p className="big">Il gatto dorme sul <span className="tok" aria-live="polite"><DecryptedText key={W[cur]} text={W[cur]} animateOn="view" sequential speed={45} revealDirection="start"/></span></p>
  <div className="demo"><div>{W.map((w,i)=><div key={w} className={'bar'+(i===cur?' sel':'')}><span>{w}</span><i style={{width:p[i]*100+'%'}}/><span>{Math.round(p[i]*100)}%</span></div>)}</div>
    <div className="ctl"><label>Temperatura <b>{t.toFixed(1)}</b> <input type="range" min=".2" max="2" step=".1" value={t} onChange={e=>{setAuto(false);setT(+e.target.value)}}/></label><button className="btn" type="button" onClick={()=>{setAuto(false);setCur(pick())}}>Scegli il prossimo token</button></div></div></div></div></section>
 <div className="band"><div className="w g4">
  <div><div className="st"><b data-n="400" data-s="M">400M</b></div><p>download mensili degli SDK MCP</p></div>
  <div><div className="st"><b data-n="2000" data-s="+">2.000+</b></div><p>casi di contenuti AI inventati nei tribunali</p></div>
  <div><div className="st"><b data-n="950" data-s=" TWh">950 TWh</b></div><p>consumo dei data center previsto al 2030</p></div>
  <div><div className="st">10 ott 2025</div><p>entra in vigore la legge italiana sull’AI</p></div></div></div>
 <section id="llm"><div className="w"><H>Un predittore di token, enorme e addestrato</H>
  <Lead>Un LLM non legge parole ma frammenti di testo chiamati token. Dal compito di prevedere il token successivo, su scala gigantesca, emergono capacità linguistiche e di ragionamento sorprendenti.</Lead>
  <Cards a={D.steps}/><h3 className="sub3">Cosa ne consegue</h3><Cards a={D.limits}/>
  <div style={{marginTop:30}}>{D.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
 <section id="mcp"><div className="w"><H>MCP, la porta USB-C dell’AI</H>
  <div className="two" style={{marginTop:30}}><div><Lead>Prima di MCP ogni integrazione era su misura. Ora un client con un LLM parla con qualunque server MCP.</Lead>
   <p><b>Tool</b>, azioni invocabili. <b>Resources</b>, dati da leggere. <b>Prompt</b>, istruzioni riutilizzabili.</p>
   <p style={{color:'var(--mut)'}}>Nato in Anthropic a novembre 2024, dal 9 dicembre 2025 è governato dalla Linux Foundation tramite l’Agentic AI Foundation (AAIF).</p></div>
   <svg id="hub" viewBox="0 0 640 440" role="img" aria-label="MCP al centro, collegato a calendario, database, file, email, codice e CRM">
    <g>{[[550,220],[435,350],[205,350],[90,220],[205,90],[435,90]].map(([x,y])=><line key={x+'-'+y} className="ln" x1="320" y1="220" x2={x} y2={y}/>)}</g>
    <circle cx="320" cy="220" r="62" fill="var(--ac)"/><text x="320" y="233" textAnchor="middle" fontFamily="Syne,sans-serif" fontWeight="800" fontSize="34" fill="#06040F">MCP</text>
    <g className="nd">{[['Calendario',480,200],['Database',365,330],['File',135,330],['Email',20,200],['Codice',135,70],['CRM',365,70]].map(([l,x,y])=><g key={l}><rect x={x} y={y} width="140" height="40" rx="20"/><text x={x+70} y={y+27}>{l}</text></g>)}</g></svg></div>
  <div className="sp" style={{marginTop:34}}>{D.spec.map(([a,b])=><div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
  <h3 className="sub3">Sicurezza: dal testo sbagliato all’azione sbagliata</h3><Cards a={D.sec}/></div></section>
 <section id="etica"><div className="w"><H>Otto temi da non ignorare</H>
  <Lead>L’etica non è un accessorio: ogni tema ha conseguenze concrete, ormai anche giuridiche.</Lead>
  <div className="tabs" role="tablist">{D.E.map((e,i)=><button key={e[0]} role="tab" aria-selected={i===tab} onClick={()=>setTab(i)}>{e[0]}</button>)}</div>
  <SpotlightCard className="panel" spotlightColor="rgba(255,179,71,.45)"><div key={tab}><h3>{E[0]}</h3><b>{E[1]}</b><p>{E[2]}</p></div></SpotlightCard></div></section>
 <section id="norme"><div className="w"><H>AI Act europeo e legge italiana</H>
  <Lead>Il Digital Omnibus, Regolamento (UE) 2026/1744, in vigore dal 27 luglio 2026, ha spostato alcune scadenze senza cambiare l’impianto basato sul rischio. Rinvio non significa pausa.</Lead>
  <div className="two" style={{alignItems:'start'}}>
   <ul className="tl" id="tl"><i className="tlf"/>{D.tl.map(([d,a,b])=><li key={a} className={d?'done':''}><b>{a}</b><span>{b}</span></li>)}</ul>
   <SpotlightCard className="sc" spotlightColor="rgba(142,124,255,.5)"><h3>Legge 132/2025, dal 10 ottobre 2025</h3>
    <p>La prima legge quadro nazionale in Europa: centralità della persona, trasparenza e sicurezza.</p><p>AgID e ACN vigilano, con Banca d’Italia, CONSOB e IVASS nei rispettivi settori.</p>
    <p>Art. 4: minori. Art. 11: informativa ai lavoratori. Art. 13: i professionisti dichiarano l’uso dell’AI al cliente. Nuovo reato di deepfake illecito.</p><p style={{fontSize:15}}>Contenuto informativo, non consulenza legale.</p></SpotlightCard></div></div></section>
 <section id="pratica"><div className="w"><H>Il decalogo dell’uso consapevole</H>
  <Lead>Spunta ciò che già fai. Il punteggio resta solo su questa pagina.</Lead>
  <div className="chk">{D.C.map((c,i)=><label key={c}><input type="checkbox" checked={ck[i]} onChange={()=>setCk(ck.map((v,j)=>j===i?!v:v))}/><span>{c}</span></label>)}</div>
  <div className="prog"><i style={{width:n*10+'%'}}/></div><p style={{color:'var(--mut)',margin:0}}>{n} su 10{n===10?': ottimo, ora condividi la guida':''}</p></div></section>
 <section id="fonti"><div className="w"><H>Da dove arrivano le informazioni</H>
  <ul style={{paddingLeft:20,marginTop:28}}>{D.fonti.map(f=><li key={f}>{f}</li>)}</ul>
  <p>Il settore cambia in fretta: ricontrolla specifiche e scadenze sulle fonti ufficiali. Le cifre sui casi giudiziari sono prevalentemente statunitensi e le spiegazioni tecniche semplificano molti dettagli.</p></div></section>
 </main>
 <footer><div className="w">Realizzato da Abbiati Andrea &amp; Poli Federico © · Dati aggiornati al 14 dicembre 2026</div></footer></>}
