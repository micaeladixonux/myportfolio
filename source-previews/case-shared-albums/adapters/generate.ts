import {useEffect,useRef} from 'react';
import show from './snackbar';
import {getAppStore} from '@/store';
let generation=0;
export function cancelGeneration(){generation++}
export default function useGenerateFilter({imageId,isNewGenerated}:any){
 const timer=useRef<ReturnType<typeof setTimeout>>();
 useEffect(()=>()=>{clearTimeout(timer.current);getAppStore().setIsGenerating(imageId,false)},[imageId]);
 const handleGenerateFilter=(filterId:string)=>{
  if(imageId!=='memory-0'||filterId!==getAppStore().remoteSettings.shared_album_miniapp_config.ai_filters?.paid?.[0]?.id)return;
  const token=++generation,s=getAppStore(); s.setSelectedFilterId(imageId,filterId);s.setIsGenerating(imageId,true);
  timer.current=setTimeout(()=>{if(token!==generation)return;const current=getAppStore();isNewGenerated.current=true;current.setGeneratedFilterUrlAndIndex(imageId,filterId,'./media/albums-applied.png',1);current.setIsGenerating(imageId,false);},2400);
 };
 return {handleGenerateFilter};
}
