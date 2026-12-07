import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Text} from '@picsart/design-system/components/Text';
import '@picsart/design-system/foundation.css';
import '@original/canvas-preview/chat-first/global.scss';
import '@original/canvas-preview/skin.scss';
import AgentMatchBadge from '@/components/AgentMatchBadge/AgentMatchBadge';
import AgentAvatar from '@/components/AgentAvatar';
import HomeStarters from './original/HomeStarters';
import {StarterPlayback} from './original/state';
import {homeStarters} from './original/starters';
import {matchHomeSpecialist} from './original/matching';
import miraImage from './original/assets/mira.png';
import './player.css';

const DURATION=12;
const REST=8;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URLSearchParams(location.search);
const still=params.has('at')?Math.max(0,Number(params.get('at'))||0):null;
const brand=homeStarters.find(starter=>starter.id==='brand')!;
const match=matchHomeSpecialist(brand.prompt,[{agent_id:'brand-builder',agent_name:'Mira',display_name:'AI Brand Designer and Logo Designer Agent',agent_role:'Brand designer'}] as any)!;
const ease=(value:number)=>{const t=Math.min(1,Math.max(0,value));return t*t*(3-2*t);};

function MatchingPlayer(){
 const [phase,setPhase]=useState('starter');
 const surface=useRef<HTMLElement>(null);
 const clock=useRef({time:still??(reduced.matches?REST:0),external:false,last:0,playing:!reduced.matches});
 const apply=()=>{
  const t=((clock.current.time%DURATION)+DURATION)%DURATION;
  const next=t<3?'starter':t<5?'search':'matched';
  setPhase(next);
  const root=surface.current;if(!root)return;
  const end=1-ease((t-11.3)/.7);
  const tap=ease((t-2.1)/.22)*(1-ease((t-2.5)/.3));
  root.style.setProperty('--shot-opacity',String(end));
  root.style.setProperty('--shot-scale',String(next==='starter'?1+ease(t/2.2)*.035-tap*.015:1));
  root.style.setProperty('--tap-opacity',String(tap));
  root.style.setProperty('--tap-scale',String(.7+ease((t-2.1)/.7)*1.2));
  const reveal=ease((t-6)/.65);
  root.style.setProperty('--reply-opacity',String(next==='matched'?reveal:0));
  root.style.setProperty('--reply-offset',`${(1-reveal)*8}px`);
  root.dataset.time=t.toFixed(3);root.dataset.playing=String(clock.current.playing);
  const local=t-(next==='starter'?0:next==='search'?3:5);
  // Native keyframes are clocked rather than left running behind a flipped card.
  for(const animation of document.getAnimations()){
   animation.pause();animation.currentTime=Math.max(0,local*1000);
  }
 };
 useLayoutEffect(apply,[phase]);
 useEffect(()=>{
  let frame=0;
  const tick=(now:number)=>{
   const state=clock.current;
   if(!state.external&&still===null&&state.playing&&!document.hidden){
    if(state.last)state.time+=Math.min((now-state.last)/1000,.1);
    apply();
   }
   state.last=now;
   frame=requestAnimationFrame(tick);
  };
  const message=(event:MessageEvent)=>{
   if(event.origin!==location.origin||event.source!==parent||event.data?.type!=='portfolio-motion')return;
   if(!Number.isFinite(event.data.time)||typeof event.data.playing!=='boolean')return;
   clock.current.external=true;clock.current.time=event.data.time;
   clock.current.playing=event.data.playing;apply();
  };
  const preference=()=>{if(clock.current.external)return;clock.current.playing=!reduced.matches;if(reduced.matches)clock.current.time=REST;apply();};
  window.addEventListener('message',message);reduced.addEventListener('change',preference);
  apply();frame=requestAnimationFrame(tick);
  parent.postMessage({type:'portfolio-demo-ready',duration:DURATION,restingTime:REST},location.origin);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('message',message);reduced.removeEventListener('change',preference);};
 },[]);
 const start=()=>{clock.current.time=3;clock.current.last=0;apply();};
 return <main ref={surface} className="matching-player" data-phase={phase} aria-label="Matching a brand brief with Mira">
  <div className="shot">
   {phase==='starter'?<div className="starter-shot">
    <StarterPlayback.Provider value={{start,disabled:false}}><HomeStarters/></StarterPlayback.Provider>
    <span className="tap-ring" aria-hidden="true"/>
   </div>:<div className="matching-shot">
    <AgentMatchBadge resolved={phase==='matched'} title={phase==='matched'?'Matched with Mira':'Finding your specialist'} description={phase==='matched'?match.reason:'Pairing your idea with the right expertise…'} portrait={<AgentAvatar iconUrl={miraImage} displayName="Mira" size={44} icoSize={22}/>}/>
    {phase==='matched'&&<div className="question"><Text size="t4" color="base">{match.question}</Text></div>}
   </div>}
  </div>
 </main>;
}
createRoot(document.getElementById('root')!).render(<MatchingPlayer/>);
