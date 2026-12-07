// Sample transport state only. The visible VoiceCall components are original source.
import {useSyncExternalStore} from 'react';
let state:any={status:'active',agentId:'aura',threadId:'portfolio-demo',isMuted:false,needsAudioUnlock:false,errorMessage:null,isExpiryWarning:false,turns:[],thinking:false};
const listeners=new Set<()=>void>();
export function updateVoice(patch:any){state={...state,...patch};listeners.forEach(fn=>fn());}
export function useVoiceCallStore(selector:any){return selector(useSyncExternalStore(fn=>{listeners.add(fn);return()=>listeners.delete(fn)},()=>state));}
export function useChatStore(selector:any){useVoiceCallStore((s:any)=>s);return selector(state);}
export const getChat=(s:any)=>({isAgentTyping:s.thinking});
export default function useAgentDetails(){return {data:{agent_name:'Aura',display_name:'Aura'}};}
export const useTranslator=()=>((value:string)=>value);
export const toggleVoiceMute=()=>updateVoice({isMuted:!state.isMuted});
export const unlockVoiceAudio=()=>updateVoice({needsAudioUnlock:false});
export const readVoiceInputFrequencyData=()=>false;
