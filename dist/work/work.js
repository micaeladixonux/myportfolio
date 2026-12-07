import {projectBrandMarkup} from '../project-branding.js';
import {projects,topics,interactionTags,caseHrefForInteraction} from '../work-projects.js?v=20261207-camera-trailer';
import {workPieces,interactionCard,initializeWorkGallery} from '../work-gallery.js?v=20261207-review2';
import {motionMarkup,createCardMotion} from '../work-motion.js?v=20261207-camera-trailer';

const panel=document.querySelector('#work-content'),viewButtons=[...document.querySelectorAll('[data-view]')];
const labels=Object.fromEntries(topics.map(topic=>[topic.id,topic.label])),views=['case-studies','interactions'],storageKey='portfolio-work-return';
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readSaved=()=>{try{return JSON.parse(sessionStorage.getItem(storageKey)||'null')}catch{return null}};
function valid(value){return value&&views.includes(value.view)}
function fromUrl(){const p=new URLSearchParams(location.search);return {view:views.includes(p.get('view'))?p.get('view'):'case-studies'}}
const params=new URLSearchParams(location.search),explicit=params.has('view'),saved=history.state?.portfolioWork||readSaved();
let state=explicit?fromUrl():valid(saved)?{view:saved.view}:fromUrl();
let initial=valid(saved)&&saved.view===state.view&&!params.has('topic')&&(!saved.topic||saved.topic==='all')?saved:null;
let dispose=()=>{},restoring=false,scrollTimer=0;
history.scrollRestoration='manual';
function urlFor(){const url=new URL(location.href);url.searchParams.set('view',state.view);url.searchParams.delete('topic');url.hash='';return url}
function snapshot(focus){return {view:state.view,scroll:scrollY,focus:focus||document.activeElement?.closest('[data-return-id]')?.dataset.returnId||''}}
function persist(focus){if(restoring)return;const entry=snapshot(focus);history.replaceState({...history.state,portfolioWork:entry},'',urlFor());try{sessionStorage.setItem(storageKey,JSON.stringify(entry))}catch{}}
function navigate(link){persist(link.closest('[data-return-id]')?.dataset.returnId)}
const motionOptions=()=>({paused:matchMedia('(prefers-reduced-motion:reduce)').matches});
function tags(ids){return `<ul class="card-tags" aria-label="Topics">${ids.slice(0,3).map(id=>`<li>${escape(labels[id]||id)}</li>`).join('')}</ul>`}
function projectCard(project){const piece=workPieces.find(p=>p.id===project.previewId);if(!piece)return '';const preview=motionMarkup({...piece,coverId:'case-'+project.id});return `<article class="project-card tone-${piece.tone}" data-work-id="${piece.id}" data-return-id="project-${project.id}" id="project-${project.id}"><a class="project-link" href="${escape(project.href)}" aria-labelledby="title-${project.id}" data-project-link><div class="work-preview">${preview}</div><div class="project-copy">${projectBrandMarkup(project.id)}<p class="project-client">${escape(project.client)}</p><div class="project-title-row"><h2 id="title-${project.id}">${escape(project.title)}</h2><span class="project-arrow" aria-hidden="true">↗</span></div><p class="project-summary">${escape(project.summary)}</p>${tags(project.tags)}</div></a></article>`}
function render(){
 dispose();viewButtons.forEach(button=>{const on=button.dataset.view===state.view;button.setAttribute('aria-selected',String(on));button.tabIndex=on?0:-1});
 panel.setAttribute('aria-labelledby',state.view==='case-studies'?'view-cases':'view-interactions');panel.dataset.view=state.view;
 const cases=state.view==='case-studies',items=cases?projects:workPieces;
 document.querySelector('#results-count').textContent=`${items.length} ${cases?(items.length===1?'case study':'case studies'):(items.length===1?'interaction':'interactions')}`;
 document.querySelector('#view-description').textContent=cases?'The story behind the work.':'Tap a card for the details.';
 panel.innerHTML=`<div class="${cases?'project-grid':'work-grid'}">${items.map(item=>cases?projectCard(item):interactionCard(item,{tags:(interactionTags[item.id]||[]).map(id=>labels[id]),href:caseHrefForInteraction(item.id)})).join('')}</div>`;
 if(cases){const motion=createCardMotion(panel,motionOptions());dispose=()=>motion.dispose();panel.querySelectorAll('[data-project-link]').forEach(link=>link.addEventListener('click',()=>navigate(link)))}else dispose=initializeWorkGallery(panel,{motion:motionOptions(),onNavigate:navigate});
}
function restore(entry){restoring=true;requestAnimationFrame(()=>requestAnimationFrame(()=>{scrollTo({top:Number(entry?.scroll)||0,behavior:'instant'});if(entry?.focus){const card=document.getElementById(entry.focus);card?.querySelector('[data-project-link],[data-front-story]')?.focus({preventScroll:true})}restoring=false;persist(entry?.focus)}))}
function change(next){persist();state={...state,...next};const top=Math.max(0,document.querySelector('.work-intro').getBoundingClientRect().bottom+scrollY);history.pushState({portfolioWork:{...snapshot(),...next,scroll:top,focus:''}},'',urlFor());restoring=true;render();restore({scroll:top})}
viewButtons.forEach((button,index)=>{button.addEventListener('click',()=>{if(state.view!==button.dataset.view)change({view:button.dataset.view})});button.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?1:1-index;viewButtons[next].focus();if(state.view!==viewButtons[next].dataset.view)change({view:viewButtons[next].dataset.view})})});
addEventListener('popstate',()=>{const entry=history.state?.portfolioWork;state=valid(entry)?{view:entry.view}:fromUrl();restoring=true;render();restore(entry)});
addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>persist(),150)},{passive:true});
addEventListener('pagehide',()=>persist());addEventListener('pageshow',event=>{if(event.persisted){const entry=history.state?.portfolioWork;restoring=true;render();restore(entry)}});
restoring=true;render();restore(initial||{scroll:0});
