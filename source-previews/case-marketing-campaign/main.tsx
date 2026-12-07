import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {useFoundation} from '@picsart/design-system/hooks/initFoundation';
import Main from '@/components/Main';
import VideoConceptCard from '@/components/CreativeAssets/components/VideoConceptCard';
import {VIDEO_CONCEPT_CATALOG} from '@/constants/videoConcepts';
import {Text} from '@picsart/design-system/components/Text';
import {getAppStore,useAppStore} from '@/store';
import {COUNTRY_LOCATIONS} from '@/constants/locations';
import {TAB} from '@/types/tabs';
import {TABS} from '@/constants/tabs';
import {executeWorkflow} from './adapters/amsGateway';
import '@/styles.scss';
import './player.css';
const gallery=new URLSearchParams(location.search).has('gallery');
const initial=useAppStore.getState();
let epoch=0;
function reset(){epoch++;useAppStore.setState({...initial,tabs:TABS.map(t=>({...t})),goal:'sell_more',destinationUrl:'https://glowlab.example',location:COUNTRY_LOCATIONS.find(c=>c.name==='United Kingdom')||COUNTRY_LOCATIONS[0],creatives:[{url:'./media/home-creatives/skincare-product.png',type:'image'}],businessName:'Glow Lab',productName:'Glow Lab skincare',productDescription:'Everyday skincare essentials.',prefillStatus:'done'});const s=getAppStore();s.setCreatives(s.creatives);s.setLocation(s.location)}
reset();
async function prepare(){const current=epoch;const s=getAppStore();if(s.campaignDraft)return;const result=await executeWorkflow('prepare-campaign',{landingUrl:s.destinationUrl,productName:s.productName,businessName:s.businessName,dailyBudgetCredits:35});if(epoch===current)getAppStore().setCampaignPreparation(result as any)}
// The parent module can finish loading after this iframe. Keep announcing
// readiness until it sends a supported command, without resetting its draft.
function announceReady(){
 const announce=()=>parent.postMessage({type:'campaign-ready'},location.origin);
 const timer=parent!==window?window.setInterval(announce,500):undefined;
 announce();
 return ()=>window.clearInterval(timer);
}
function App(){
 useFoundation({});
 const [revision,setRevision]=useState(0),[notice,setNotice]=useState('');
 function open(name:string){reset();setRevision(n=>n+1);const s=getAppStore();if(name==='assets'||name==='budget'||name==='review'){s.setTabs(TABS.map(t=>({...t,isCompleted:true})));s.setActiveTab(name==='assets'?TAB.CREATIVE_ASSETS:TAB.BUDGET);prepare();if(name==='review')s.openReviewPopup()}}
 useEffect(()=>{
  const message=(event:MessageEvent)=>{
   if(event.origin!==location.origin||event.source!==parent||event.data?.type!=='campaign-scenario'||!['business','assets','budget','review'].includes(event.data.name))return;
   stopReady();open(event.data.name);
  };
  const notify=(event:Event)=>setNotice((event as CustomEvent).detail),restart=()=>open('business');
  window.addEventListener('message',message);document.addEventListener('preview-notice',notify);document.addEventListener('campaign-reset',restart);
  const stopReady=announceReady();
  return()=>{stopReady();window.removeEventListener('message',message);document.removeEventListener('preview-notice',notify);document.removeEventListener('campaign-reset',restart)};
 },[]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),3500);return()=>clearTimeout(timer)},[notice]);
 return <><Main key={revision}/>{notice&&<div className="sample-notice" role="status">{notice}</div>}</>;
}
document.documentElement.classList.add('light');
function GalleryPlayer(){
 useFoundation({});
 const [time,setTime]=useState(2.5);
 const [playing,setPlaying]=useState(false);
 const phase=time%14;
 const counts=[phase>=2.2&&phase<12?1:0,phase>=6.2&&phase<12?1:0];
 useEffect(()=>{
  const message=(event:MessageEvent)=>{
   if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='portfolio-motion'||typeof event.data.time!=='number'||!Number.isFinite(event.data.time)||typeof event.data.playing!=='boolean')return;
   stopReady();setTime(event.data.time);setPlaying(event.data.playing);
  };
  window.addEventListener('message',message);
  const stopReady=announceReady();
  return()=>{stopReady();window.removeEventListener('message',message)};
 },[]);
 useEffect(()=>{document.querySelectorAll('video').forEach((video,i)=>{const local=(time+i*2)%Math.max(video.duration||14,1);if(Math.abs(video.currentTime-local)>.4)video.currentTime=local;if(playing){video.play().catch(()=>{})}else video.pause()})},[time,playing]);
 return <div className="gallery-native"><div className="gallery-native-heading"><Text elementType="h2" size="t5" weight="bold">Choose your video concepts</Text><Text elementType="span" size="t2" color="tint-1">{counts[0]+counts[1]} selected</Text></div><div className="gallery-native-pair">{VIDEO_CONCEPT_CATALOG.slice(0,2).map((concept,i)=><VideoConceptCard key={concept.id} name={concept.name} videoUrl={concept.videoUrl} count={counts[i]} onIncrement={()=>{}} onDecrement={()=>{}} dataTestId={'gallery-concept-'+i}/>)}</div><span className={'gallery-tap '+(phase>1.7&&phase<2.5?'first':phase>5.7&&phase<6.5?'second':'hidden')}/></div>
}
createRoot(document.getElementById('root')!).render(gallery?<GalleryPlayer/>:<App/>);
