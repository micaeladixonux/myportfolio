import {getAppStore} from '@/store';
export const getUserData=async(id:string)=>getAppStore().sharedWith.find(x=>x.id===id)||getAppStore().currentUser;
export const getUsers=async()=>{};
export const getAlbumInvitations=async()=>[];
