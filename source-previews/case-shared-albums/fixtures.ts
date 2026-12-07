import {setAppStore,getAppStore} from '@/store';
import {REMOTE_SETTINGS_CONFIG} from './adapters/settings';
export const sourcePhoto='./media/albums-filters.png';
export const resultPhoto='./media/albums-applied.png';
export const memories=[1,2,3,1,2,3].map((n,i)=>({id:'memory-'+i,url:(i===0?sourcePhoto:`./media/memory-${n}.png`)+'?uploadedByUser=true&albumCover=true',ownerId:'demo-you',creatorId:i%2?'demo-friend':'demo-you',mainCover:i===0}));
export const cupidExamples=['all-about-me','retro-dance','cake-cutie','master-cake','bday-glow'].map((name,i)=>({id:'source-effect-'+i,url:'./media/effect-'+name+'.png',originalImageUrl:undefined,type:'ai_filter',sourceExample:true}));
export let fixtureRevision=0;
export function resetFixture(screen='onboarding-start'){
 fixtureRevision++;
 const home=screen==='home'||screen==='print'||screen==='onboarding-invite';
 setAppStore({remoteSettings:REMOTE_SETTINGS_CONFIG,albumId:home?'demo-album':null,albumType:'valentine',albumName:home?'Valentine’s album':'',currentScreen:screen,history:['onboarding-start',...(screen!=='onboarding-start'?[screen]:[])],isAuthorized:true,isOwner:true,ownerId:'demo-you',ownerName:'Alex',ownerPhoto:'./media/memory-1.png',currentUser:{id:'demo-you',name:'Alex',username:'Alex',photo:'./media/memory-1.png'},sharedWith:[{id:'demo-friend',username:'Jamie',photo:'./media/memory-2.png'}],albumContent:home?memories:[],albumContentCount:home?6:0,images:[],uploadedData:[],isInitialized:true,isLoading:false,isAlbumContentLoading:false,isCupidLoading:false,isAiFiltersLoading:false,isAnimateMeLoading:false,isAvatarsLoading:false,isEditNameOpen:false,isPopupOpen:false,isNotificationOpen:false,showAnimation:false,isFromExport:false,isFromDrive:false,selectedImageId:'',isPreviewOpen:false,isUploadChooserOpen:false,loadingImageId:'',newAlbumItemId:'',imageFilterStates:{},portfolioScenario:'',gallerySaving:false,aiFilterEdits:home?cupidExamples:[],cupidEdits:[],cupidEditReplays:[],aiFilterReplays:[],animateMeEdit:null,beforeAfterPhoto:{beforeImage:{},afterImage:{}},comments:{'memory-0':[
 {_id:'comment-1',userId:'demo-friend',text:'My favourite little adventure with you.',contentFileId:'memory-0',createdAt:new Date(Date.now()-3600000).toISOString()},
 {_id:'comment-2',userId:'demo-you',text:'Same time next year?',contentFileId:'memory-0',createdAt:new Date(Date.now()-1200000).toISOString()},
 {_id:'comment-3',userId:'demo-friend',text:'Every photo has a story.',contentFileId:'memory-0',createdAt:new Date(Date.now()-600000).toISOString()}]},reactions:{},commentReactions:{}} as any)
}
