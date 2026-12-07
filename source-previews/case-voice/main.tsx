import {useEffect,useState} from 'react';import {createRoot} from 'react-dom/client';import '@picsart/design-system/foundation.css';
import VoiceCallBar from './VoiceCallBar';import {updateVoice,useVoiceCallStore} from './fixture';import './demo.css';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const answer='Let’s keep the same visual direction and make a version for Stories.';
function Demo(){
 const [mode,setMode]=useState('listening');const [playing,setPlaying]=useState(!reduced&&!new URLSearchParams(location.search).has('manual'));const state=useVoiceCallStore((value:any)=>value);
 function choose(next:string){setMode(next);updateVoice({status:next==='keyboard'?'idle':'active',isMuted:next==='muted',thinking:next==='thinking',turns:next==='speaking'?[{id:2,role:'assistant',isOpen:true,text:answer}]:next==='listening'?[{id:1,role:'user',isOpen:false,text:'Keep the same direction. Make a version for Stories.'}]:[]});}
 useEffect(()=>{choose('listening');},[]);
 useEffect(()=>{
  let elapsed=0,previous='',last=performance.now();let frame:number;
  function tick(now:number){const delta=(now-last)/1000;last=now;if(playing&&!document.hidden){elapsed+=delta;const time=elapsed%15;const next=time<4?'listening':time<7?'thinking':time<13?'speaking':'muted';const stage=next==='speaking'?Math.min(answer.split(' ').length,Math.max(1,Math.floor((time-7)*4))):0;const key=next+':'+stage;if(key!==previous){setMode(next);previous=key;updateVoice({status:'active',thinking:next==='thinking',isMuted:next==='muted',turns:next==='listening'?[{id:1,role:'user',isOpen:false,text:'Keep the same direction. Make a version for Stories.'}]:next==='speaking'?[{id:2,role:'assistant',isOpen:true,text:answer.split(' ').slice(0,stage).join(' ')}]:[]});}}frame=requestAnimationFrame(tick);}
  frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
 },[playing]);
 useEffect(()=>{function message(event:MessageEvent){if(event.origin!==location.origin)return;if(event.data?.type==='voice-decision'){setPlaying(false);choose(event.data.decision);}if(event.data?.type==='voice-playing'){setPlaying(event.data.playing);(window as any).__portfolioPlaying=event.data.playing;}}window.addEventListener('message',message);parent.postMessage({type:'portfolio-demo-ready'},location.origin);return()=>window.removeEventListener('message',message);},[]);
 return <main><header><span>Conversation with Aura</span><button aria-pressed={!playing} onClick={()=>{setPlaying(!playing);(window as any).__portfolioPlaying=!playing;}}>{playing?'Pause motion':'Play motion'}</button></header><div className="voice-canvas" onClick={()=>{setPlaying(false);(window as any).__portfolioPlaying=true;}}>{mode==='keyboard'||state.status==='idle'?<div className="voice-return"><span className="return-symbol">↵</span><p>Same conversation.<br/>Another way in.</p><button onClick={()=>choose('listening')}>Return to voice</button></div>:<VoiceCallBar onSwitchToKeyboard={()=>{setPlaying(false);choose('keyboard');}}/>}</div></main>;
}createRoot(document.getElementById('root')!).render(<Demo/>);
