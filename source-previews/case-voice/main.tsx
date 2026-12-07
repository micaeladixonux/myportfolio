import {useEffect,useRef,useState} from 'react';import {createRoot} from 'react-dom/client';import '@picsart/design-system/foundation.css';
import VoiceCallBar from './VoiceCallBar';import {updateVoice,useVoiceCallStore} from './fixture';import './demo.css';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const voiceStates=new Set(['listening','thinking','speaking','muted','keyboard','connecting','audio','error','expiry','ended']);
const requestedState=new URLSearchParams(location.search).get('state')||'listening';
const initialState=voiceStates.has(requestedState)?requestedState:'listening';
const answer='Let’s keep the same visual direction and make a version for Stories.';
function Demo(){
 const [mode,setMode]=useState(initialState);const [playing,setPlaying]=useState(!reduced&&!new URLSearchParams(location.search).has('manual'));const [visible,setVisible]=useState(true);const state=useVoiceCallStore((value:any)=>value);const elapsed=useRef(0);
 function choose(next:string){
  if(!voiceStates.has(next))return;
  setMode(next);updateVoice({status:next==='keyboard'?'idle':['connecting','error','ended'].includes(next)?next:'active',isMuted:next==='muted',thinking:next==='thinking',needsAudioUnlock:next==='audio',isExpiryWarning:next==='expiry',errorMessage:null,turns:next==='speaking'?[{id:2,role:'assistant',isOpen:true,text:answer}]:next==='listening'?[{id:1,role:'user',isOpen:false,text:'Keep the same direction. Make a version for Stories.'}]:[]});
 }
 useEffect(()=>{choose(initialState);},[]);
 useEffect(()=>{
  let previous='',last=performance.now();let frame:number;
  function tick(now:number){const delta=Math.min(.2,(now-last)/1000);last=now;const active=playing&&visible&&!document.hidden;(window as any).__portfolioPlaying=active;document.documentElement.classList.toggle('voice-motion-paused',!active);if(active){elapsed.current+=delta;const time=elapsed.current%15;const next=time<4?'listening':time<7?'thinking':time<13?'speaking':'muted';const stage=next==='speaking'?Math.min(answer.split(' ').length,Math.max(1,Math.floor((time-7)*4))):0;const key=next+':'+stage;if(key!==previous){setMode(next);previous=key;updateVoice({status:'active',needsAudioUnlock:false,isExpiryWarning:false,errorMessage:null,thinking:next==='thinking',isMuted:next==='muted',turns:next==='listening'?[{id:1,role:'user',isOpen:false,text:'Keep the same direction. Make a version for Stories.'}]:next==='speaking'?[{id:2,role:'assistant',isOpen:true,text:answer.split(' ').slice(0,stage).join(' ')}]:[]});}}frame=requestAnimationFrame(tick);}
  frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
 },[playing,visible]);
 useEffect(()=>{function message(event:MessageEvent){if(event.origin!==location.origin||event.source!==parent)return;if(event.data?.type==='voice-decision'){setPlaying(false);choose(event.data.decision);}if(event.data?.type==='voice-visibility'){setVisible(event.data.visible);}if(event.data?.type==='voice-playing'){setVisible(event.data.playing);}}window.addEventListener('message',message);parent.postMessage({type:'voice-ready'},location.origin);return()=>window.removeEventListener('message',message);},[]);
 return <main><header><span>Conversation with Aura</span><button aria-pressed={!playing} onClick={()=>setPlaying(!playing)}>{playing?'Pause motion':'Play motion'}</button></header><div className="voice-canvas" onClick={()=>setPlaying(false)}>{mode==='keyboard'||state.status==='idle'?<div className="voice-return"><span className="return-symbol">↵</span><p>Same conversation.<br/>Another way in.</p><button onClick={()=>choose('listening')}>Return to voice</button></div>:<VoiceCallBar onSwitchToKeyboard={()=>{setPlaying(false);choose('keyboard');}}/>}</div></main>;
}createRoot(document.getElementById('root')!).render(<Demo/>);
