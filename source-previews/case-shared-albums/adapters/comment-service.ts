import {getAppStore} from '@/store';
export const sendComment=async()=>({response:null});
export const updateComment=async()=>({response:true});
export const deleteComment=async()=>({response:true});
export const getComments=async(fileId:string)=>({response:getAppStore().comments[fileId]||[]});
