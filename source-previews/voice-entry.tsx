import { VoiceTile } from './voice/tile';
import './tile.css';
import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@picsart/design-system/foundation.css';
import VoiceCallBar from './voice/VoiceCallBar';
import {updateVoice} from './voice/fixture';
import './voice/shell.css';
function VoiceStudy(){
 const [stage,setStage]=useState('listening');
 function choose(next:string){setStage(next);updateVoice({status:'active',thinking:next==='thinking',isMuted:next==='muted',turns:next==='speaking'?[{id:1,role:'assistant',isOpen:true,text:'Let’s keep the same visual direction and make a version for Stories.'}]:next==='listening'?[{id:2,role:'user',isOpen:false,text:'Keep the same direction. Make a version for Stories.'}]:[]});}
 return <main><header><span>Voice ↔ text</span><div>{['listening','thinking','speaking','muted'].map(s=><button aria-pressed={stage===s} onClick={()=>choose(s)} key={s}>{s}</button>)}</div></header>{stage==='keyboard'?<section className="voice-return"><p>The voice overlay is closed.</p><p>The conversation continues in the existing composer.</p><button onClick={()=>choose('listening')}>Replay voice</button></section>:<VoiceCallBar onSwitchToKeyboard={()=>{setStage('keyboard');updateVoice({status:'idle'});}}/>}<footer>Original voice component · sample conversation · microphone stays off</footer></main>;
}
createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('tile') ? <VoiceTile/> : <VoiceStudy/>);
if(new URLSearchParams(location.search).has('tile'))document.documentElement.classList.add('motion-tile');
