// Card-specific motion made from original interface layers. All timing is editorial.
const O='./assets/work-originals/',P='./assets/projects/',L='./assets/motion-layers/';
const A=O+'approved/';
const assetUrl=src=>new URL(src,import.meta.url).href;
const assets={};
const load=src=>assets[src]??(assets[src]=new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>resolve(null);i.src=assetUrl(src);}));
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>1-Math.pow(1-clamp(x),3);
const mix=(a,b,t)=>a+(b-a)*clamp(t);
const step=(t,a,b)=>ease((t-a)/(b-a));
const sources={
 onboarding:['onboarding-offer','onboarding-filters','onboarding-edit','onboarding-stars'].map(x=>A+x+'.png'),
 albums:['albums-filters','albums-loading','albums-applied','albums-reactions'].map(x=>A+x+'.png'),
 swipe:['swipe-front','swipe-accepted','swipe-next','swipe-screen'].map(x=>A+x+'.png'),
 reactions:['answer','quickbar-noheart','quick-heart-button','user-heart'].map(x=>L+x+'.png'),
 queue:['composer-base','composer-first','composer-second','composer-idle','queue-one-collapsed','queue-two-collapsed','queue-two','queue-editing','composer-edited','queue-final'].map(x=>L+x+'.png'),
 schedule:[O+'schedule-proposal.jpg',O+'schedule-current.jpg',O+'schedule-confirmed-current.png'],
 'carbon-search':[P+'carbon-search.png'],
 'carbon-feedback':[P+'carbon-explainability.png'],
 'carbon-rules':[P+'carbon-allocation.png'],
 matching:[O+'matching-home.png',O+'matching-intro.png'],
 'carbon-material':[O+'carbon-material.png'],
 'carbon-method':[O+'carbon-method.png'],
 canvas:[O+'canvas.png']
};
const stillTimes={onboarding:5.5,campaign:2.5,albums:6,swipe:1.2,reactions:4.2,queue:7.4,schedule:5.2,'carbon-search':5,'carbon-feedback':2,'carbon-rules':6,matching:8,sage:8.5,canvas:6,'carbon-material':2,'carbon-method':6,handoff:10,voice:7.8};
const durations={onboarding:15,campaign:12,albums:12,swipe:8,reactions:8,queue:12,schedule:10,'carbon-search':8,'carbon-feedback':8,'carbon-rules':9,matching:12,sage:14,canvas:9,'carbon-material':11,'carbon-method':10,handoff:12,voice:11};
const nativePreviews={
 schedule:'./work/agent-scheduling/gallery.html?v=20261207-r14',
 campaign:'./work/marketing-campaign/gallery.html?v=20261207-r14',
 albums:'./work/shared-albums/gallery.html?scene=filters&v=20261207-r14',
 matching:'./work-previews/matching/?v=20261207-r6',
 handoff:'./work/agent-handoff/demo/?gallery=1&v=20261207-r6',
 'carbon-search':'./work/carbon-instincts/gallery.html?detail=search&v=20261207-r6',
 'carbon-feedback':'./work/carbon-instincts/gallery.html?detail=correction&v=20261207-r6',
 'carbon-rules':'./work/carbon-instincts/gallery.html?detail=allocation&v=20261207-r6',
 'carbon-material':'./work/carbon-instincts/gallery.html?detail=connections&v=20261207-r6',
 'carbon-method':'./work/carbon-instincts/gallery.html?detail=method&v=20261207-r6'
};
const coverIds=new Set(['handoff','voice','carbon-search','schedule','reactions','sage','campaign','carbon-feedback','matching','queue','albums','carbon-rules','canvas','carbon-material','onboarding','carbon-method','case-agents','case-marketing','case-voice','case-activation','case-carbon','case-albums']);
export function motionMarkup(p){
 const id=p.coverId||p.id;
 const revision=id==='albums'?'?v=20261214-cupid-fit':id==='case-agents'?'?v=20261207-agents-grid':id==='case-activation'?'?v=20261207-activation-grid':id==='case-albums'?'?v=20261207-cupid-fit':id==='case-marketing'?'?v=20261207-personality':id==='case-voice'?'?v=20261207-camera-trailer':'';
 if(coverIds.has(id))return `<img class="preview-poster" src="${assetUrl('./assets/covers/'+id+'.jpg'+revision)}" alt="" width="960" height="720" decoding="async"><video class="cover-video" data-cover="${id}" data-src="${assetUrl('./assets/covers/'+id+'.mp4'+revision)}" poster="${assetUrl('./assets/covers/'+id+'.jpg'+revision)}" width="960" height="720" preload="none" muted playsinline loop aria-hidden="true" tabindex="-1" disablepictureinpicture></video>`;
 if(nativePreviews[p.id])return `<iframe class="motion-frame" data-motion-frame="${p.id}" data-src="${assetUrl(nativePreviews[p.id])}" tabindex="-1" title="${p.title} — animated UI detail" aria-hidden="true" sandbox="allow-scripts allow-same-origin" allow="microphone 'none'; camera 'none'"></iframe>`;
 return `<canvas class="motion-canvas" data-motion-canvas="${p.id}" role="img" aria-label="${p.title} — animated UI detail"></canvas>`;
}
export function renderer(canvas,id,images){
 const g=canvas.getContext('2d');
 function sprite(key,x,y,w,h,alpha=1){const i=images[key];if(!i||alpha<=0)return;g.save();g.globalAlpha=clamp(alpha);g.drawImage(i,x,y,w,h);g.restore();}
 function crop(key,sx,sy,sw,sh,x,y,w,h=sh*w/sw,alpha=1){const i=images[key];if(!i||alpha<=0)return;g.save();g.globalAlpha=clamp(alpha);g.drawImage(i,sx,sy,sw,sh,x,y,w,h);g.restore();}
 function source(key,box,x,y,w,alpha=1){crop(key,...box,x,y,w,box[3]*w/box[2],alpha);}
 function clip(x,y,w,h,fn){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore();}
 function ring(x,y,t,start,col='#ffffff'){const p=clamp((t-start)/.6);if(p<=0||p>=1)return;g.save();g.strokeStyle=col;g.globalAlpha=(1-p)*.5;g.lineWidth=2;g.beginPath();g.arc(x,y,6+p*16,0,Math.PI*2);g.stroke();g.restore();}
 const bg=['albums','swipe','carbon-search','carbon-feedback','carbon-rules','carbon-material','carbon-method'].includes(id)?'#fff':id==='sage'?'#fdfdfd':'#111111';
 return t=>{
  // Size the drawing buffer from layout, not the shrinking bounds during a flip.
  const width=canvas.clientWidth,height=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);if(!width||!height)return;
  const w=Math.round(width*dpr),h=Math.round(height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  const scale=w/520,pad=(h-360*scale)/2;g.setTransform(scale,0,0,scale,0,pad);g.fillStyle=bg;g.fillRect(0,-pad/scale,520,h/scale);
  t%=durations[id];canvas.dataset.motionTime=t.toFixed(2);
  if(id==='reactions'){
   const answer=step(t,0,.6),menu=step(t,.8,1.4)*(1-step(t,3.1,3.5));
   sprite(L+'answer.png',36,150+12*(1-answer),448,78,answer);
   sprite(L+'quickbar-noheart.png',86,70+14*(1-menu),348,60,menu);
   const press=t>2.8&&t<3.1?Math.sin((t-2.8)/.3*Math.PI):0;
   const k=1-.12*press;sprite(L+'quick-heart-button.png',94+22*(1-k),78+22*(1-k),44*k,44*k,menu);
   const pop=step(t,3.3,3.7);sprite(L+'user-heart.png',36+22*(1-pop),240+22*(1-pop),44*pop,44*pop,pop);ring(58,262,t,3.4,'#ff71cc');
   if(t>7.5){g.fillStyle='#111';g.globalAlpha=step(t,7.5,8);g.fillRect(0,0,520,360);g.globalAlpha=1;}
  }
  if(id==='queue'){
   let q=null,c='composer-first',h=114,y=198;
   if(t<2.4){sprite(L+'composer-base.png',32,y,456,114);clip(49,y+12,420*step(t,.3,2),38,()=>sprite(L+'composer-first.png',32,y,456,114));}
   else if(t<3.5){q='queue-one-collapsed';c='composer-idle';h=62;y=250;}
   else if(t<5.5){q='queue-one-collapsed';c='composer-second';y=198;}
   else if(t<6.6){q='queue-two-collapsed';c='composer-idle';h=62;y=250;}
   else if(t<8.2){q='queue-two';c='composer-idle';h=62;y=250;}
   else if(t<10){q='queue-editing';c='composer-edited';h=110;y=202;}
   else{q='queue-final';c='composer-idle';h=62;y=250;}
   if(q){const qh=q==='queue-two'||q==='queue-final'?170:q==='queue-editing'?125:81;
    const enter=step(t,q==='queue-one-collapsed'?2.4:q==='queue-two-collapsed'?5.5:q==='queue-two'?6.6:q==='queue-editing'?8.2:10,(q==='queue-one-collapsed'?2.4:q==='queue-two-collapsed'?5.5:q==='queue-two'?6.6:q==='queue-editing'?8.2:10)+.45);
    sprite(L+q+'.png',32,y-qh+20+10*(1-enter),456,qh,enter);sprite(L+c+'.png',32,y,456,h);
    if(c==='composer-second'){sprite(L+'composer-base.png',32,y,456,114);clip(49,y+12,420*step(t,3.6,5.1),38,()=>sprite(L+'composer-second.png',32,y,456,114));}
   }
   ring(458,281,t,2.2,'#ff47ff');ring(458,281,t,5.3,'#ff47ff');
  }
  if(id==='schedule'){
   if(t<3.2){const s=step(t,0,.6);source(O+'schedule-proposal.jpg',[263,155,560,269],24,70+14*(1-s),472,s);ring(99,245,t,2.7);}
   else if(t<7){const s=step(t,3.2,3.7);source(O+'schedule-current.jpg',[24,266,522,316],30,38+20*(1-s),460,s);}
   else{const s=step(t,7,7.5);source(O+'schedule-confirmed-current.png',[361,155,560,283],24,70+14*(1-s),472,s);}
  }
  if(id==='carbon-search'){
   source(P+'carbon-search.png',[1118,349,150,168],195,32,130);
   const rows=[[1096,535,226,40],[1096,583,270,40],[1096,630,226,40]];
   rows.forEach((box,i)=>{const p=step(t,.6+i*1.6,1.2+i*1.6);source(P+'carbon-search.png',box,118,195+i*48+10*(1-p),box[2],p);});
   // The source's reasoning steps appear one at a time while the search runs.
   const pulse=.35+.65*(.5+.5*Math.sin(t*3));g.strokeStyle=`rgba(44,104,145,${pulse})`;g.lineWidth=2;g.beginPath();g.arc(258,88,59,t*1.7,t*1.7+1.2);g.stroke();
  }
  if(id==='carbon-feedback'){
   const next=step(t,4.1,4.8);
   source(P+'carbon-explainability.png',[28,130,434,225],26,63-16*next,468,1-next);
   source(P+'carbon-explainability.png',[28,378,434,172],26,109+16*(1-next),468,next);
   ring(55,263,t,1.8,'#2c6891');ring(163,263,t,2.9,'#2c6891');ring(427,263,t,3.8,'#2c6891');
  }
  if(id==='carbon-rules'){
   const s=step(t,0,.6);source(P+'carbon-allocation.png',[2538,609,520,92],18,48+10*(1-s),484,s);ring(349,105,t,2.5,'#2b6492');
   const row=step(t,3,3.8);source(P+'carbon-allocation.png',[1910,827,520,83],18,166,484,row);
   // The original allocation block extends across the source timeline.
   clip(18,246,291*step(t,3.5,5.2),91,()=>source(P+'carbon-allocation.png',[1910,950,291,91],18,246,291,row));
  }
  if(id==='matching'){
   if(t<3){const s=step(t,0,.6);source(O+'matching-home.png',[778,365,399,114],32,122+15*(1-s),456,s);ring(448,169,t,2.4,'#c369e5');}
   else{const s=step(t,3,3.6);source(O+'matching-intro.png',[104,162,535,83],82,45+12*(1-s),402,s);
    const p=step(t,4.3,4.8);source(O+'matching-intro.png',[9,271,628,150],28,155+15*(1-p),464,p);
    source(O+'matching-intro.png',[20,66,400,22],30,316,400,step(t,5,5.5));}
  }
  if(id==='carbon-material'){
   const key=O+'carbon-material.png';
   // Three intact component groups from the original material sheet.
   if(t<3.8){const p=step(t,0,.5);source(key,[40,154,392,231],40,42+14*(1-p),440,p);}
   else if(t<7.1){const p=step(t,3.8,4.35);source(key,[40,437,390,241],40,44+14*(1-p),440,p);}
   else{const p=step(t,7.1,7.65);source(key,[458,154,422,225],36,44+14*(1-p),448,p);}
  }
  if(id==='carbon-method'){
   const key=O+'carbon-method.png';
   if(t<4.4){const p=step(t,0,.5);source(key,[39,153,274,41],38,40+12*(1-p),444,p);
    source(key,[37,224,520,24],38,131,444,step(t,.65,1.2));
    const field=step(t,.8,1.3);source(key,[37,254,390,56],38,169,400,field);source(key,[831,254,43,56],438,169,44,field);
    [0,1].forEach(i=>{const a=step(t,1.5+i*.55,2+i*.55);source(key,[37+i*173,325,155,34],38+i*230,260+10*(1-a),214,a);});
   }else{const p=step(t,4.4,5);source(key,[37,391,406,94],38,42+10*(1-p),444,p);
    source(key,[37,523,406,93],38,181,444,step(t,5.1,5.7));
    source(key,[701,656,173,37],302,302,180,step(t,7,7.5));ring(397,320,t,8.2,'#2c6891');}
  }

  if(id==='albums'){
   const before=A+'albums-filters.png',loading=A+'albums-loading.png',applied=A+'albums-applied.png',reaction=A+'albums-reactions.png';
   g.fillStyle='#fdfdfd';g.fillRect(0,-pad/scale,520,h/scale);
   if(t<3.1){
    // A camera move from the photo to the real filter rail; never a whole tiny phone.
    const camera=mix(1020,1640,step(t,.8,2.2));
    source(before,[0,camera,1125,779],0,0,520);
   }else if(t<5){
    source(loading,[60,980,1005,740],30,10,460);
    // Animate only the original icon inside its white badge, on the shared clock.
    const phase=(t-3.1)*Math.PI*2,cy=10+(1230-980)*460/1005;
    g.fillStyle='#f7f7f7';g.beginPath();g.arc(260,cy,81.8,0,Math.PI*2);g.fill();
    g.save();g.translate(260,cy-2*Math.sin(phase));g.rotate(.085*Math.sin(phase));
    const pulse=1+.045*Math.sin(phase-.6);g.scale(pulse,pulse);
    source(loading,[471,1174,184,114],-42,-26,84);g.restore();
    g.save();g.strokeStyle='#c800ce';g.globalAlpha=.48;g.lineWidth=2;g.lineCap='round';
    g.beginPath();g.arc(260,cy,85,phase*.8,phase*.8+1.25);g.stroke();g.restore();
   }else if(t<8.2){
    const p=step(t,5,5.45);
    source(applied,[66,691,988,1090],144,14+8*(1-p),232,p);
    source(applied,[48,2112,1029,120],80,294+12*(1-step(t,5.6,6.1)),360,step(t,5.6,6.1));
    ring(260,315,t,7.4,'#c800ca');
   }else{
    // Same original photo, with the actual reaction popup and collaborator row.
    const p=step(t,8.2,8.7);
    clip(28,18,464,263,()=>source(reaction,[66,1040,988,560],28,18,464));
    const pop=step(t,8.8,9.25);
    source(reaction,[44,1764,586,170],26,211+12*(1-pop),286,pop);
    source(reaction,[45,1940,1035,140],28,295,464,p);
    ring(258,267,t,10,'#cb00ce');
   }
   if(t>11.6){g.fillStyle='#fdfdfd';g.globalAlpha=step(t,11.6,12);g.fillRect(0,0,520,360);g.globalAlpha=1;}
  }
  if(id==='onboarding'){
   const offer=A+'onboarding-offer.png',filters=A+'onboarding-filters.png',edit=A+'onboarding-edit.png';
   // Original component groups, with a continuous editorial camera and touch cues.
   function tap(x,y,start){
    const v=(t-start)/.65;if(v<0||v>1)return;
    g.save();g.globalAlpha=.65*(1-v);g.fillStyle='#fff';g.beginPath();g.arc(x,y,6+8*v,0,Math.PI*2);g.fill();
    g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(x,y,10+19*v,0,Math.PI*2);g.stroke();g.restore();
   }
   if(t<4){
    // Zoom the original star artwork back to reveal intact copy and CTA groups.
    const q=step(t,.5,1.6),starW=mix(330,160,q);
    source(A+'onboarding-stars.png',[0,90,1125,1060],260-starW/2,mix(10,-20,q),starW);
    const copyIn=step(t,1,1.55);
    source(offer,[72,1115,981,235],40,119+12*(1-copyIn),440,copyIn);
    source(offer,[72,1365,981,145],40,230,440,copyIn);
    const action=step(t,1.8,2.25);
    g.save();g.beginPath();g.roundRect(90,296+16*(1-action),340,49.45,25);g.clip();
    source(offer,[66,2078,997,145],90,296+16*(1-action),340,action);g.restore();
    tap(260,320,3.25);
   }else if(t<8.6){
    // Exact heading, photo-pair and CTA, reframed as one focused composition.
    const move=step(t,6.1,7.2),z=mix(1,1.15,move);
    g.save();g.translate(260,260);g.scale(z,z);g.translate(-260,-260-20*move);
    source(filters,[160,315,805,125],60,18,400,1-step(t,6.1,6.5));
    source(filters,[195,555,765,510],107,82,306);
    source(filters,[126,1206,872,147],76,292,368);
    g.restore();tap(260,310,7.8);
   }else{
    // Zoom from the original portrait into its complete photo and editing action.
    // The source's unfinished thumbnail labels are outside the editorial crop.
    const out=step(t,8.8,10.8),photoW=mix(520,220,out);
    source(edit,[72,298,996,1257],260-photoW/2,mix(-70,10,out),photoW);
    const controls=step(t,11,11.6);
    source(edit,[72,2028,997,132],60,299+16*(1-controls),400,controls);
   }
   if(t>14.6){g.globalAlpha=step(t,14.6,15);g.fillStyle='#111';g.fillRect(0,0,520,360);g.globalAlpha=1;}
  }
  if(id==='swipe'){
   const front=A+'swipe-front.png',next=A+'swipe-next.png',accepted=A+'swipe-accepted.png';
   // Complete original layers: source tilt, rounded corners, shadows and feedback.
   const nudge=step(t,1.2,1.8),exit=step(t,2.8,4.15),reset=step(t,6.7,7.5);
   const dx=(24*nudge+470*exit)*(1-reset),rot=(.035*nudge+.18*exit)*(1-reset);
   const settle=step(t,3.3,4.5),ns=mix(.92,1,settle);
   g.save();g.translate(260,180);g.scale(ns,ns);sprite(next,-132,-171,264,342.8);g.restore();
   g.save();g.translate(260+dx,180+14*exit);g.rotate(rot);
   sprite(front,-150,-189,300,377.9,1-reset);
   sprite(accepted,-150,-189,300,377.9,step(t,1.7,2.05)*(1-reset));
   g.restore();
   if(reset>0)sprite(front,110,-9+14*(1-reset),300,377.9,reset);
  }
  if(id==='canvas'){
   g.fillStyle='#1c1c1c';g.fillRect(0,0,520,360);g.fillStyle='#444';for(let x=6;x<520;x+=24)for(let y=5;y<360;y+=24)g.fillRect(x,y,1,1);
   const p=step(t,1.1,4.4);const x=mix(28,246,p),y=mix(88,32,p);
   // Lift and relocate the original selected object, with the original agent-presence label attached.
   g.save();g.shadowColor='#0008';g.shadowBlur=20;source(O+'canvas.png',[363,301,317,375],x,y,226);g.restore();
   source(O+'canvas.png',[1246,221,316,375],mix(268,26,p),mix(30,91,p),226);
  }

 };
}
export function createCardMotion(root,options={}){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let paused=options.paused??reduced.matches,active=true,blocked=false,disposed=false,raf=0,last=0;
 const entries=[...root.querySelectorAll('.work-preview')].map(el=>({el,id:el.closest('[data-work-id]').dataset.workId,canvas:el.querySelector('canvas'),iframe:el.querySelector('iframe'),video:el.querySelector('video.cover-video'),time:stillTimes[el.closest('[data-work-id]').dataset.workId]||0,visible:false,near:false,draw:null,lastPlay:null,lastPost:-1,cleanups:[]}));
 function shouldPlay(e){return active&&e.visible&&!paused&&!reduced.matches&&!blocked&&!document.hidden&&!e.el.closest('.work-flipped')}
 function notify(e,play){e.iframe?.contentWindow?.postMessage({type:'portfolio-motion',time:e.time,playing:play},location.origin)}
 function prepare(e){if(disposed||!active||reduced.matches)return;if(e.video&&!e.video.src){e.video.src=e.video.dataset.src;e.video.preload='auto';e.video.load()}if(e.iframe&&!e.iframe.src)e.iframe.src=e.iframe.dataset.src}
 function videoState(e,play){if(!e.video)return;if(play){prepare(e);if(e.video.readyState>=2)e.el.dataset.videoReady='true';if(e.video.paused){const result=e.video.play();result?.catch(()=>{e.el.dataset.videoReady='false'})}}else{e.video.pause();if(reduced.matches)e.el.dataset.videoReady='false'}e.lastPlay=play}
 function tick(now){raf=0;const delta=last?Math.min((now-last)/1000,.05):0;last=now;let running=false;
  for(const e of entries){const play=shouldPlay(e);e.el.dataset.playing=String(play);if(e.video){if(play!==e.lastPlay)videoState(e,play);continue}if(play){prepare(e);e.time+=delta;running=true}if(e.canvas&&e.draw&&(play||!e.canvas.dataset.motionTime))e.draw(e.time);if(e.iframe&&(Math.floor(e.time*10)!==e.lastPost||!play)){e.lastPost=Math.floor(e.time*10);notify(e,play)}}
  if(running&&!disposed)raf=requestAnimationFrame(tick);
 }
 function wake(){if(!disposed&&!raf){last=0;raf=requestAnimationFrame(tick)}}
 const near=new IntersectionObserver(changes=>{changes.forEach(change=>{const e=entries.find(e=>e.el===change.target);if(e){e.near=change.isIntersecting;if(e.near)prepare(e)}})},{root:root.closest('dialog'),rootMargin:'220px'});
 const observer=new IntersectionObserver(changes=>{changes.forEach(change=>{const e=entries.find(e=>e.el===change.target);if(e)e.visible=change.isIntersecting&&change.intersectionRatio>=.25});wake()},{root:root.closest('dialog'),threshold:[0,.25,.5,1]});
 entries.forEach(e=>{near.observe(e.el);observer.observe(e.el);if(e.video){const ready=()=>{if(!reduced.matches)e.el.dataset.videoReady='true';e.lastPlay=null;wake()};const fail=()=>{e.el.dataset.videoReady='false'};e.video.addEventListener('loadeddata',ready);e.video.addEventListener('error',fail);e.cleanups.push(()=>{e.video.removeEventListener('loadeddata',ready);e.video.removeEventListener('error',fail)});e.video.muted=true;}if(e.iframe){const ready=()=>{notify(e,shouldPlay(e));e.el.dataset.frameReady='true';wake()};e.iframe.addEventListener('load',ready);e.cleanups.push(()=>e.iframe.removeEventListener('load',ready));}if(e.canvas)Promise.all((sources[e.id]||[]).map(async src=>[src,await load(src)])).then(pairs=>{if(disposed)return;e.draw=renderer(e.canvas,e.id,Object.fromEntries(pairs));e.draw(e.time);wake()});});
 const resize=new ResizeObserver(()=>{entries.forEach(e=>e.draw?.(e.time));wake()});entries.forEach(e=>resize.observe(e.el));
 const visibility=()=>{entries.forEach(e=>{e.lastPlay=null;if(document.hidden)e.video?.pause()});wake()},preference=()=>{paused=reduced.matches;entries.forEach(e=>{e.lastPlay=null;if(e.near)prepare(e);if(reduced.matches){e.video?.pause();e.el.dataset.videoReady='false'}else if(e.video?.readyState>=2)e.el.dataset.videoReady='true'});wake()};document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',preference);
 return {get paused(){return paused},setActive(value){active=value;entries.forEach(e=>{e.lastPlay=null;if(!active){e.video?.pause();notify(e,false)}else if(e.near)prepare(e)});wake()},block(value){blocked=value;entries.forEach(e=>e.lastPlay=null);wake()},dispose(){disposed=true;cancelAnimationFrame(raf);observer.disconnect();near.disconnect();resize.disconnect();document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',preference);entries.forEach(e=>{e.video?.pause();notify(e,false);e.cleanups.forEach(fn=>fn())})}};
}
