import {useState,useRef,useEffect} from 'react';
import {getAppStore} from '@/store';
import show from './snackbar';
import {cancelGeneration} from './generate';
export default function usePreviewActions({image,handleDelete,handleClose}:any){
 const [isSaving,setSaving]=useState(false);const alive=useRef(true);useEffect(()=>()=>{alive.current=false},[]);
 const handleSave=async()=>{
  const s=getAppStore(),state=s.imageFilterStates[image.id];const url=state?.generatedFilterUrls[state.selectedFilterId||''];if(!url||isSaving)return;
  setSaving(true);await new Promise(r=>setTimeout(r,650));if(!alive.current)return;
  const id='saved-'+Date.now();const current=getAppStore();current.setAlbumContent([{...image,id,url,generationType:'ai_filter'},...current.albumContent]);current.setNewAlbumItemId(id);setSaving(false);handleClose();show({message:'Edit added to your album'});
 };
 return {isSaving,handleSave,onClose:()=>{cancelGeneration();handleClose()},deleteFile:()=>handleDelete(image.id),handleEdit:()=>show({message:'This decision continues in the Picsart editor.'}),handleSaveAndEdit:()=>show({message:'This decision continues in the Picsart editor.'}),downloadAnimationFromPreview:()=>{},downloadImage:()=>{const a=document.createElement('a');a.href=image.url;a.download='shared-memory.png';a.click();}};
}
