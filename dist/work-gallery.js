import {caseHrefForInteraction} from './work-projects.js';
import {motionMarkup,createCardMotion} from './work-motion.js?v=20261214-gallery-fix';
export const workPieces=[
  {
    "id": "handoff",
    "project": "AI Agents",
    "title": "A handover that keeps the thread.",
    "tone": "ink",
    "problem": "Changing specialists shouldn’t mean starting again.",
    "decision": "The introduction happens in the existing conversation. People can see what was shared, keep Aura in the chat, bring her back, or stop a handover. Recovery is part of the flow."
  },
  {
    "id": "voice",
    "project": "AI Agents",
    "title": "Same conversation. Another way in.",
    "tone": "rose",
    "problem": "Voice needs to feel continuous with the conversation, not like a separate app.",
    "decision": "Listening, thinking, speaking and muted states share a quiet control surface. A live caption makes the response visible; the keyboard remains one tap away."
  },
  {
    "id": "carbon-search",
    "project": "Carbon Instincts",
    "title": "Make the wait understandable.",
    "tone": "mint",
    "problem": "Searching for the right dataset can feel like a black box.",
    "decision": "A two-step search leads to recommended datasets. Each result keeps its match rationale visible, with an advanced search when the recommendations need refining."
  },
  {
    "id": "schedule",
    "project": "AI Agents",
    "title": "Give the next run clear boundaries.",
    "tone": "ink",
    "problem": "“Do this every week” carries decisions about timing, cost and control.",
    "decision": "A contextual suggestion opens a review of instructions, recurrence, time zone and credit limit. Confirmation leads to a task people can pause or change, with a receipt that keeps each result and its cost connected."
  },
  {
    "id": "reactions",
    "project": "AI Agents",
    "title": "Small reactions. Clear feedback.",
    "tone": "lilac",
    "problem": "Feedback shouldn’t always need another message.",
    "decision": "A compact reaction bar opens above the response. The selected reaction stays attached to that message, keeping the feedback and its context together."
  },
  {
    "id": "sage",
    "project": "AI Agents",
    "title": "Take the suggestion into your room.",
    "tone": "sand",
    "problem": "A product image can’t tell you whether something will fit your space.",
    "decision": "A product recommendation leads directly into room placement. The piece stays connected to the conversation while the person checks its scale and position in their space."
  },
  {
  "id": "campaign",
  "project": "Picsart · Marketing Studio",
  "title": "Build a campaign with confidence.",
  "tone": "lilac",
  "problem": "People need to understand the creative, targeting and budget choices before committing ad spend.",
  "decision": "A guided Google Ads setup brings country into Business, keeps creative choices editable, separates ad spend from generation credits, and ends with a review people can still change."
},
  {
    "id": "carbon-feedback",
    "project": "Carbon Instincts",
    "title": "Make an AI suggestion editable.",
    "tone": "mint",
    "problem": "An AI-generated value should be a starting point, not an unquestionable answer.",
    "decision": "Information, editing, regeneration and feedback are placed at the field where the decision happens. Manual entry remains available."
  },
  {
    "id": "matching",
    "project": "AI Agents",
    "title": "Start with the task. Find the specialist.",
    "tone": "ink",
    "problem": "People know what they want to make before they know which agent they need.",
    "decision": "Task-based starting points lead into a matched conversation. The specialist introduces their role while keeping the person’s request visible, so there is no need to repeat the brief."
  },
  {
    "id": "queue",
    "project": "AI Agents",
    "title": "Keep creating while work is underway.",
    "tone": "lilac",
    "problem": "Waiting for a response shouldn’t make the composer unusable.",
    "decision": "The queue makes pending input visible while the current response continues. It gives the next thought a place without confusing it with the work already in progress."
  },
  {
  "id": "albums",
  "project": "Picsart · Shared Albums",
  "title": "Shared memories, made together.",
  "tone": "rose",
  "problem": "An album needs to feel worth joining and easy to contribute to.",
  "decision": "A welcome from Cupid, invitations to create together, AI edits that preserve the original, and conversations close to the photo. A product journey shaped through research, design and contributions to the codebase."
},
  {
    "id": "carbon-rules",
    "project": "Carbon Instincts",
    "title": "Suggest the rule. Leave the decision.",
    "tone": "mint",
    "problem": "Reusing an allocation can save time, but the previous decision may not fit the next one.",
    "decision": "The historic rule is a suggestion with a clear choice. The timeline and method expose the allocation so the person can inspect and adjust it."
  },
  {
    "id": "canvas",
    "project": "AI Agents",
    "title": "Show where the agent is working.",
    "tone": "ink",
    "problem": "A busy indicator says something is happening, but not where.",
    "decision": "Object-level presence makes an agent’s action legible on a shared canvas. Selection, movement and status stay connected to the item being changed."
  },
{
  "id": "carbon-material",
  "project": "Carbon Instincts",
  "title": "See what a material connects to.",
  "tone": "mint",
  "problem": "A material is part of a system, not an isolated record.",
  "decision": "Composition, supplier, products and processes are connected in one view. The detail stays traceable while the person moves between the material and the things that depend on it."
},
{
  "id": "onboarding",
  "project": "Picsart · AI Onboarding",
  "title": "Make the first try feel easy.",
  "tone": "lilac",
  "problem": "A powerful AI toolkit can still leave someone wondering where to begin.",
  "decision": "A free first generation creates an invitation to try. The next step asks for a photo, with a clear way into the editor and a path to keep creating. The focus stays on one decision at a time."
},
  {
  "id": "carbon-method",
  "project": "Carbon Instincts",
  "title": "Make the allocation a visible choice.",
  "tone": "mint",
  "problem": "An allocation method needs to be inspectable before it is saved.",
  "decision": "The method, included outputs and allocation controls sit together, so the person can review the basis of an allocation before saving it."
}
];
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function interactionCard(p,{tags=[],href=caseHrefForInteraction(p.id)}={}){
 const title=escape(p.title),id=escape(p.id),tagMarkup=tags.length?`<ul class="card-tags" aria-label="Topics">${tags.slice(0,3).map(tag=>`<li>${escape(tag)}</li>`).join('')}</ul>`:'';
 return `<article class="work-card tone-${p.tone}" data-work-id="${id}" data-return-id="interaction-${id}" id="interaction-${id}"><div class="work-turn"><div class="work-face"><button class="work-preview" data-front-story="${id}" aria-label="Flip ${title}" aria-expanded="false" aria-controls="detail-${id}">${motionMarkup(p)}</button><div class="work-card-meta"><div><span>${escape(p.project)}</span><h3>${title}</h3></div><button class="work-story" data-story="${id}" aria-label="Flip ${title}" aria-expanded="false" aria-controls="detail-${id}">+</button></div>${tagMarkup}</div><div class="work-reverse" id="detail-${id}" role="group" tabindex="-1" data-return="${id}" aria-label="Back to ${title}" aria-describedby="${id}-question ${id}-decision" inert aria-hidden="true"><span>${escape(p.project)}</span><h3>${title}</h3><p class="work-question" id="${id}-question">${escape(p.problem)}</p><p class="work-decision" id="${id}-decision">${escape(p.decision)}</p>${p.id==='sage'?`<video class="work-detail-video" data-card-interactive controls muted loop playsinline preload="metadata" poster="${new URL('./assets/work-originals/ar-demo-sage-room-poster.jpg',import.meta.url).href}" aria-label="Sage placing and adjusting an object in a real room"><source src="${new URL('./assets/work-originals/ar-demo-sage-room.mp4',import.meta.url).href}" type="video/mp4"></video>`:''}${href?`<a class="work-case-link" data-case-link href="${escape(href)}">Read the case study</a>`:''}</div></div></article>`;
}
export function workContent(){return `<div class="dialog-body work-body"><header class="work-heading"><div><h2 class="dialog-title" id="dialog-title" tabindex="-1">The work, up close.</h2><p class="dialog-lead">The small decisions that make complex systems feel human.</p></div><div class="work-heading-note"><button class="motion-toggle" data-motion-toggle aria-pressed="false">Pause motion</button></div></header><div class="work-grid">${workPieces.map(p=>interactionCard(p)).join('')}</div></div>`;}
export function initializeWorkGallery(root,options={}){
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const motion=createCardMotion(root,options.motion);let flipped=null;
 const readingObserver=new IntersectionObserver(entries=>{
  const entry=entries.find(item=>item.target===flipped);if(!entry)return;
  const reading=entry.isIntersecting&&entry.intersectionRatio>=.12;
  motion.block(reading);
  if(!reading)flipped?.querySelectorAll('video').forEach(video=>video.pause());
 },{root:root.closest('dialog'),rootMargin:'-78px 0px 0px',threshold:.12});
 function turn(card,on){
  card.classList.toggle('work-flipped',on);
  const front=card.querySelector('.work-face'),back=card.querySelector('.work-reverse');
  if(on)back.scrollTop=0;
  front.inert=on;front.setAttribute('aria-hidden',String(on));
  front.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded',String(on)));
  back.inert=!on;back.tabIndex=on?0:-1;back.setAttribute('aria-hidden',String(!on));
  if(!on)back.querySelectorAll('video').forEach(video=>video.pause());
 }
 function showFront(card){
  if(flipped!==card)return;
  readingObserver.disconnect();turn(card,false);flipped=null;motion.block(false);
  card.querySelector('[data-front-story]').focus({preventScroll:true});
 }
 root.querySelectorAll('.work-card').forEach(card=>{
  card.querySelector('.work-face').onclick=()=>{
   if(flipped===card)return;
   readingObserver.disconnect();motion.block(true);if(flipped)turn(flipped,false);
   flipped=card;turn(card,true);readingObserver.observe(card);
   card.scrollIntoView({block:'nearest',behavior:media.matches?'instant':'smooth'});
   card.querySelector('[data-return]').focus({preventScroll:true});
  };
  const back=card.querySelector('[data-return]');
  back.onclick=e=>{if(e.target.closest('a,button,video,input,select,textarea,[data-card-interactive]'))return;if(window.getSelection()?.isCollapsed!==false)showFront(card);};
  back.onkeydown=e=>{if(e.key==='Escape'||(e.target===back&&(e.key==='Enter'||e.key===' '))){e.preventDefault();showFront(card);}};
 });
 root.querySelectorAll('[data-case-link]').forEach(link=>link.addEventListener('click',()=>{
  if(options.onNavigate){options.onNavigate(link);return;}
  try{sessionStorage.setItem('portfolio-case-return',JSON.stringify({card:link.closest('[data-work-id]').dataset.workId,scroll:root.closest('dialog')?.scrollTop||0,paused:root.querySelector('[data-motion-toggle]')?.getAttribute('aria-pressed')==='true'}));}catch{}
 }));
 try{
  const saved=root.closest('dialog')?JSON.parse(sessionStorage.getItem('portfolio-case-return')||'null'):null;
  if(saved){
   sessionStorage.removeItem('portfolio-case-return');
   const card=[...root.querySelectorAll('[data-work-id]')].find(c=>c.dataset.workId===saved.card);
   if(card){
    if(saved.paused&&root.querySelector('[data-motion-toggle]')?.getAttribute('aria-pressed')!=='true')root.querySelector('[data-motion-toggle]').click();
    requestAnimationFrame(()=>{root.closest('dialog').scrollTop=Number(saved.scroll)||0;card.querySelector('[data-front-story]').focus({preventScroll:true});});
   }
  }
 }catch{}
 const dispose=()=>{readingObserver.disconnect();root.querySelectorAll('video').forEach(video=>video.pause());motion.dispose();};
 dispose.setActive=value=>{if(!value){readingObserver.disconnect();root.querySelectorAll('video').forEach(video=>video.pause())}else if(flipped)readingObserver.observe(flipped);motion.setActive(value)};
 return dispose;
}
