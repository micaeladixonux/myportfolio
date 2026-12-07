const frame=document.querySelector('#campaign-prototype');
const decisions=[
 {name:'business',origin:'Clarity before generation',title:'Make the destination explicit.',body:'The flow says Google Ads from the start. Goal, destination and country sit in Business, before creative preparation. People can make the targeting choice before investing in assets.'},
 {name:'assets',origin:'From a reference to a creative set',title:'Show what will become an ad.',body:'Videos, images, headlines and logo each have a place. A placement preview stays beside the controls, so people can see the effect of their choices while selecting or editing the assets.'},
 {name:'budget',origin:'Cost transparency',title:'A campaign budget is not a generation fee.',body:'The wording separates ongoing Google Ads spend from the credits used to make images and video. The existing budget options and custom value remain part of the same flow.'},
 {name:'review',origin:'Confidence before commitment',title:'A review should still be editable.',body:'The final review brings details, creatives and copy together. People can inspect the campaign and keep editing before building it, with their earlier choices still in place.'},
];
let selected=0,ready=false;
function sync(){if(ready)frame.contentWindow?.postMessage({type:'campaign-scenario',name:decisions[selected].name},location.origin)}
addEventListener('message',e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data?.type==='campaign-ready'){ready=true;sync()}});
const tabs=[...document.querySelectorAll('[data-scenario]')];
function select(index,focus=false){selected=index;tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1});document.querySelector('#decision-copy').setAttribute('aria-labelledby',tabs[index].id);for(const key of ['origin','title','body'])document.querySelector('#decision-'+key).textContent=decisions[index][key];sync();if(focus)tabs[index].focus()}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i));tab.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();select(e.key==='Home'?0:e.key==='End'?3:(i+(e.key==='ArrowRight'?1:3))%4,true)})});
document.querySelector('#restart-prototype').addEventListener('click',()=>select(0));
const preview=document.querySelector('[data-gallery]'),motion=document.querySelector('[data-motion]'),reduced=matchMedia('(prefers-reduced-motion:reduce)');let time=reduced.matches?7:0,last=performance.now(),visible=false,paused=false;
new IntersectionObserver(e=>visible=e[0].isIntersecting,{threshold:.05}).observe(preview);
motion.addEventListener('click',()=>{paused=!paused;motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?'Play preview motion':'Pause preview motion');motion.textContent=paused?'▶':'Ⅱ'});
setInterval(()=>{const now=performance.now(),playing=!paused&&visible&&!document.hidden&&!reduced.matches;if(playing)time+=(now-last)/1000;last=now;preview.contentWindow?.postMessage({type:'portfolio-motion',time,playing},location.origin)},100);
