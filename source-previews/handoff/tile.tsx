import React,{useEffect,useState} from 'react';
import {HandoffStatus,SharedContext} from './warm-handoff/components';
import {initialHandoff,scenarios} from './warm-handoff/model';
import './warm-handoff/handoff.css';
const noop=()=>{};
export function HandoffTile(){
 const [t,setT]=useState(0);
 useEffect(()=>{const tick=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==='portfolio-motion'){setT(event.data.time%16);document.documentElement.classList.toggle('tile-paused',!event.data.playing);}};window.addEventListener('message',tick);return()=>window.removeEventListener('message',tick);},[]);
 const stage=t<4?0:t<7?1:t<12?2:3;
 const state={...initialHandoff(),phase:(stage===0?'joining':stage===1?'receiving':'complete') as any,request:scenarios.stay.prompt};
 const msg={id:4,role:'system' as const,text:'Aura added Saga to this chat',handoff:{recipient:'saga',request:scenarios.stay.prompt,status:'shared' as const}};
 return <div className="handoff-tile prototype handoff-demo"><div className="tile-conversation" key={stage}>
 {stage===0?<><div className="agent-message hf-message"><button className="message-avatar-button"><img src="/work-previews/handoff/assets/aura.png"/></button><div><button className="message-author message-author-button">Aura</button><p>{scenarios.stay.reason}</p></div></div><HandoffStatus state={state} stop={noop} keep={noop}/></>:<>
 {stage===1&&<div className="hf-event"><div className="hf-event-line"><img src="/work-previews/handoff/assets/saga.png"/><span>Aura added Saga to this chat</span></div><SharedContext message={msg} openFile={noop} retry={noop} canRetry={false}/></div>}
 {stage===1?<HandoffStatus state={state} stop={noop} keep={noop}/>:<div className="agent-message hf-message"><button className="message-avatar-button"><img src={'/work-previews/handoff/assets/'+(stage===2?'saga':'aura')+'.png'}/></button><div><button className="message-author message-author-button">{stage===2?'Saga':'Aura'}</button><p>{stage===2?scenarios.stay.acknowledgement:'I’m staying here for the covers. Saga, send me the episode beats when they’re ready and I’ll build from our approved visual.'}</p></div></div>}
 </>}
 </div></div>;
}
