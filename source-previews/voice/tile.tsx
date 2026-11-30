import React,{useEffect} from 'react';
import VoiceCallBar from './VoiceCallBar';
import {updateVoice} from './fixture';
export function VoiceTile(){
 useEffect(()=>{
  let previous='';
  function tick(event:MessageEvent){if(event.origin!==location.origin||event.data?.type!=='portfolio-motion')return;
   (window as any).__portfolioPlaying=event.data.playing;
   document.documentElement.classList.toggle('tile-paused',!event.data.playing);
   const t=event.data.time%11,phase=t<3?0:t<5?1:t<9?2:3;
   const spoken='Let’s keep the same visual direction and make a version for Stories.'.split(' ');
   const count=Math.max(1,Math.min(spoken.length,Math.floor((t-5)/2.7*spoken.length)));
   const key=phase+':'+(phase===2?count:0);if(key===previous)return;previous=key;
   updateVoice({status:'active',thinking:phase===1,isMuted:phase===3,turns:phase===0?[{id:1,role:'user',isOpen:false,text:'Keep the same direction. Make a version for Stories.'}]:phase===2?[{id:2,role:'assistant',isOpen:true,text:spoken.slice(0,count).join(' ')}]:[]});
  }
  window.addEventListener('message',tick);return()=>window.removeEventListener('message',tick);
 },[]);
 return <VoiceCallBar onSwitchToKeyboard={()=>{}}/>;
}
