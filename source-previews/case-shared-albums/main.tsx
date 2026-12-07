import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {useFoundation} from '@picsart/design-system/foundation/initFoundation';
import {ThemeLightValues} from '@picsart/design-system/foundation/colors';
import {GilroyFonts} from '@picsart/design-system/foundation/fonts';
import {getAppStore,useAppStore} from '@/store';
import OurMemories from '@/components/Body/components/OurMemories';
import Preview from '@/components/Preview';
import AlbumCover from '@/components/AlbumCover';
import CommentsContainer from '@/components/CommentsContainer';
import PreviewImage from '@/components/Preview/components/PreviewImage';
import {memories,resetFixture} from './fixtures';
import './player.css';
const gallery=new URLSearchParams(location.search).has('gallery');
const theme=[{key:'light',value:ThemeLightValues,selected:true}];
const fonts=GilroyFonts.filter(f=>f.fontStyle==='normal').map((f,i)=>({...f,src:{...f.src,url:`./media/gilroy-${i}.woff2`}}));
resetFixture();
function NativeApp(){
 useFoundation({themes:theme,fonts});
 const state=useAppStore(s=>({isPreviewOpen:s.isPreviewOpen,isUploadChooserOpen:s.isUploadChooserOpen,albumContent:s.albumContent}));
 const [coverPhotos,setCoverPhotos]=useState(memories.slice(0,3));
 const [comments,setComments]=useState(false),[toast,setToast]=useState(''),[picker,setPicker]=useState(false),[galleryTime,setGalleryTime]=useState(0);
 const firstItem=useRef<(()=>void)|null>(null);
 const close=()=>{getAppStore().setPreviewOpen(false);setComments(false)};
 function scenario(name:string){close();setPicker(false);getAppStore().setIsUploadChooserOpen(false);if(name==='comments'){getAppStore().setSelectedImageId('memory-0');getAppStore().setPreviewOpen(true);setComments(true)}else if(name==='editing'){getAppStore().setSelectedImageId('memory-0');getAppStore().setPreviewOpen(true)}else if(name==='contribute'){document.querySelector('.album-body')?.scrollIntoView({block:'start',behavior:'smooth'})}else if(name==='reset'){resetFixture();setCoverPhotos(memories.slice(0,3));window.scrollTo(0,0)}}
 useEffect(()=>{
  const upload=()=>setPicker(true),notify=(e:Event)=>setToast((e as CustomEvent).detail);
  window.addEventListener('album-upload',upload);window.addEventListener('album-toast',notify);
  const msg=(e:MessageEvent)=>{if(e.source!==parent||e.origin!==location.origin)return;if(e.data?.type==='album-scenario')scenario(e.data.name)};
  window.addEventListener('message',msg);
  const chapter=new URLSearchParams(location.search).get('chapter');if(chapter)scenario(chapter);
  return()=>{window.removeEventListener('album-upload',upload);window.removeEventListener('album-toast',notify);window.removeEventListener('message',msg)};
 },[]);
 useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(id)},[toast]);
 useEffect(()=>{
  if(!gallery)return;let time=0,at=performance.now(),playing=true,raf=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const message=(e:MessageEvent)=>{if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='portfolio-motion')return;time=Number(e.data.time)||0;at=performance.now();playing=e.data.playing===true;setGalleryTime(time)};
  const tick=(now:number)=>{if(playing&&!document.hidden&&!reduced.matches)setGalleryTime(time+(now-at)/1000);raf=requestAnimationFrame(tick)};
  window.addEventListener('message',message);raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);window.removeEventListener('message',message)};
 },[]);
 const uploadOpen=picker||state.isUploadChooserOpen;
 function addMemory(n:number){if(state.isUploadChooserOpen){setCoverPhotos([{id:'new-cover',url:`./media/memory-${n}.png`},...memories.slice(1,3)]);getAppStore().setIsUploadChooserOpen(false);setToast('Cover updated');return;}const s=getAppStore(),id='upload-'+Date.now();s.setAlbumContent([{id,url:`./media/memory-${n}.png`,ownerId:'demo-you',creatorId:'demo-you'},...s.albumContent]);s.setNewAlbumItemId(id);setPicker(false);s.setIsUploadChooserOpen(false);setToast('Photo added');requestAnimationFrame(()=>firstItem.current?.())}
 const galleryStep=Math.floor((galleryTime%18)/2);
 useEffect(()=>{
  if(!gallery)return;
  const action=galleryStep===3?'edit':galleryStep===4?'type':galleryStep===5?'save':galleryStep===0?'reset':null;
  if(action)window.dispatchEvent(new CustomEvent('album-gallery-edit',{detail:action}));
  if(galleryStep===0){const item=getAppStore().comments['memory-0'].find(x=>x._id==='comment-2');if(item)getAppStore().editComment({...item,text:'Same time next year?'})}
 },[galleryStep]);
 if(gallery){const t=galleryTime%18;const ramp=Math.min(1,Math.max(0,(t-2.5)/1.5));const y=-10-260*(ramp*ramp*(3-2*ramp));return <div className="gallery-stage"><div className="gallery-native" style={{transform:`translateY(${y}px)`}}><div className="gallery-photo"><PreviewImage image={memories[0]} ownerPhoto="./media/memory-1.png" isFiltersOpen={false}/></div><CommentsContainer fileId="memory-0" ownerId="demo-you" hideComments={()=>{}}/></div></div>}

 return <><header className="demo-toolbar"><span>Shared Albums</span><button onClick={()=>scenario('reset')} aria-label="Restart Shared Albums prototype">↺</button></header><div className="album-hero"><img className="album-background" src="./media/background.png" alt=""/><AlbumCover images={coverPhotos}/></div><div className="album-title"><h1>Our little moments</h1><p>Alex &amp; Jamie</p></div><div className="album-body"><OurMemories setPreviewImage={()=>{}} onCommentsOpen={()=>setComments(true)} scrollToFirstItemRef={firstItem}/></div>{state.isPreviewOpen&&<Preview isOpen={state.isPreviewOpen} showComments={comments} setPreviewImage={()=>{}} handleClose={close} handleDelete={(id:string)=>{const s=getAppStore();s.setAlbumContent(s.albumContent.filter(x=>x.id!==id));close()}} setShowComments={setComments} onSaveComplete={()=>requestAnimationFrame(()=>firstItem.current?.())}/>} {uploadOpen&&<div className="picker-backdrop" onClick={()=>{setPicker(false);getAppStore().setIsUploadChooserOpen(false)}}><section className="picker" aria-label="Choose a demo photo" onClick={e=>e.stopPropagation()}><header><h2>Add a memory</h2><button onClick={()=>{setPicker(false);getAppStore().setIsUploadChooserOpen(false)}} aria-label="Close photo chooser">×</button></header><div>{[1,2,3].map(n=><button key={n} onClick={()=>addMemory(n)} aria-label={`Add photo ${n}`}><img src={`./media/memory-${n}.png`} alt={`Photo ${n}`}/></button>)}</div></section></div>}{toast&&<div className="toast" role="status">{toast}</div>}</>;
}
createRoot(document.getElementById('root')!).render(<NativeApp/>);
