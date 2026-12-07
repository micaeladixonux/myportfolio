import {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@picsart/design-system/foundation.css';
import HandoffTransition from './original/HandoffTransition';
import AgentMatchBadge from '@/components/AgentMatchBadge/AgentMatchBadge';
import {useCollaboration,dispatch,reset,start,setPhase} from './original/state';
import {isRunning,scenarios} from './original/handoffModel';
import './demo.css';
const gallery=new URLSearchParams(location.search).has('gallery');
const auto=new URLSearchParams(location.search).has('auto');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const message={id:'case-handoff',collaborationAgentId:'reel-maker',collaborationRequest:scenarios.reel.prompt};
function Demo(){
 const {handoff}=useCollaboration();
 const [active,setActive]=useState(true);
 const [showReason,setReason]=useState(false);
 const [focusedDecision,setFocusedDecision]=useState('');
 useEffect(()=>{
  if(gallery)return;
  if(!active||!isRunning(handoff.phase))return;
  const timer=setTimeout(()=>dispatch({type:'advance',run:handoff.run}),handoff.phase==='introducing'?4000:handoff.phase==='working'?3500:2400);
  return()=>clearTimeout(timer);
 },[handoff.phase,handoff.run,active]);
 useEffect(()=>{if(auto&&!reduced)start();return()=>reset();},[]);
 useEffect(()=>{
  let previous='';
  function onMessage(event:MessageEvent){
   if(event.origin!==location.origin)return;
   if(event.data?.type==='portfolio-motion'&&gallery){
    const time=event.data.time%12,phase=time<3?'joining':time<6?'receiving':time<9?'working':'complete';
    document.documentElement.classList.toggle('motion-paused',!event.data.playing);
    if(phase!==previous){setPhase(phase);useCollaboration.setState({expandedHandoffs:{'case-handoff':time>=9}});previous=phase;}
   }
   if(event.data?.type==='handoff-decision'){
    const decision=event.data.decision;setFocusedDecision(decision);
    setReason(decision==='reason');setActive(false);
    if(decision==='reason')setPhase('introducing');
    if(decision==='progress') {setPhase('joining');setActive(true);}
    if(decision==='context'){setPhase('complete');useCollaboration.setState({expandedHandoffs:{'case-handoff':true}});}
    if(decision==='control'){setPhase('receiving');dispatch({type:'stop'});setActive(true);}
    if(decision==='reset'){reset();setActive(true);setReason(false);}
   }
  }
  window.addEventListener('message',onMessage);
  parent.postMessage({type:'portfolio-demo-ready'},location.origin);
  const visibility=()=>setActive(!document.hidden);
  document.addEventListener('visibilitychange',visibility);
  return()=>{window.removeEventListener('message',onMessage);document.removeEventListener('visibilitychange',visibility);};
 },[]);
 useEffect(()=>{if(!focusedDecision||gallery)return;const target=focusedDecision==='reason'?document.querySelector('.reason'):document.querySelector('[data-testid="handoff-match-status"]');if(target){const frame=requestAnimationFrame(()=>window.scrollTo({top:window.scrollY+target.getBoundingClientRect().top-6,behavior:reduced?'auto':'smooth'}));return()=>cancelAnimationFrame(frame);}},[focusedDecision,handoff.phase]);
 useEffect(()=>{parent.postMessage({type:'handoff-state',phase:handoff.phase},location.origin);},[handoff.phase]);
 if(gallery){const resolved=['receiving','working','complete'].includes(handoff.phase);return <div className="gallery-demo"><div className="gallery-context"><span>Creative direction → Video</span><h2>The brief comes with you.</h2></div><AgentMatchBadge resolved={resolved} title={resolved?handoff.phase==='receiving'?'Handing off to Reeva':'Handed off to Reeva':'Preparing the handoff'} description={resolved?'Video creation and editing':'Getting Reeva up to speed…'} portrait={<img className="portrait" src="./reeva.png" alt="Reeva"/>}/><div className={'gallery-receipt '+(handoff.phase==='complete'?'shown':'')}><img src="./editor-image.png" alt="Approved campaign visual"/><div><strong>Summer campaign visual</strong><span>Approved · Version 2</span></div><span className="receipt-tick">✓</span></div></div>;}
 return <main className="handoff-demo"><header><div className="thread-mark"><span className="thread-dot"/> Summer campaign</div><button onClick={()=>{reset();setActive(true);setReason(false);setFocusedDecision('');window.scrollTo({top:0});}}>Restart ↺</button></header><div className="conversation"><div className="approved"><img src="./editor-image.png" alt="Approved magenta campaign direction"/><div><strong>Summer campaign visual</strong><span>Approved · Version 2</span></div></div>{handoff.phase==='ready'?<><p className="message-copy">The visual is approved. The next piece needs motion, pacing and sound.</p><button className="start" onClick={()=>{setActive(true);start();}}>Turn this into a reel</button></>:<><div className="request">{scenarios.reel.prompt}</div><div className="agent-label">Aura</div>{(showReason||handoff.phase!=='ready')&&<p className="message-copy reason">{scenarios.reel.reason}</p>}<HandoffTransition message={message as any}/>{['working','complete'].includes(handoff.phase)&&<div className="ack"><div className="agent-label">Reeva</div><p className="message-copy">{scenarios.reel.acknowledgement}</p></div>}</>}</div></main>;
}
if(gallery)document.documentElement.classList.add('gallery');
createRoot(document.getElementById('root')!).render(<Demo/>);
