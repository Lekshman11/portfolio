'use client';
import { useLayoutEffect, useRef, useState } from 'react';

import gsap from 'gsap';
import { contact } from '../data/contact';

export default function Landing() {
 const root = useRef<HTMLDivElement>(null);
 const intro = useRef<HTMLDivElement>(null);
 const animation = useRef<gsap.core.Timeline | null>(null);
 const [playing, setPlaying] = useState(false);
 useLayoutEffect(() => {
   const context = gsap.context(() => {
     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
       gsap.set(intro.current, { autoAlpha: 0, pointerEvents: 'none' });
       setPlaying(false);
       return;
     }
     if (sessionStorage.getItem('lekshman-intro') || window.location.hash) {setPlaying(false);return;}
     sessionStorage.setItem('lekshman-intro','1');
     setPlaying(true);
     const tl = gsap.timeline({defaults:{ease:'power3.inOut'}, onComplete:()=>setPlaying(false)});
     animation.current = tl;
     tl.set(intro.current,{autoAlpha:1,yPercent:0,pointerEvents:'auto'})
       .set('.intro-word',{yPercent:110})
       .to('.intro-word',{yPercent:0,duration:.35})
       .to(intro.current,{yPercent:-100,duration:.55},.45)
       .set(intro.current,{autoAlpha:0,pointerEvents:'none'});
   },root);
   return () => { context.revert(); animation.current=null; };
 },[]);
 return <div ref={root} className="landing">
   <section className="engineering-hero wrap" id="home" tabIndex={-1} aria-label="Lekshman portfolio introduction">
     <div className="hero-editorial">
       <div className="hero-copy">
         <p className="hero-location">Trichy, India</p>
         <h1>Lekshman S.</h1>
         <h2>Software Engineer &amp;<br className="desktop-break"/> Applied AI</h2>
         <p className="hero-description">I build reliable backend systems, full-stack applications and practical AI tools.</p>
         <div className="hero-actions">
           <a className="primary-button" href="#work">Explore my work</a>
           <a className="outline-button" href={contact.resume} download="Lekshman_S_Resume.pdf">Résumé</a>
         </div>
       </div>
       <div className="paper-visual" role="img" aria-label="Engineering system diagram: interface communicates with API, which communicates with data">
         <div className="paper-back"/>
         <div className="paper-front">
           <div className="paper-flow"><span>Interface</span><i aria-hidden="true"><b/></i><span>API</span><i aria-hidden="true"><b/></i><span>Data</span></div>
         </div>
       </div>
     </div>
     <div className="hero-stack">Java <span>·</span> Spring Boot <span>·</span> React <span>·</span> Applied AI</div>
   </section>
   <div className="intro" ref={intro} aria-hidden="true">
     <div className="intro-mask"><div className="intro-word wordmark">LEKSHMAN</div></div>
   </div>
   {playing && <button className="skip" onClick={()=>{animation.current?.progress(1);setPlaying(false)}}>Skip intro</button>}
 </div>;
}
