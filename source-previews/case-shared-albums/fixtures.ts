import {setAppStore,getAppStore} from '@/store';
export const memories=[1,2,3,1,2,3].map((n,i)=>({id:'memory-'+i,url:i===0?'./media/albums-filters.png':`./media/memory-${n}.png`,ownerId:'demo-you',creatorId:i%2?'demo-friend':'demo-you'}));
export function resetFixture(){setAppStore({albumId:'demo-album',albumName:'Our little moments',currentScreen:'home',isAuthorized:true,isOwner:true,ownerId:'demo-you',ownerName:'Alex',ownerPhoto:'./media/memory-1.png',currentUser:{id:'demo-you',name:'Alex',username:'Alex',photo:'./media/memory-1.png'},sharedWith:[{id:'demo-friend',username:'Jamie',photo:'./media/memory-2.png'}],albumContent:memories,albumContentCount:6,isAlbumContentLoading:false,selectedImageId:'',isPreviewOpen:false,isUploadChooserOpen:false,loadingImageId:'',newAlbumItemId:'',imageFilterStates:{},comments:{'memory-0':[
{_id:'comment-1',userId:'demo-friend',text:'My favourite little adventure with you.',contentFileId:'memory-0',createdAt:new Date(Date.now()-3600000).toISOString()},
{_id:'comment-2',userId:'demo-you',text:'Same time next year?',contentFileId:'memory-0',createdAt:new Date(Date.now()-1200000).toISOString()},
{_id:'comment-3',userId:'demo-friend',text:'Every photo has a story.',contentFileId:'memory-0',createdAt:new Date(Date.now()-600000).toISOString()}
]},reactions:{},commentReactions:{}} as any)}
