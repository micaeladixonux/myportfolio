import {motionMarkup,createCardMotion} from './work-motion.js?v=20261207-r3';
export const workPieces=[
  {
    "id": "handoff",
    "project": "Picsart · AI Agents",
    "title": "A handover that keeps the thread.",
    "tone": "ink",
    "problem": "Changing specialists shouldn’t mean starting again.",
    "decision": "The introduction happens in the existing conversation. People can see what was shared, keep Aura in the chat, bring her back, or stop a handover. Recovery is part of the flow.",
    "kind": "Interactive prototype · sample conversation"
  },
  {
    "id": "voice",
    "project": "Picsart · AI Agents",
    "title": "Same conversation. Another way in.",
    "tone": "rose",
    "problem": "Voice needs to feel continuous with the conversation, not like a separate app.",
    "decision": "Listening, thinking, speaking and muted states share a quiet control surface. A live caption makes the response visible; the keyboard remains one tap away.",
    "kind": "Interactive component · sample audio states"
  },
  {
    "id": "carbon-search",
    "project": "Carbon Instincts",
    "title": "Make the wait understandable.",
    "tone": "mint",
    "problem": "Searching for the right dataset can feel like a black box.",
    "decision": "The search reveals its steps: reasoning, finding a matching database, then results. Manual search remains available alongside the assistant.",
    "kind": "Original search UI · motion study"
  },
  {
    "id": "schedule",
    "project": "Picsart · AI Agents",
    "title": "Give the next run clear boundaries.",
    "tone": "ink",
    "problem": "“Do this every week” carries decisions about timing, cost and control.",
    "decision": "A contextual suggestion opens a review before anything is scheduled. Instructions, recurrence, time zone and the credit cap remain visible. Confirmation leads to the task, where it can be managed.",
    "kind": "Interactive prototype · local sample tasks"
  },
  {
    "id": "reactions",
    "project": "Picsart · AI Agents",
    "title": "Small reactions. Clear feedback.",
    "tone": "lilac",
    "problem": "Feedback shouldn’t always need another message.",
    "decision": "A compact reaction bar opens above the response. The selected reaction stays attached to that message, keeping the feedback and its context together.",
    "kind": "Original reaction UI · animated layers"
  },
  {
    "id": "sage",
    "project": "Picsart · AI Agents",
    "title": "Take the suggestion into your room.",
    "tone": "sand",
    "problem": "A product image can’t tell you whether something will fit your space.",
    "decision": "The original Picsart conversation introduces a piece with a direct room-placement action. The same sofa model then appears at floor level, ready to reposition and inspect in context. This staged room sequence illustrates the AR experience; it is not a camera recording.",
    "kind": "Original UI and 3D model · illustrative AR placement"
  },
  {
  "id": "campaign",
  "project": "Picsart · AI Marketing Studio",
  "title": "From creative choice to campaign detail.",
  "tone": "ink",
  "problem": "Campaign creation brings creative and delivery decisions into the same task.",
  "decision": "Original video concepts stay visible as they are selected. Headline editing then gives people direct control over the copy, followed by a close look at the existing Search placement. The loop shows three design details, not a completed campaign launch.",
  "kind": "Original campaign design · editorial motion"
},
  {
    "id": "carbon-feedback",
    "project": "Carbon Instincts",
    "title": "Make an AI suggestion editable.",
    "tone": "mint",
    "problem": "An AI-generated value should be a starting point, not an unquestionable answer.",
    "decision": "Information, editing, regeneration and feedback are placed at the field where the decision happens. Manual entry remains available.",
    "kind": "Original interface screens"
  },
  {
    "id": "matching",
    "project": "Picsart · AI Agents",
    "title": "Start with the task. Find the specialist.",
    "tone": "ink",
    "problem": "People know what they want to make before they know which agent they need.",
    "decision": "Task-based starting points lead into a matched conversation. The specialist introduces their role while keeping the person’s request visible, so there is no need to repeat the brief.",
    "kind": "Original matching prototype screens"
  },
  {
    "id": "queue",
    "project": "Picsart · AI Agents",
    "title": "Keep creating while work is underway.",
    "tone": "lilac",
    "problem": "Waiting for a response shouldn’t make the composer unusable.",
    "decision": "The queue makes pending input visible while the current response continues. It gives the next thought a place without confusing it with the work already in progress.",
    "kind": "Motion captured from original components"
  },
  {
  "id": "albums",
  "project": "Picsart · Shared Albums",
  "title": "Make it together. Make it yours.",
  "tone": "rose",
  "problem": "A shared photo can be a starting point for another person’s creativity.",
  "decision": "AI filters, a visible generation state and an edited result keep the contribution understandable. Reactions sit with the shared photo, so feedback remains connected to the thing someone made.",
  "kind": "Original Figma design · animated UI details"
},
  {
    "id": "carbon-rules",
    "project": "Carbon Instincts",
    "title": "Suggest the rule. Leave the decision.",
    "tone": "mint",
    "problem": "Reusing an allocation can save time, but the previous decision may not fit the next one.",
    "decision": "The historic rule is a suggestion with a clear choice. The timeline and method expose the allocation so the person can inspect and adjust it.",
    "kind": "Original interface details"
  },
  {
    "id": "canvas",
    "project": "Picsart · AI Agents",
    "title": "Show where the agent is working.",
    "tone": "ink",
    "problem": "A busy indicator says something is happening, but not where.",
    "decision": "Object-level presence makes an agent’s action legible on a shared canvas. Selection, movement and status stay connected to the item being changed.",
    "kind": "Original canvas prototype captures"
  },
{
  "id": "carbon-material",
  "project": "Carbon Instincts",
  "title": "See what a material connects to.",
  "tone": "mint",
  "problem": "A material is part of a system, not an isolated record.",
  "decision": "Composition, supplier, products and processes are connected in one view. The detail stays traceable while the person moves between the material and the things that depend on it.",
  "kind": "Original material interface \u00b7 sample records"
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
  "id": "swipe",
  "project": "Picsart · Personalisation",
  "title": "Find a design vibe with a gesture.",
  "tone": "lilac",
  "problem": "Describing a visual preference in words can be harder than recognising it.",
  "decision": "The original card stack turns preference into a quick swipe. The next design is already in view, while the original “My vibe” feedback acknowledges the choice before the next card takes its place.",
  "kind": "Original Figma layers · swipe motion study"
},
  {
  "id": "carbon-method",
  "project": "Carbon Instincts",
  "title": "Make the allocation a visible choice.",
  "tone": "mint",
  "problem": "An allocation method needs to be inspectable before it is saved.",
  "decision": "The chosen method, included outputs and allocation controls sit together. The motion follows those controls in the original design; sample values are not calculated impact results.",
  "kind": "Original allocation interface \u00b7 motion study"
}
];
const casePaths={handoff:'agent-handoff/',voice:'agent-voice/','carbon-search':'carbon-instincts/#search','carbon-feedback':'carbon-instincts/#correction','carbon-rules':'carbon-instincts/#allocation','carbon-material':'carbon-instincts/#connections','carbon-method':'carbon-instincts/#allocation'};
export function workContent(){return `<div class="dialog-body work-body"><header class="work-heading"><div><h2 class="dialog-title" id="dialog-title" tabindex="-1">The work, up close.</h2><p class="dialog-lead">The small decisions that make complex systems feel human.</p></div><div class="work-heading-note"><button class="motion-toggle" data-motion-toggle aria-pressed="false">Pause motion</button></div></header><div class="work-grid">${workPieces.map(p=>`<article class="work-card tone-${p.tone}" data-work-id="${p.id}"><div class="work-turn"><div class="work-face"><button class="work-preview" data-front-story="${p.id}" aria-label="Flip ${p.title}">${motionMarkup(p)}</button><div class="work-card-meta"><div><span>${p.project}</span><h3>${p.title}</h3></div><button class="work-story" data-story="${p.id}" aria-label="Flip ${p.title}">+</button></div></div><div class="work-reverse" role="group" tabindex="-1" data-return="${p.id}" aria-label="Back to ${p.title}" aria-describedby="${p.id}-question ${p.id}-decision" inert aria-hidden="true"><span>${p.project}</span><h3>${p.title}</h3><p class="work-question" id="${p.id}-question">${p.problem}</p><p id="${p.id}-decision">${p.decision}</p>${casePaths[p.id]?`<a class="work-case-link" data-case-link href="./work/${casePaths[p.id]}">Read the case study <span aria-hidden="true">↗</span></a>`:''}</div></div></article>`).join('')}</div></div>`;}
export function initializeWorkGallery(root){
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const motion=createCardMotion(root);let flipped=null;
 function turn(card,on){
  card.classList.toggle('work-flipped',on);
  const front=card.querySelector('.work-face'),back=card.querySelector('.work-reverse');
  front.inert=on;front.setAttribute('aria-hidden',String(on));
  front.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded',String(on)));
  back.inert=!on;back.tabIndex=on?0:-1;back.setAttribute('aria-hidden',String(!on));
 }
 function showFront(card){
  if(flipped!==card)return;
  turn(card,false);flipped=null;motion.block(false);
  card.querySelector('[data-front-story]').focus({preventScroll:true});
 }
 root.querySelectorAll('.work-card').forEach(card=>{
  card.querySelector('.work-face').onclick=()=>{
   if(flipped===card)return;
   motion.block(true);if(flipped)turn(flipped,false);
   flipped=card;turn(card,true);
   card.scrollIntoView({block:'nearest',behavior:media.matches?'instant':'smooth'});
   card.querySelector('[data-return]').focus({preventScroll:true});
  };
  const back=card.querySelector('[data-return]');
  back.onclick=e=>{if(e.target.closest('a'))return;if(window.getSelection()?.isCollapsed!==false)showFront(card);};
  back.onkeydown=e=>{if(e.target===back&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showFront(card);}};
 });
 root.querySelectorAll('[data-case-link]').forEach(link=>link.addEventListener('click',()=>{
  try{sessionStorage.setItem('portfolio-case-return',JSON.stringify({card:link.closest('[data-work-id]').dataset.workId,scroll:root.closest('dialog')?.scrollTop||0,paused:root.querySelector('[data-motion-toggle]')?.getAttribute('aria-pressed')==='true'}));}catch{}
 }));
 try{
  const saved=JSON.parse(sessionStorage.getItem('portfolio-case-return')||'null');
  if(saved){
   sessionStorage.removeItem('portfolio-case-return');
   const card=[...root.querySelectorAll('[data-work-id]')].find(c=>c.dataset.workId===saved.card);
   if(card){
    if(saved.paused&&root.querySelector('[data-motion-toggle]')?.getAttribute('aria-pressed')!=='true')root.querySelector('[data-motion-toggle]').click();
    flipped=card;turn(card,true);motion.block(true);
    requestAnimationFrame(()=>{root.closest('dialog').scrollTop=Number(saved.scroll)||0;card.querySelector('[data-case-link]').focus({preventScroll:true});});
   }
  }
 }catch{}
 return ()=>motion.dispose();
}
