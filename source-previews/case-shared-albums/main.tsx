import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {useFoundation} from '@picsart/design-system/foundation/initFoundation';
import {ThemeLightValues} from '@picsart/design-system/foundation/colors';
import {GilroyFonts} from '@picsart/design-system/foundation/fonts';
import Layout from '@/components/Layout/Layout';
import {getAppStore,setAppStore,useAppStore} from '@/store';
import {Button,ButtonSizeMD} from '@picsart/design-system/components/Button';
import {BottomSheet} from '@picsart/design-system/components/BottomSheet';
import {IconCross} from '@picsart/design-system/foundation/icons/IconCross';
import {TypographyT5} from '@picsart/design-system/foundation/typography';
import {Text} from '@picsart/design-system/components/Text';
import {FontWeights} from '@picsart/design-system/foundation/fonts';
import SourcePhoto from './adapters/source-photo';
import Invitation from './adapters/invitation-native';
import {memories,resetFixture,sourcePhoto,resultPhoto} from './fixtures';
import lottie from 'lottie-web';
import useFetchAnimation from './adapters/fetch-animation';
import './player.css';
const params=new URLSearchParams(location.search),gallery=params.has('gallery'),nativeGallery=params.has('native-gallery'),scene=params.get('scene')||'filters';
const theme=[{key:'light',value:ThemeLightValues,selected:true}];
const fonts=GilroyFonts.filter(f=>f.fontStyle==='normal').map((f,i)=>({...f,src:{...f.src,url:`./media/gilroy-${i}.woff2`}}));
resetFixture();
function NativeApp(){
 useFoundation({themes:theme,fonts});
 const [revision,setRevision]=useState(0),[picker,setPicker]=useState<any>(null),[selection,setSelection]=useState<number[]>([]),[toast,setToast]=useState(''),[invitation,setInvitation]=useState(false);
 const galleryPhase=useRef(-1); const clockRef=useRef({time:0,playing:false});
 function openScenario(name:string){
  setPicker(null);setSelection([]);setInvitation(false);
  const screen=name==='onboarding'||name==='reset'?'onboarding-start':name==='invite'?'onboarding-invite':name==='print'?'print':'home';resetFixture(screen);
  if(name==='comments'||name==='editing')setAppStore({portfolioScenario:name,selectedImageId:'memory-0',isPreviewOpen:true} as any);
  setRevision(n=>n+1);
  if(name==='cupid-edits')requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelector('[data-gallery-item="suggestions-0"]')?.scrollIntoView({block:'center',behavior:'smooth'})));
 }
 function scrollGalleryItem(selector:string){const el=document.querySelector(selector),root=document.querySelector('[class*="layout-root-"]');if(el&&root){const a=el.getBoundingClientRect(),b=root.getBoundingClientRect();root.scrollTop+=a.top-b.top-(root.clientHeight-a.height)/2;}}
 function galleryFrame(time:number,playing:boolean){
  clockRef.current={time,playing};document.documentElement.dataset.motionPaused=String(!playing);
  const t=((time%(scene==='onboarding'?24:20))+(scene==='onboarding'?24:20))%(scene==='onboarding'?24:20);
  const phase=scene==='onboarding'?(t<4?0:t<7?1:t<10?2:t<13?3:t<16?4:t<20?5:6):(t<3?0:t<6?1:t<9?2:t<11?3:t<14?4:t<16?5:6);
  if(phase!==galleryPhase.current){
   if(scene==='onboarding'){
    const screen=phase===1?'onboarding-start':phase<4?'onboarding-create':phase===4?'onboarding-invite':'home';
    resetFixture(screen);
    if(phase===0)getAppStore().setLoading(true);
    if(phase===3)getAppStore().setUploadedFiles(memories.slice(0,3).map(p=>({id:p.id,location:p.url})),memories.slice(0,3));
    if(phase===5)getAppStore().startOnboardingAnimation(true,0);
    setRevision(n=>n+1);
    if(phase===6)requestAnimationFrame(()=>scrollGalleryItem('[data-gallery-item="suggestions-0"]'));
   }else{
    if(phase===6){resetFixture('home');const s=getAppStore();s.setAlbumContent([{id:'saved-gallery',url:resultPhoto,ownerId:'demo-you',creatorId:'demo-you',generationType:'ai_filter'},...memories]);s.setNewAlbumItemId('saved-gallery');setRevision(n=>n+1);requestAnimationFrame(()=>scrollGalleryItem('[aria-label="our-memories-0"]'))}
    else {
     if(phase===0||galleryPhase.current<0||phase<galleryPhase.current)openScenario('editing');const s=getAppStore();
     if(phase===1){s.setSelectedFilterId('memory-0','all-about-me');s.setIsGenerating('memory-0',true)}
     if(phase>=2){s.setSelectedFilterId('memory-0','all-about-me');s.setGeneratedFilterUrlAndIndex('memory-0','all-about-me',resultPhoto,phase===3?0:1);s.setIsGenerating('memory-0',false)}
     if(phase===5)setAppStore({gallerySaving:true} as any);
    }
   }
   galleryPhase.current=phase;
  }
  if(scene==='filters'&&phase===6)scrollGalleryItem('[aria-label="our-memories-0"]');
  document.getAnimations().forEach(a=>{if(typeof CSSAnimation!=='undefined'&&a instanceof CSSAnimation){a.pause();a.currentTime=t*1000}});
  lottie.getRegisteredAnimations().forEach(a=>{if(a.totalFrames)a.goToAndStop((t*a.frameRate)%a.totalFrames,true)});
 }

 useEffect(()=>{
  const announceReady=()=>parent.postMessage({type:'album-ready'},location.origin);
  const readyRetry=parent!==window?window.setInterval(announceReady,500):undefined;
  const acknowledgeReady=()=>window.clearInterval(readyRetry);
  const invite=()=>setInvitation(true);
  const choose=(e:Event)=>{setSelection([]);setPicker((e as CustomEvent).detail)},notify=(e:Event)=>setToast((e as CustomEvent).detail),reset=()=>openScenario('onboarding');
  const message=(e:MessageEvent)=>{if(e.source!==parent||e.origin!==location.origin)return;if(e.data?.type==='album-scenario'){acknowledgeReady();openScenario(e.data.name)}if(nativeGallery&&e.data?.type==='album-gallery-time'){acknowledgeReady();galleryFrame(Number(e.data.time)||0,e.data.playing===true)}};
  window.addEventListener('album-invite',invite);window.addEventListener('album-picker',choose);window.addEventListener('album-toast',notify);window.addEventListener('album-reset',reset);window.addEventListener('message',message);
  const chapter=params.get('chapter');if(chapter)openScenario(chapter);
  announceReady();
  return()=>{acknowledgeReady();window.removeEventListener('album-invite',invite);window.removeEventListener('album-picker',choose);window.removeEventListener('album-toast',notify);window.removeEventListener('album-reset',reset);window.removeEventListener('message',message)};
 },[]);
 useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(id)},[toast]);
 function addSelected(){if(!picker)return;const selected=selection.map(i=>memories[i]);const s=getAppStore();if(picker.mode==='create')picker.resolve?.(selected.map(p=>({id:p.id,location:p.url})));else if(picker.mode==='cover'){const p=selected[0];if(p)s.setAlbumContent(s.albumContent.map(x=>({...x,mainCover:x.id===p.id})));s.setIsUploadChooserOpen(false)}else{const added=selected.map((p,i)=>({...p,id:'upload-'+Date.now()+'-'+i,mainCover:false,url:p.url.replace('&albumCover=true','')}));s.setAlbumContent([...added,...s.albumContent]);if(added[0])s.setNewAlbumItemId(added[0].id)}setPicker(null);setSelection([])}
 const closePicker=()=>{picker?.resolve?.([]);setPicker(null);setSelection([])};
 return <><Layout key={revision}/>{invitation&&<Invitation onClose={()=>setInvitation(false)}/>}{picker&&<BottomSheet isOpen onClose={closePicker} snapPoints={[430]} header={<div className="picker-header"><Text size={TypographyT5} weight={FontWeights.semibold}>{picker.mode==='cover'?'Choose a cover':'Select photos'}</Text><button onClick={closePicker} aria-label="Close photo chooser"><IconCross/></button></div>} footer={<Button size={ButtonSizeMD} isFullWidth isDisabled={!selection.length} onClick={addSelected}>{picker.mode==='cover'?'Use as cover':`Add ${selection.length||''} ${selection.length===1?'photo':'photos'}`}</Button>}><div className="sample-picker">{memories.slice(0,3).map((p,i)=><button key={p.id} aria-label={`Select photo ${i+1}`} aria-pressed={selection.includes(i)} onClick={()=>setSelection(v=>picker.mode==='cover'?[i]:v.includes(i)?v.filter(n=>n!==i):[...v,i])}><SourcePhoto src={p.url} alt={`Photo ${i+1}`}/><span>{selection.includes(i)?'✓':''}</span></button>)}</div></BottomSheet>}{toast&&<div className="toast" role="status">{toast}</div>}</>
}
function CupidHero(){
 const holder=useRef<HTMLDivElement>(null),player=useRef<any>(null);
 const animation=useFetchAnimation('./media/native-f8558cc6-c310-4d11-9bc0-467f6f98d5ce.json');
 const clock=useRef({time:0,at:performance.now(),playing:true});
 useEffect(()=>{
  if(!animation||!holder.current)return;
  const instance=lottie.loadAnimation({container:holder.current,renderer:'svg',loop:true,autoplay:false,animationData:animation,rendererSettings:{preserveAspectRatio:'xMidYMid slice'}});player.current=instance;
  return()=>{instance.destroy();player.current=null};
 },[animation]);
 useEffect(()=>{
  let raf=0;const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const ready=()=>parent.postMessage({type:'album-ready'},location.origin);
  const retry=parent!==window?window.setInterval(ready,500):undefined;
  const receive=(e:MessageEvent)=>{if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='portfolio-motion')return;clearInterval(retry);clock.current={time:Number(e.data.time)||0,at:performance.now(),playing:e.data.playing===true}};
  addEventListener('message',receive);ready();
  const tick=(now:number)=>{const c=clock.current,a=player.current;const time=c.time+(c.playing&&!document.hidden&&!reduced.matches?(now-c.at)/1000:0);if(a?.totalFrames)a.goToAndStop((time*a.frameRate)%a.totalFrames,true);raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);clearInterval(retry);removeEventListener('message',receive)};
 },[]);
 return <div className="cupid-hero" ref={holder} role="img" aria-label="Cupid shooting a heart-shaped arrow"/>;
}
function Gallery(){
 const frame=useRef<HTMLIFrameElement>(null),clock=useRef({time:0,at:performance.now(),playing:true});const [t,setT]=useState(0);
 useEffect(()=>{let raf=0;const reduced=matchMedia('(prefers-reduced-motion:reduce)');const message=(e:MessageEvent)=>{if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='portfolio-motion')return;clock.current={time:Number(e.data.time)||0,at:performance.now(),playing:e.data.playing===true};};window.addEventListener('message',message);parent.postMessage({type:'album-ready'},location.origin);const tick=(now:number)=>{const c=clock.current;const playing=c.playing&&!document.hidden&&!reduced.matches;const time=c.time+(playing?(now-c.at)/1000:0);setT(time);frame.current?.contentWindow?.postMessage({type:'album-gallery-time',time,playing},location.origin);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);window.removeEventListener('message',message)}},[]);
 const phase=t%(scene==='onboarding'?24:20);const smooth=(v:number)=>{const x=Math.max(0,Math.min(1,v));return x*x*(3-2*x)};let y=-10-80*smooth((phase-16)/1.4);if(scene==='filters'){const stops=[[0,-440],[1,-440],[3,-260],[6,-290],[10,-310],[14,-430],[16,-205],[20,-205]];y=stops[0][1];for(let i=1;i<stops.length;i++){const [at,next]=stops[i];const prev=stops[i-1][1];if(phase>=at)y=next;else if(phase>=at-1.2){y=prev+(next-prev)*smooth((phase-at+1.2)/1.2);break}else break;}y-=Math.max(0,300-window.innerHeight);}
 return <div className={`gallery-viewport ${scene}`}><iframe ref={frame} src={`./?native-gallery=1&scene=${scene}`} title="Shared Albums source interaction" tabIndex={-1} style={{transform:`translate(-50%,${y}px)`}}/></div>
}
createRoot(document.getElementById('root')!).render(gallery?(scene==='onboarding'?<CupidHero/>:<Gallery/>):<NativeApp/>);
