const source='../../assets/activation/',early='../../assets/work-originals/approved/';
const screen=document.querySelector('#screen'),image=document.querySelector('#source-screen'),controls=document.querySelector('#controls'),transition=document.querySelector('#transition');
const images={intent:'intent',video:'video-content',photo:'photo-content',ai:'ai-content',cadence:'cadence',audience:'audience',videoLanding:'video-landing',photoLanding:'photo-landing',aiLanding:'ai-landing',offer:'onboarding-offer',filters:'onboarding-filters',editor:'onboarding-edit'};
const alts={intent:'What do you want to do? Video editing, edit or retouch photos, or create with AI.',video:'What type of content are you creating? Vlogs, Viral Reels, Cartoons and Animations, Ads and Promos, Tutorials, Other.',photo:'What do you usually edit? Selfies, Ads and Promos, Memes, Product Shots, Fan Art, Documents, Logos, Other.',ai:'What type of content are we creating? Viral videos, Daily life, Birthday and Occasions, UGC and Ads, Tutorials, Pranks and Entertainment, Other.',cadence:'How often are you creating content? Multiple times per day, A few posts per weekly, Project-based.',audience:'Who are you creating content for? Myself, friends and family; My followers; My business or brand; Other.',videoLanding:'Original Create Videos destination with AI video tools, Craft your story and featured video models.',photoLanding:'Original Create Photos destination with photo editing actions and AI tools.',aiLanding:'Original AI Playground with effects, discovery and prompt entry.',offer:'Your first AI generation is on us. Five credits to get started.',filters:'Apply an AI filter. Your first generation is free, pick a photo to start.',editor:'Original prepared result with Continue editing, Download and Enhance another actions.'};
const choices={video:['Vlogs','Viral Reels','Cartoons & Animations','Ads & Promos','Tutorials','Other'],photo:['Selfies','Ads & Promos','Memes','Product Shots','Fan Art','Documents','Logos','Other'],ai:['Viral videos','Daily life','Birthday & Occasions','UGC & Ads','Tutorials','Pranks & Entertainment','Other']};
let state='intent',mode='intent',branch='video',variant='cadence',selection=[],context='',busy=false,pending;
const path=()=>mode==='creation'?['offer','filters','editor']:['intent',branch,variant,branch+'Landing'];
const send=(type,extra={})=>parent.postMessage({type,...extra},location.origin);
function notify(){send('activation-state',{state,mode,branch,variant,selection:[...selection],context,index:Math.max(0,path().indexOf(state))})}
function button(label,x,y,w,h,action,cls=''){const b=document.createElement('button');b.className='hotspot '+cls;b.setAttribute('aria-label',label);b.style.cssText=`left:${x/375*100}%;top:${y/812*100}%;width:${w/375*100}%;height:${h/812*100}%`;b.addEventListener('click',()=>{if(busy)return;b.classList.remove('tap');void b.offsetWidth;b.classList.add('tap');action(b)});controls.append(b);return b}
function move(next){if(!images[next])return;show(next)}
function back(){const order=path(),i=order.indexOf(state);if(i>0)move(order[i-1]);else if(mode==='creation'&&state!=='offer')move('offer')}
function reset(){clearTimeout(pending);busy=false;selection=[];context='';branch='video';show(mode==='creation'?'offer':'intent')}
function chosen(b,label,auto=false){if(auto){selection=[label];b.dataset.selected='true';notify();busy=true;pending=setTimeout(()=>{busy=false;move(variant)},220)}else{selection=selection.includes(label)?selection.filter(x=>x!==label):[...selection,label];controls.querySelectorAll('.choice').forEach(el=>el.dataset.selected=String(selection.includes(el.getAttribute('aria-label'))));controls.querySelector('.next').disabled=!selection.length;notify()}}
function inspect(b,action){controls.querySelectorAll('.inspect-selected').forEach(x=>x.classList.remove('inspect-selected'));b.classList.add('inspect-selected');send('activation-inspect',{action,branch})}
function show(next,report=true,animate=true){if(!images[next])return;clearTimeout(pending);busy=false;const old=image.src;const changed=state!==next;state=next;screen.dataset.state=next;image.src=(['offer','filters','editor'].includes(next)?early:source)+images[next]+'.png';image.alt=alts[next];controls.replaceChildren();
 if(changed&&animate){transition.style.backgroundImage=`url("${old}")`;transition.classList.remove('transition-out');image.classList.remove('step-enter');void transition.offsetWidth;transition.classList.add('transition-out');image.classList.add('step-enter')}
 if(next==='intent'){
  [['Video editing','video'],['Edit or retouch photos','photo'],['Create with AI','ai']].forEach(([name,key],i)=>button(name,21,220+i*100,333,77,()=>{branch=key;selection=key==='video'?['Vlogs']:[];context='';move(key)}));
  button('Skip onboarding',303,52,53,37,()=>{selection=[];move(branch+'Landing')});
 } else if(choices[next]){
  const start=next==='ai'?227:216;const gap=next==='video'?146:140.5;
  choices[next].forEach((label,i)=>{const b=button(label,21+(i%2)*174,(next==='ai'&&i===6?658:start+Math.floor(i/2)*gap),161,next==='video'?126:127,b=>chosen(b,label,next!=='video'),'choice '+(i===0&&next!=='photo'?'source-selected':''));b.dataset.selected=String(selection.includes(label))});
  if(next==='video'){const b=button('Next',21,728,333,40,()=>move(variant),'next');b.disabled=!selection.length}
  button('Back',20,49,43,43,()=>move('intent'));button('Skip content choices',302,49,53,43,()=>{selection=[];move(variant)});
 } else if(next==='cadence'){
  ['Multiple times per day','A few posts per weekly','Project-based'].forEach((label,i)=>button(label,22,220+i*100,331,77,b=>{context=label;b.classList.add('inspect-selected');notify();busy=true;pending=setTimeout(()=>{busy=false;move(branch+'Landing')},220)}));
  button('Back',20,49,43,43,()=>move(branch));button('Skip cadence question',302,49,53,43,()=>{context='';move(branch+'Landing')});
 } else if(next==='audience'){
  const a=[['Myself, friends & family',21,216],['My followers',196,216],['My business or brand',21,356.5],['My followers — second option',196,356.5],['Other',21,505]];
  a.forEach(([label,x,y])=>button(label,x,y,161,127,b=>{context=label;b.classList.add('inspect-selected');notify();busy=true;pending=setTimeout(()=>{busy=false;move(branch+'Landing')},220)}));
  button('Back',20,49,43,43,()=>move(branch));button('Skip audience question',302,49,53,43,()=>{context='';move(branch+'Landing')});
 } else if(next.endsWith('Landing')){
  if(next!=='aiLanding'){
   button('Photos destination',5,97,59,38,()=>{branch='photo';move('photoLanding')});button('Videos destination',64,97,55,38,()=>{branch='video';move('videoLanding')});
   if(next==='videoLanding'){button('Inspect AI video tools',12,140,350,157,b=>inspect(b,'videoTools'));button('Inspect Craft your story',12,448,350,198,b=>inspect(b,'videoStories'))}
   else{button('Inspect photo editing tools',12,355,350,126,b=>inspect(b,'photoTools'));button('Inspect AI photo tools',12,495,350,152,b=>inspect(b,'photoAI'))}
   button('Inspect Start with a photo or video',10,687,352,48,b=>inspect(b,'start'));
  }else{button('Inspect one-tap effects',11,102,353,218,b=>inspect(b,'effects'));button('Inspect Picsart Effects',11,323,353,235,b=>inspect(b,'effects'));button('Inspect prompt entry',11,668,353,51,b=>inspect(b,'prompt'))}
 }else if(next==='offer'){
  button('See AI tools',22,693,332,49,()=>move('filters'));button('Not now',109,752,157,36,b=>inspect(b,'optional'));button('Skip offer',304,56,49,35,b=>inspect(b,'optional'));button('Back',22,53,40,40,b=>inspect(b,'optional'));
 }else if(next==='filters'){
  button('Pick a photo',43,402,289,48,()=>move('editor'));button('Back',22,53,40,40,()=>move('offer'));button('Skip',304,53,49,40,b=>inspect(b,'optional'));
 }else if(next==='editor'){
  const mask=document.createElement('div');mask.className='editor-clear';controls.append(mask);
  button('Back',22,53,40,40,()=>move('filters'));button('Done',287,50,68,34,b=>inspect(b,'finish'));button('Continue editing',23,676,279,45,b=>inspect(b,'continue'));button('Download image',313,676,45,45,b=>inspect(b,'save'));button('Enhance another',23,728,334,45,()=>move('filters'));
 }
 document.querySelector('#state-announcement').textContent=alts[state];if(report)notify();
}
let retry;function ready(){send('activation-ready')}
addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='activation-command')return;const d=e.data;if(!['intent','creation'].includes(d.mode)||!['cadence','audience'].includes(d.variant)||!['video','photo','ai'].includes(d.branch))return;if(!images[d.state]&&!['back','restart'].includes(d.state))return;clearInterval(retry);mode=d.mode;variant=d.variant;branch=d.branch;if(d.state==='back')back();else if(d.state==='restart')reset();else{if(choices[d.state]&&d.state!==state)selection=d.state==='video'?['Vlogs']:[];show(d.state,true)}});
show('intent',false,false);if(parent!==window)retry=setInterval(ready,500);ready();
