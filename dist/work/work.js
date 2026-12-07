import {projectBrandMarkup} from '../project-branding.js';
import {projects,topics,interactionTags,caseHrefForInteraction} from '../work-projects.js?v=20261207-review2';
import {workPieces,interactionCard,initializeWorkGallery} from '../work-gallery.js?v=20261207-review2';
import {motionMarkup,createCardMotion} from '../work-motion.js?v=20261207-review2';

const panel=document.querySelector('#work-content'),viewButtons=[...document.querySelectorAll('[data-view]')],filters=document.querySelector('#topic-filters');
const labels=Object.fromEntries(topics.map(topic=>[topic.id,topic.label])),views=['case-studies','interactions'],topicIds=['all',...topics.map(topic=>topic.id)],storageKey='portfolio-work-return';
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readSaved=()=>{try{return JSON.parse(sessionStorage.getItem(storageKey)||'null')}catch{return null}};
function valid(value){return value&&views.includes(value.view)&&topicIds.includes(value.topic)}
function fromUrl(){const p=new URLSearchParams(location.search);return {view:views.includes(p.get('view'))?p.get('view'):'case-studies',topic:topicIds.includes(p.get('topic'))?p.get('topic'):'all'}}
const params=new URLSearchParams(location.search),explicit=params.has('view')||params.has('topic'),saved=history.state?.portfolioWork||readSaved();
let state=explicit?fromUrl():valid(saved)?{view:saved.view,topic:saved.topic}:fromUrl();
let initial=valid(saved)&&saved.view===state.view&&saved.topic===state.topic?saved:null;
let dispose=()=>{},restoring=false,scrollTimer=0;
history.scrollRestoration='manual';
function urlFor(){const url=new URL(location.href);url.searchParams.set('view',state.view);if(state.topic==='all')url.searchParams.delete('topic');else url.searchParams.set('topic',state.topic);url.hash='';return url}
function snapshot(focus){return {view:state.view,topic:state.topic,scroll:scrollY,focus:focus||document.activeElement?.closest('[data-return-id]')?.dataset.returnId||''}}
function persist(focus){if(restoring)return;const entry=snapshot(focus);history.replaceState({...history.state,portfolioWork:entry},'',urlFor());try{sessionStorage.setItem(storageKey,JSON.stringify(entry))}catch{}}
function navigate(link){persist(link.closest('[data-return-id]')?.dataset.returnId)}
const motionOptions=()=>({paused:matchMedia('(prefers-reduced-motion:reduce)').matches});
function tags(ids){return `<ul class="card-tags" aria-label="Topics">${ids.slice(0,3).map(id=>`<li>${escape(labels[id]||id)}</li>`).join('')}</ul>`}
function projectCard(project){const piece=workPieces.find(p=>p.id===project.previewId);if(!piece)return '';const preview=motionMarkup({...piece,coverId:'case-'+project.id});return `<article class="project-card tone-${piece.tone}" data-work-id="${piece.id}" data-return-id="project-${project.id}" id="project-${project.id}"><a class="project-link" href="${escape(project.href)}" aria-labelledby="title-${project.id}" data-project-link><div class="work-preview">${preview}</div><div class="project-copy">${projectBrandMarkup(project.id)}<p class="project-client">${escape(project.client)}</p><div class="project-title-row"><h2 id="title-${project.id}">${escape(project.title)}</h2><span class="project-arrow" aria-hidden="true">↗</span></div><p class="project-summary">${escape(project.summary)}</p>${tags(project.tags)}</div></a></article>`}
filters.innerHTML=[{id:'all',label:'All work'},...topics].map(topic=>`<button type="button" data-topic="${topic.id}" aria-pressed="false">${escape(topic.label)}</button>`).join('');
function render(){
 dispose();viewButtons.forEach(button=>{const on=button.dataset.view===state.view;button.setAttribute('aria-selected',String(on));button.tabIndex=on?0:-1});filters.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.topic===state.topic)));
 const currentItems=state.view==='case-studies'?projects:workPieces;filters.querySelectorAll('[data-topic]').forEach(button=>{const id=button.dataset.topic;const count=currentItems.filter(item=>id==='all'||(state.view==='case-studies'?item.tags:interactionTags[item.id]||[]).includes(id)).length;button.innerHTML=escape(id==='all'?'All work':labels[id])+' <span class="topic-count">'+count+'</span>';button.setAttribute('aria-label',(id==='all'?'All work':labels[id])+', '+count+' '+(state.view==='case-studies'?(count===1?'case study':'case studies'):(count===1?'interaction':'interactions')))});
 panel.setAttribute('aria-labelledby',state.view==='case-studies'?'view-cases':'view-interactions');panel.dataset.view=state.view;
 const cases=state.view==='case-studies',items=(cases?projects:workPieces).filter(item=>state.topic==='all'||(cases?item.tags:interactionTags[item.id]||[]).includes(state.topic));
 document.querySelector('#results-count').textContent=`${items.length} ${cases?(items.length===1?'case study':'case studies'):(items.length===1?'interaction':'interactions')}${state.topic==='all'?'':' · '+labels[state.topic]}`;
 const description=document.querySelector('#view-description');description.textContent=cases?'The story behind the work.':'Tap a card for the details.';document.querySelector('[data-filter-reset]')?.remove();if(state.topic!=='all'){const reset=document.createElement('button');reset.type='button';reset.dataset.filterReset='';reset.textContent='Clear filter';reset.addEventListener('click',()=>change({topic:'all'}));description.before(reset)}
 panel.innerHTML=items.length?`<div class="${cases?'project-grid':'work-grid'}">${items.map(item=>cases?projectCard(item):interactionCard(item,{tags:(interactionTags[item.id]||[]).map(id=>labels[id]),href:caseHrefForInteraction(item.id)})).join('')}</div>`:`<div class="empty-state"><h2>More to come.</h2><p>No ${cases?'case studies':'interactions'} in this topic yet.</p><button data-reset-topic>Show all work</button></div>`;
 if(cases){const motion=createCardMotion(panel,motionOptions());dispose=()=>motion.dispose();panel.querySelectorAll('[data-project-link]').forEach(link=>link.addEventListener('click',()=>navigate(link)))}else dispose=initializeWorkGallery(panel,{motion:motionOptions(),onNavigate:navigate});
 panel.querySelector('[data-reset-topic]')?.addEventListener('click',()=>change({topic:'all'}));
}
function restore(entry){restoring=true;requestAnimationFrame(()=>requestAnimationFrame(()=>{scrollTo({top:Number(entry?.scroll)||0,behavior:'instant'});if(entry?.focus){const card=document.getElementById(entry.focus);card?.querySelector('[data-project-link],[data-front-story]')?.focus({preventScroll:true})}restoring=false;persist(entry?.focus)}))}
function change(next){persist();state={...state,...next};const top=Math.max(0,document.querySelector('.work-intro').getBoundingClientRect().bottom+scrollY);history.pushState({portfolioWork:{...snapshot(),...next,scroll:top,focus:''}},'',urlFor());restoring=true;render();restore({scroll:top})}
viewButtons.forEach((button,index)=>{button.addEventListener('click',()=>{if(state.view!==button.dataset.view)change({view:button.dataset.view})});button.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?1:1-index;viewButtons[next].focus();if(state.view!==viewButtons[next].dataset.view)change({view:viewButtons[next].dataset.view})})});
filters.addEventListener('click',event=>{const topic=event.target.closest('[data-topic]')?.dataset.topic;if(topic&&topic!==state.topic)change({topic})});
addEventListener('popstate',()=>{const entry=history.state?.portfolioWork;state={...state,...fromUrl(),...(valid(entry)?entry:{})};restoring=true;render();restore(entry)});
addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>persist(),150)},{passive:true});
addEventListener('pagehide',()=>persist());addEventListener('pageshow',event=>{if(event.persisted){const entry=history.state?.portfolioWork;restoring=true;render();restore(entry)}});
restoring=true;render();restore(initial||{scroll:0});
