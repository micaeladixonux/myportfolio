import React,{useEffect,useState,useRef} from 'react';
import {flushSync} from 'react-dom';
import App from '/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs/src/App';
import {usePrototype,useChatStore,useLocationStore,useUIStore,initialChats} from '/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs/src/adapters';
import {useJobs,seeds,draftFromPrompt} from '/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs/src/SchedulerData';
import './host.css';
// Keep source-managed focus and scrolling inside the embedded product viewport.
if(parent!==window){
 const nativeFocus=HTMLElement.prototype.focus;
 HTMLElement.prototype.focus=function(options){nativeFocus.call(this,{...options,preventScroll:true})};
 Element.prototype.scrollIntoView=function(options){
  let region=this.parentElement;
  while(region&&!(region.scrollHeight>region.clientHeight&&/auto|scroll/.test(getComputedStyle(region).overflowY)))region=region.parentElement;
  if(region){const a=this.getBoundingClientRect(),b=region.getBoundingClientRect();const block=typeof options==='object'?options.block:'nearest';region.scrollTop+=a.top-b.top-(block==='center'?(b.height-a.height)/2:block==='end'?b.height-a.height:0)}
 };
}
const gallery=new URLSearchParams(location.search).has('gallery');
const initialState=JSON.parse(JSON.stringify(initialChats));
let pendingFrame=0;
function whenVisible(selector:string,action:(el:HTMLElement)=>void,tries=40){cancelAnimationFrame(pendingFrame);const next=()=>{const el=document.querySelector<HTMLElement>(selector);if(el)action(el);else if(tries-->0)pendingFrame=requestAnimationFrame(()=>{pendingFrame=requestAnimationFrame(next)})};pendingFrame=requestAnimationFrame(()=>{pendingFrame=requestAnimationFrame(next)})}
function setBase(mode:string){
 useJobs.setState({jobs:mode==='discovery'?[]:JSON.parse(JSON.stringify(seeds))});
 useChatStore.setState({chats:JSON.parse(JSON.stringify(initialState))});
 useLocationStore.setState({params:{agentId:'zoe',threadId:'zoe-start',view:'chat'}});
 usePrototype.setState({view:['manage','receipt','discovery'].includes(mode)?'jobs':'chat',selectedJob:['manage','receipt'].includes(mode)?'zoe-weekly':null,toast:'',draft:null});
 useUIStore.setState({isChatSidebarOpen:false,isRightSidebarOpen:false});
}
export default function PortfolioApp(){
 const [revision,setRevision]=useState(0);const phase=useRef(-1),latest=useRef({time:0,playing:false});
 function scenario(mode:string){
  flushSync(()=>{
   setBase(mode);
   if(mode==='confirmed'||(gallery&&['manage','paused'].includes(mode))){
    const task={...draftFromPrompt('zoe',initialState.zoe.threads['zoe-start'].schedulingPrompt),id:'portfolio-demo-task'};
    useJobs.getState().save(task);useChatStore.getState().setScheduledTaskId('zoe','zoe-start',task.id);
    if(gallery&&mode!=='confirmed'){useJobs.setState({jobs:useJobs.getState().jobs.map((job:any)=>job.id===task.id&&mode==='paused'?{...job,status:'paused'}:job)});usePrototype.setState({view:'jobs',selectedJob:task.id})}
   }
   if(mode==='paused'&&!gallery){
    useJobs.setState({jobs:JSON.parse(JSON.stringify(seeds)).map((job:any)=>job.id==='zoe-weekly'?{...job,status:'paused'}:job)});
    usePrototype.setState({view:'jobs',selectedJob:'zoe-weekly'});
   }
   setRevision(v=>v+1);
  });
  if(['review','limits'].includes(mode))whenVisible('[data-testid="review-schedule"]',el=>{el.click();if(mode==='limits')requestAnimationFrame(()=>document.querySelector('#task-limit')?.scrollIntoView({block:'center'}))});
  if(mode==='receipt')whenVisible('[data-testid="latest-result"]',el=>el.click());
 }
 useEffect(()=>{
  document.body.dataset.gallery=String(gallery);
  setBase('chat');setRevision(v=>v+1);
  // The portfolio module can finish loading after the native app. Retry until
  // its first supported command acknowledges the listener on the other side.
  let readyRetry:number|undefined;
  const signalReady=()=>parent.postMessage({type:'schedule-ready'},location.origin);
  const acknowledge=()=>{window.clearInterval(readyRetry);readyRetry=undefined};
  const receive=(event:MessageEvent)=>{
   if(event.origin!==location.origin||event.source!==parent)return;
   if(event.data?.type==='schedule-scenario'){acknowledge();scenario(event.data.name||'chat')}
   if(event.data?.type==='portfolio-motion'&&gallery){
    acknowledge();
    const time=Number(event.data.time)||0,t=time%22;latest.current={time,playing:event.data.playing===true};document.documentElement.dataset.paused=String(!event.data.playing);
    const current=t<4?0:t<8?1:t<12?2:t<16?3:t<19?4:5;
    document.body.dataset.phase=String(current);
    if(phase.current!==current){
     if(current===0)scenario('chat');
     if(current===1)scenario('review');
     if(current===2&&phase.current!==1)scenario('review');
     if(current===3)scenario('confirmed');
     if(current===4)scenario('manage');
     if(current===5)scenario('paused');
     phase.current=current;
    }
    const selector=current===0||current===3?'[data-testid="schedule-suggestion"]':current===1?'[aria-label="Task to schedule"]':current===2?(t<10.3?'[aria-label="Schedule"]':'[aria-label="Credit limit"]'):current===4&&t>=17.4?'[class*="detailActions"]':'[class*="nextRun"]';
    const target=document.querySelector<HTMLElement>(selector);
    if(target){const r=target.getBoundingClientRect();parent.postMessage({type:'schedule-camera',top:r.top,height:r.height,phase:current,focus:selector,at:current===2?(t<10.3?8:10.3):current===4&&t>=17.4?17.4:[0,4,8,12,16,19][current]},location.origin)}
   }
  };
  addEventListener('message',receive);if(parent!==window)readyRetry=window.setInterval(signalReady,500);signalReady();
  return()=>{removeEventListener('message',receive);window.clearInterval(readyRetry);cancelAnimationFrame(pendingFrame)};
 },[]);
 return <App key={revision}/>;
}
