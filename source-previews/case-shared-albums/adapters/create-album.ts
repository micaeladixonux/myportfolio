import {getAppStore,setAppStore} from '@/store';
import {memories,fixtureRevision} from '../fixtures';
export default function useCreateAlbum(){return {createAlbumAndUploadFiles:async()=>{
 const revision=fixtureRevision,s=getAppStore();s.setLoading(true);s.setInitialized(true);
 await new Promise(r=>setTimeout(r,3200));
 if(revision!==fixtureRevision)return null;
 const photos=s.images.length?s.images:memories.slice(0,3);
 const items=photos.map((p,i)=>({...p,id:p.id,ownerId:'demo-you',creatorId:'demo-you',url:p.url+(p.url.includes('?')?'&':'?')+'uploadedByUser=true&albumCover=true',mainCover:i===0}));
 setAppStore({albumId:'demo-album',albumName:'Valentine’s album',albumContent:items,albumContentCount:items.length,isLoading:false,isCupidLoading:false,isOwner:true,ownerId:'demo-you',aiFilterEdits:[{id:'suggestion-1',url:'./media/albums-applied.png',originalImageUrl:'./media/albums-filters.png',type:'ai_filter'}]});
 return {albumId:'demo-album',ownerId:'demo-you'};
}}}
