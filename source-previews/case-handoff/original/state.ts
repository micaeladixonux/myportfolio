import {useSyncExternalStore} from 'react';
import {initialHandoff,handoffReducer,scenarios,type HandoffAction} from './handoffModel';
type Store={handoff:ReturnType<typeof initialHandoff>;participants:string[];expandedHandoffs:Record<string,boolean>};
let current:Store={handoff:initialHandoff('reel'),participants:['aura'],expandedHandoffs:{}};
const listeners=new Set<()=>void>();
function useCollaboration(selector=(value:Store)=>value){return selector(useSyncExternalStore(listener=>{listeners.add(listener);return()=>{listeners.delete(listener)};},()=>current));}
useCollaboration.getState=()=>current;
useCollaboration.setState=(patch:Partial<Store>|((value:Store)=>Partial<Store>))=>{current={...current,...(typeof patch==='function'?patch(current):patch)};listeners.forEach(listener=>listener());};
export {useCollaboration};
export function dispatch(action:HandoffAction){useCollaboration.setState(previous=>{const handoff=handoffReducer(previous.handoff,action);const effectivePhase=handoff.phase==='stopped'?handoff.resumePhase:handoff.phase;return {handoff,participants:handoff.keepAura||!['working','complete'].includes(effectivePhase??'')?['aura','reel-maker']:['reel-maker']};});}
export const stopHandoff=()=>dispatch({type:'stop'});
export const retryHandoff=()=>dispatch({type:'retry'});
export const keepAura=()=>dispatch({type:'keep'});
export const bringAuraBack=()=>dispatch({type:'keep'});
export function reset(){dispatch({type:'reset',scenario:'reel'});useCollaboration.setState({expandedHandoffs:{}});}
export function start(){dispatch({type:'start',request:scenarios.reel.prompt});}
export function setPhase(phase:string){reset();start();const target=['introducing','joining','receiving','working','complete'].indexOf(phase);for(let stage=0;stage<target;stage++)dispatch({type:'advance',run:useCollaboration.getState().handoff.run});}
