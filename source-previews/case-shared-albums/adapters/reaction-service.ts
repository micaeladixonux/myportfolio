import {getAppStore} from '@/store';
export const getReactions=async(fileId:string)=>({response:getAppStore().reactions[fileId]||[]});
export function handleReactionChange({fileId,emoji}:{fileId:string,emoji:any}){
 const s=getAppStore(),all=s.reactions[fileId]||[],existing=all.find(x=>x.userId==='demo-you');
 s.setReactions({...s.reactions,[fileId]:[...all.filter(x=>x.userId!=='demo-you'),...(existing?.emoji===emoji?[]:[{userId:'demo-you',albumId:'demo-album',contentFileId:fileId,emoji}])]});
}
export function handleCommentReactionChange({commentId,emoji}:{commentId:string,emoji:any}){
 const s=getAppStore(),all=s.commentReactions[commentId]||[],existing=all.find(x=>x.userId==='demo-you');
 s.setCommentReactions({...s.commentReactions,[commentId]:[...all.filter(x=>x.userId!=='demo-you'),...(existing?.emoji===emoji?[]:[{userId:'demo-you',emoji}])]});
}
