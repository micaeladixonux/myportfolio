import {renderScene,renderMaterial} from './ui.js?v=20261207-r6';
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const labs = {
  search: [
    {title:'Keep the search inside the task.',body:'After a material is created, the same drawer moves to “Associate a dataset”. The completed first step stays visible while the system searches.'},
    {title:'Offer a recommendation to inspect.',body:'The original flow presents recommended datasets as individual records, including a label for a dataset used before. Applying one remains an explicit decision.'},
    {title:'Let the person refine the match.',body:'“Try Advanced Dataset Search” opens a conversation about additional requirements for Steel, recycled content 50%. The material stays in the question, so refinement has a clear starting point.'}
  ],
  correction: [
    {title:'Offer assistance without requiring it.',body:'“Click to fill with AI” sits beside manual entry. People with the right information already have a direct path into the task.'},
    {title:'Put control beside the value.',body:'Editing, regeneration, information and removal belong to the field they affect. A person can work on one value without starting the whole form again.'},
    {title:'Attach feedback to its context.',body:'Thumbs-up and thumbs-down feedback sit with the generated field. Feedback stays connected to the field and suggestion it refers to.'}
  ],
  allocation: [
    {title:'Reuse is a suggestion.',body:'A familiar supplier prompts a historical allocation rule. Apply and Ignore sit together, making reuse a deliberate choice.'},
    {title:'Make the basis of allocation inspectable.',body:'The method, selected outputs and allocation controls sit in one view. People can inspect what is included before saving the decision.'},
    {title:'Show the time a rule applies to.',body:'A timeline makes the allocation period visible. The original design places period and mode controls beside the bar that represents the allocation.'}
  ]
};

const stageStates=new Map();
function watchStage(view,paused=false){const state={paused,visible:false};stageStates.set(view,state);const sync=()=>view.classList.toggle('motion-paused',state.paused||!state.visible||document.hidden||reducedMotion.matches);new IntersectionObserver(entries=>{state.visible=entries[0].isIntersecting;sync();},{threshold:.08}).observe(view);document.addEventListener('visibilitychange',sync);reducedMotion.addEventListener('change',sync);return {state,sync};}
document.querySelectorAll('[data-lab]').forEach(lab=>{
 const id=lab.dataset.lab,tabs=[...lab.querySelectorAll('[role=tab]')],panel=lab.querySelector('[role=tabpanel]'),view=lab.querySelector('.ui-stage');
 const motion=watchStage(view),motionButton=lab.querySelector('[data-motion]');
 function select(index,focus=false){const item=labs[id][index];tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});panel.setAttribute('aria-labelledby',tabs[index].id);panel.querySelector('h3').textContent=item.title;panel.querySelector(':scope > p').textContent=item.body;renderScene(view,id,index);motion.sync();if(focus)tabs[index].focus();}
 tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>select(index));tab.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();select(e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+tabs.length)%tabs.length,true);});});
 motionButton.addEventListener('click',()=>{motion.state.paused=!motion.state.paused;motion.sync();motionButton.setAttribute('aria-pressed',String(motion.state.paused));motionButton.setAttribute('aria-label',`${motion.state.paused?'Play':'Pause'} ${id} animation`);motionButton.textContent=motion.state.paused?'▶':'Ⅱ';});select(0);
});
const heroView=document.querySelector('#hero-lens'),heroButton=document.querySelector('#hero-motion'),heroFrames=[['search',0,'Keep the search inside the task.'],['correction',2,'Keep correction close to the value.'],['allocation',0,'Suggest the rule. Leave the choice.']];let heroIndex=0,heroTimer;
const heroMotion=watchStage(heroView,reducedMotion.matches);
function renderHero(){const [kind,step,label]=heroFrames[heroIndex];renderScene(heroView,kind,step);document.querySelector('#hero-caption').textContent=label;document.querySelector('#hero-index').textContent=`0${heroIndex+1} / 03`;heroMotion.sync();}
function cycleHero(){clearTimeout(heroTimer);if(heroMotion.state.paused||document.hidden||reducedMotion.matches)return;heroTimer=setTimeout(()=>{if(heroMotion.state.visible){heroIndex=(heroIndex+1)%heroFrames.length;renderHero();}cycleHero();},8000);}
heroButton.addEventListener('click',()=>{heroMotion.state.paused=!heroMotion.state.paused;heroMotion.sync();heroButton.setAttribute('aria-pressed',String(heroMotion.state.paused));heroButton.setAttribute('aria-label',heroMotion.state.paused?'Play preview motion':'Pause preview motion');heroButton.innerHTML=heroMotion.state.paused?'▶':'Ⅱ';cycleHero();});document.addEventListener('visibilitychange',cycleHero);reducedMotion.addEventListener('change',cycleHero);renderHero();cycleHero();
const material=document.querySelector('#material-board');renderMaterial(material);
const materialDetails=[['What is it made of?','Composition lives inside the material record, with an edit action beside its heading. The underlying inputs stay within reach.'],['Where does it end up?','Connected products appear alongside the composition. The record shows which products depend on this material.'],['Where does it come from?','Supplier context stays with the material, keeping its source visible rather than asking the person to remember it from another page.'],['What does it take part in?','Related processes sit alongside products and supplier information, showing another part of the material’s place in the system.']];
function selectMaterial(index){material.querySelectorAll('[data-material]').forEach(b=>{const selected=Number(b.dataset.material)===index;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});material.querySelectorAll('[data-material-panel]').forEach(p=>p.classList.toggle('active',Number(p.dataset.materialPanel)===index));document.querySelector('#material-index').textContent=`0${index+1}`;document.querySelector('#material-title').textContent=materialDetails[index][0];document.querySelector('#material-copy').textContent=materialDetails[index][1];}
material.querySelectorAll('[data-material]').forEach(b=>b.addEventListener('click',()=>selectMaterial(Number(b.dataset.material))));selectMaterial(0);
const prototypeUrl='https://embed.figma.com/proto/3pEWT3Glckh4ooa7ANmZOB?page-id=1029%3A6269&node-id=1959%3A33357&starting-point-node-id=1959%3A33357&embed-host=micaeladixon&scaling=contain&content-scaling=fixed&show-proto-sidebar=false&footer=false&viewport-controls=false&device-frame=false&hotspot-hints=true';
const mount=document.querySelector('#prototype-mount'),cover=document.querySelector('#prototype-cover'),status=document.querySelector('#prototype-status');let loadTimer;
// Preserve the complete 1512×982 source screen, independent of browser size.
// Scaling the whole player keeps Figma's fixed presentation margins measurable.
const laptopScreen=document.querySelector('.laptop-screen');
function fitPrototype(){laptopScreen.style.setProperty('--prototype-scale',String(laptopScreen.getBoundingClientRect().width/1512));}
new ResizeObserver(fitPrototype).observe(laptopScreen);fitPrototype();

function loadPrototype(){clearTimeout(loadTimer);mount.replaceChildren();const iframe=document.createElement('iframe');iframe.src=prototypeUrl;iframe.title='Carbon Instincts interactive prototype';iframe.allowFullscreen=true;iframe.allow='fullscreen';mount.append(iframe);cover.hidden=true;document.querySelector('#reset-prototype').hidden=false;document.querySelector('#expand-prototype').hidden=false;status.textContent='Loading…';iframe.addEventListener('load',()=>{clearTimeout(loadTimer);status.textContent='';});loadTimer=setTimeout(()=>{status.textContent='Taking longer than expected. Restart to reload.';},20000);}
document.querySelector('#load-prototype').addEventListener('click',loadPrototype);document.querySelector('#reset-prototype').addEventListener('click',loadPrototype);
const shell=document.querySelector('#prototype-shell'),expandButton=document.querySelector('#expand-prototype'),tools=document.querySelector('.prototype-tools');
function expandPrototype(on){document.querySelector('#prototype-viewport').classList.toggle('is-expanded',on);shell.classList.toggle('expanded',on);tools.classList.toggle('expanded-tools',on);document.body.classList.toggle('prototype-expanded',on);expandButton.textContent=on?'Close ×':'Expand ↗';expandButton.setAttribute('aria-expanded',String(on));}
expandButton.addEventListener('click',()=>expandPrototype(!shell.classList.contains('expanded')));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shell.classList.contains('expanded')){expandPrototype(false);expandButton.focus();}});
const navLinks=[...document.querySelectorAll('.chapter-nav a')];let navFrame=0;
function syncChapter(){navFrame=0;const current=navLinks.filter(link=>document.querySelector(link.hash)?.getBoundingClientRect().top<=190).at(-1);navLinks.forEach(link=>{if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
addEventListener('scroll',()=>{if(!navFrame)navFrame=requestAnimationFrame(syncChapter);},{passive:true});addEventListener('resize',syncChapter);syncChapter();

const desktopChoice=document.querySelector('#show-desktop-prototype');desktopChoice.addEventListener('click',()=>{const open=desktopChoice.getAttribute('aria-expanded')!=='true';desktopChoice.setAttribute('aria-expanded',String(open));document.querySelector('#desktop-prototype').classList.toggle('is-open',open);desktopChoice.innerHTML=open?'Hide the desktop experience <span aria-hidden="true">−</span>':'Open the full desktop experience <span aria-hidden="true">＋</span>';requestAnimationFrame(fitPrototype)});
