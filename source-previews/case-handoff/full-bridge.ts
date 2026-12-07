import {useCollaboration,initializeCollaboration,submitCollaboration,advanceHandoff,stopHandoff,collaborationThread} from '/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui/src/collaboration/state';
import {initialHandoff,scenarios,isRunning} from '/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui/src/collaboration/handoffModel';
import {useHomePreview,restoreHomeRecord} from '/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui/canvas-preview/home/state';
import {getContext} from '/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui/src/context';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
export function mountPortfolioBridge(){
 // Native library focus/scroll helpers assume a full-page app. The same calls
 // must never pull the surrounding case study down to its embedded frame.
 if(window.parent!==window){
  const nativeFocus=HTMLElement.prototype.focus;
  HTMLElement.prototype.focus=function(options){nativeFocus.call(this,{...options,preventScroll:true});};
  Element.prototype.scrollIntoView=function(options){
   let ancestor=this.parentElement;
   while(ancestor&&ancestor!==document.body){
    const styles=getComputedStyle(ancestor);
    const canY=ancestor.scrollHeight>ancestor.clientHeight&&/auto|scroll/.test(styles.overflowY);
    const canX=ancestor.scrollWidth>ancestor.clientWidth&&/auto|scroll/.test(styles.overflowX);
    if(canY||canX){const bounds=ancestor.getBoundingClientRect(),target=this.getBoundingClientRect();const y=target.top<bounds.top?target.top-bounds.top:target.bottom>bounds.bottom?target.bottom-bounds.bottom:0;const x=target.left<bounds.left?target.left-bounds.left:target.right>bounds.right?target.right-bounds.right:0;ancestor.scrollBy({top:canY?y:0,left:canX?x:0,behavior:typeof options==='object'?options.behavior:'auto'});return;}
    ancestor=ancestor.parentElement;
   }
  };
 }
 (window as any).__portfolioDriver=true;
 let autoplay=!reduced,visible=window.parent===window,explicitPause=false,elapsed=0,last=performance.now(),previousPhase='ready',focus='',focusUntil=0;
 const duration={ready:1.6,introducing:4,joining:2.4,receiving:2.4,working:3.5,complete:5};
 function reset(){
  useCollaboration.setState({handoff:initialHandoff('reel'),primary:'aura',participants:['aura'],expandedHandoffs:{}});
  initializeCollaboration();
  const context=getContext();const current=context.general.location.getState();context.general.location.dispatch({...current,params:{...current.params,agentId:'aura',view:'chat',threadId:collaborationThread}});
  elapsed=0;previousPhase='ready';
 }
 function openContext(){const record=useHomePreview.getState().records[collaborationThread];const message=record?.messages.find(item=>item.collaborationEvent==='shared');if(message)useCollaboration.setState({expandedHandoffs:{[message.id]:true}});}
 function focusDetail(instant=false){requestAnimationFrame(()=>{const target=document.querySelector('[data-testid="handoff-match-status"]');if(!target)return;let scroll=target.parentElement;while(scroll&&scroll!==document.body){if(scroll.scrollHeight>scroll.clientHeight+20&&/auto|scroll/.test(getComputedStyle(scroll).overflowY)){scroll.scrollTo({top:scroll.scrollTop+target.getBoundingClientRect().top-scroll.getBoundingClientRect().top-8,behavior:reduced||instant?'auto':'smooth'});return;}scroll=scroll.parentElement;}});}
 function choose(decision:string){autoplay=false;explicitPause=true;focus=decision;focusUntil=performance.now()+1800;reset();submitCollaboration(scenarios.reel.prompt);const steps=decision==='reason'?0:decision==='progress'?1:decision==='control'?2:4;for(let count=0;count<steps;count++)advanceHandoff();if(decision==='context')openContext();if(decision==='control')stopHandoff();const record=useHomePreview.getState().records[collaborationThread];if(record){const settled={...record,messages:record.messages.map(message=>({...message,timestamp:new Date(Date.now()-60000).toISOString()}))};useHomePreview.setState({records:{[collaborationThread]:settled}});restoreHomeRecord(settled);}if(decision!=='reason')requestAnimationFrame(()=>requestAnimationFrame(focusDetail));parent.postMessage({type:'handoff-interacted'},location.origin);}
 function tick(now:number){const delta=Math.min(.2,(now-last)/1000);last=now;const running=visible&&!document.hidden&&!explicitPause;if(focus&&focus!=='reason'&&now<focusUntil)focusDetail(true);document.documentElement.classList.toggle('portfolio-reading',!!focus);document.documentElement.classList.toggle('portfolio-motion-paused',!running);const state=useCollaboration.getState();if(previousPhase!==state.handoff.phase){previousPhase=state.handoff.phase;elapsed=0;if(focus&&focus!=='reason')focusDetail();}
  if(running){elapsed+=delta;const phase=state.handoff.phase;if(phase==='ready'&&autoplay&&elapsed>duration.ready)submitCollaboration(scenarios.reel.prompt);else if(isRunning(phase)&&elapsed>(duration[phase as keyof typeof duration]??3))advanceHandoff();else if(phase==='complete'&&autoplay&&elapsed>duration.complete)reset();}
  requestAnimationFrame(tick);
 }
 window.addEventListener('message',event=>{if(event.origin!==location.origin)return;const data=event.data;if(data?.type==='handoff-visibility'){visible=data.visible;}if(data?.type==='handoff-decision')choose(data.decision);if(data?.type==='handoff-playback'){explicitPause=!data.playing;if(data.playing){autoplay=true;focus='';if(['complete','stopped','failed'].includes(useCollaboration.getState().handoff.phase))reset();}}if(data?.type==='handoff-reset'){autoplay=!reduced;explicitPause=false;focus='';reset();}});
 const interact=()=>{autoplay=false;explicitPause=false;focus='';parent.postMessage({type:'handoff-interacted'},location.origin);};
 document.addEventListener('pointerdown',interact,{capture:true});document.addEventListener('keydown',interact,{capture:true});
 requestAnimationFrame(tick);
 parent.postMessage({type:'handoff-ready'},location.origin);
}
