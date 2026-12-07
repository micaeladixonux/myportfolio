const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mobileView = matchMedia('(max-width: 700px)');
const imageCache = new Map();
function getImage(src) {
  if (!imageCache.has(src)) imageCache.set(src, new Promise((resolve, reject) => {
    const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = src;
  }));
  return imageCache.get(src);
}

// Cameras move over unaltered original assets. No product text or controls are redrawn.
const cameras = new Map();
document.querySelectorAll('.source-viewport').forEach(view => {
  const image = view.querySelector('img');
  let rect = view.dataset.rect.split(',').map(Number), smallRect = view.dataset.mobileRect?.split(',').map(Number), source = view.dataset.image, sequence = 0;
  const camera = {
    async move(nextSource, nextRect, nextSmallRect=null) {
      const request = ++sequence;
      try {
        const original = await getImage(nextSource);
        if (request !== sequence) return;
        const changed = source !== nextSource;
        source = nextSource; rect = nextRect; smallRect = nextSmallRect;
        if (changed) image.style.transition = 'none';
        image.src = nextSource; image.width = original.naturalWidth; image.height = original.naturalHeight;
        view.classList.add('ready'); view.classList.remove('image-error');
        camera.layout();
        if (changed) requestAnimationFrame(() => requestAnimationFrame(() => {image.style.transition = '';}));
      } catch { if (request === sequence) view.classList.add('image-error'); }
    },
    layout() {
      if (!view.classList.contains('ready')) return;
      const [x,y,w,h] = mobileView.matches && smallRect ? smallRect : rect, scale = Math.min(1,view.clientWidth / w, view.clientHeight / h);
      const left = (view.clientWidth-w*scale)/2-x*scale, top = (view.clientHeight-h*scale)/2-y*scale;
      image.style.clipPath = `inset(${Math.max(0,y)}px ${Math.max(0,image.width-x-w)}px ${Math.max(0,image.height-y-h)}px ${Math.max(0,x)}px)`;
      image.style.transform = `translate(${left}px,${top}px) scale(${scale})`;
    }
  };
  cameras.set(view,camera);
  new ResizeObserver(() => camera.layout()).observe(view);
  camera.move(source,rect,smallRect);
});

const searchImage = '../../assets/projects/carbon-search.png';
const correctionImage = '../../assets/projects/carbon-explainability.png';
const allocationImage = '../../assets/projects/carbon-allocation.png';
const labs = {
  search: [
    {src:searchImage,rect:[272,275,600,295],mobileRect:[278,290,407,67],title:'Make the interpretation visible.',body:'The assistant repeats the material it is looking for before moving forward. That gives the person a chance to catch a misunderstanding early.',tradeoff:'An extra confirmation adds a moment, but makes the system’s interpretation inspectable before the search.',alt:'The original assistant confirms a request for the elementary flows for Silver 935.'},
    {src:searchImage,rect:[930,320,480,430],mobileRect:[1080,355,285,342],title:'Give progress a vocabulary.',body:'Reasoning, finding a matching database, and the result count make the search legible. The person can follow the kind of work taking place.',tradeoff:'Progress labels need to correspond to real system events. They should explain the wait, without implying certainty about the result.',alt:'The original search progress lists reasoning, finding a matching database and five results found.'},
    {src:searchImage,rect:[884,134,628,155],mobileRect:[1328,148,176,70],title:'Keep another path within reach.',body:'Manual Search remains beside the matching results. If the assistant is not the right route, the person can choose how to continue.',tradeoff:'The alternative needs to remain easy to find without competing with the primary conversation.',alt:'The original Matching Datasets header includes a Manual Search button.'}
  ],
  correction: [
    {src:correctionImage,rect:[8,19,480,365],title:'Offer assistance without requiring it.',body:'“Click to fill with AI” sits beside manual entry. People with the right information already have a direct path into the task.',tradeoff:'Two paths introduce a choice. Keeping them together makes the boundary between assistance and control clear.',alt:'The original impact form offers AI assistance beside manual entry.'},
    {src:correctionImage,rect:[20,178,445,175],title:'Put control beside the value.',body:'Editing, regeneration, information and removal belong to the field they affect. A person can work on one value without starting the whole form again.',tradeoff:'More controls can add visual noise. Their placement keeps the actions local to the value under review.',alt:'The carbon footprint field with its original editing, regeneration, information and delete controls.'},
    {src:correctionImage,rect:[20,178,445,175],title:'Attach feedback to its context.',body:'Thumbs-up and thumbs-down feedback sit with the generated field. The accompanying design note connects this feedback to a learning loop.',tradeoff:'A feedback signal needs context to be useful. A reaction alone does not establish why a suggestion was wrong or prove the model improved.',alt:'Original thumbs-up and thumbs-down actions are attached to the generated carbon footprint field.'}
  ],
  allocation: [
    {src:allocationImage,rect:[2515,595,570,143],mobileRect:[2832,643,228,60],title:'Reuse is a suggestion.',body:'A familiar supplier prompts a historical allocation rule. Apply and Ignore sit together, making reuse a deliberate choice.',tradeoff:'Automatic reuse would be faster. Asking first gives the person a chance to notice when this allocation is different.',alt:'The original historical allocation rule suggestion with Apply and Ignore buttons.'},
    {src:'../../assets/work-originals/carbon-method.png',rect:[12,138,895,473],mobileRect:[32,142,288,223],title:'Make the basis of allocation inspectable.',body:'The method, selected outputs and allocation controls sit in one view. People can inspect what is included before saving the decision.',tradeoff:'Keeping the controls together supports review, while asking the interface to handle a lot of detail clearly.',alt:'Original Step Allocation controls showing physical quantities, economic causality, technical causality and included outputs.'},
    {src:allocationImage,rect:[1892,736,1160,405],mobileRect:[1904,937,310,111],title:'Show the time a rule applies to.',body:'A timeline makes the allocation period visible. The original design places period and mode controls beside the bar that represents the allocation.',tradeoff:'A period is easier to inspect visually, but its boundaries still need to be explicit before the allocation is finished.',alt:'The original allocation timeline showing quarters, period controls and a draggable allocation bar.'}
  ]
};

document.querySelectorAll('[data-lab]').forEach(lab => {
  const id=lab.dataset.lab, tabs=[...lab.querySelectorAll('[role=tab]')], panel=lab.querySelector('[role=tabpanel]'), view=lab.querySelector('.source-viewport');
  function select(index,focus=false) {
    const item=labs[id][index];
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});
    panel.setAttribute('aria-labelledby',tabs[index].id);
    panel.querySelector('h3').textContent=item.title;
    panel.querySelector(':scope > p').textContent=item.body;
    panel.querySelector('.tradeoff p').textContent=item.tradeoff;
    view.querySelector('img').alt=item.alt;
    cameras.get(view).move(item.src,item.rect,item.mobileRect);
    if(focus)tabs[index].focus();
  }
  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>select(index));
    tab.addEventListener('keydown',e=>{
      const keys=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'];
      if(!keys.includes(e.key))return;e.preventDefault();
      const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;
      select(next,true);
    });
  });
});

const heroView=document.querySelector('#hero-lens'), heroButton=document.querySelector('#hero-motion');
const heroFrames=[
 {src:searchImage,rect:[892,320,490,405],mobileRect:[1080,355,285,342],label:'Make the wait understandable.'},
 {src:correctionImage,rect:[20,180,462,195],label:'Keep correction close to the value.'},
 {src:allocationImage,rect:[2515,595,570,143],mobileRect:[2832,643,228,60],label:'Suggest the rule. Leave the choice.'}
];
let heroIndex=0,heroPaused=reducedMotion.matches,heroVisible=false,heroTimer;
function updateHeroButton(){heroButton.setAttribute('aria-pressed',String(heroPaused));heroButton.setAttribute('aria-label',heroPaused?'Play preview motion':'Pause preview motion');heroButton.innerHTML=`<span aria-hidden="true">${heroPaused?'▶':'Ⅱ'}</span>`;}
function scheduleHero(){
  clearTimeout(heroTimer);
  if(heroPaused||!heroVisible||document.hidden)return;
  heroTimer=setTimeout(()=>{
    heroIndex=(heroIndex+1)%heroFrames.length;const frame=heroFrames[heroIndex];
    cameras.get(heroView).move(frame.src,frame.rect,frame.mobileRect);
    heroView.querySelector('img').alt=frame.label+' Original Carbon Instincts UI.';
    document.querySelector('#hero-caption').textContent=frame.label;
    document.querySelector('#hero-index').textContent=`0${heroIndex+1} / 03`;
    scheduleHero();
  },5500);
}
heroButton.addEventListener('click',()=>{heroPaused=!heroPaused;updateHeroButton();scheduleHero();});
new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;scheduleHero();},{threshold:.2}).observe(heroView);
document.addEventListener('visibilitychange',scheduleHero);
reducedMotion.addEventListener('change',()=>{heroPaused=reducedMotion.matches;updateHeroButton();scheduleHero();});
updateHeroButton();

const materialDetails=[
 ['What is it made of?','Composition lives inside the material record, with an edit action beside its heading. The underlying inputs stay within reach.'],
 ['Where does it end up?','Connected products appear alongside the composition. The record shows which products depend on this material.'],
 ['Where does it come from?','Supplier context stays with the material, keeping its source visible rather than asking the person to remember it from another page.'],
 ['What does it take part in?','Related processes sit alongside products and supplier information, showing another part of the material’s place in the system.']
];
document.querySelectorAll('[data-material]').forEach(button=>button.addEventListener('click',()=>{
  const index=Number(button.dataset.material),[title,copy]=materialDetails[index];
  document.querySelectorAll('[data-material]').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button));});
  document.querySelector('#material-index').textContent=`0${index+1}`;
  document.querySelector('#material-title').textContent=title;document.querySelector('#material-copy').textContent=copy;
}));

const imageDialog=document.querySelector('#image-dialog');let imageOpener;
document.querySelectorAll('[data-full-image]').forEach(button=>button.addEventListener('click',()=>{
  imageOpener=button;const image=document.querySelector('#full-image');image.src=button.dataset.fullImage;image.alt=button.dataset.imageTitle;
  document.querySelector('#image-dialog-title').textContent=button.dataset.imageTitle;
  imageDialog.showModal();document.body.style.overflow='hidden';document.querySelector('.image-scroll').scrollTo(0,0);
}));
document.querySelector('#close-image').addEventListener('click',()=>imageDialog.close());
let backdropDown=false;imageDialog.addEventListener('pointerdown',e=>{backdropDown=e.target===imageDialog;});
imageDialog.addEventListener('click',e=>{if(e.target===imageDialog&&backdropDown)imageDialog.close();});
imageDialog.addEventListener('close',()=>{document.body.style.overflow='';imageOpener?.focus({preventScroll:true});});

// Embed Kit 2.0, using the exact file and starting node found in Micaela's board.
// https://developers.figma.com/docs/embeds/embed-figma-prototype/
const prototypeUrl='https://embed.figma.com/proto/Oqhtv3JXMJWXNGG6VFNbqr/Designs?page-id=1029%3A6269&node-id=1959%3A33357&starting-point-node-id=1959%3A33357&embed-host=micaeladixon&scaling=fit-width&content-scaling=fixed&show-proto-sidebar=false&footer=true&hotspot-hints=true';
const mount=document.querySelector('#prototype-mount'),cover=document.querySelector('#prototype-cover'),status=document.querySelector('#prototype-status');
let prototypeFrame,loadTimer;
function loadPrototype(){
  clearTimeout(loadTimer);prototypeFrame?.remove();
  prototypeFrame=document.createElement('iframe');prototypeFrame.title='Carbon Instincts original interactive Figma prototype';prototypeFrame.allowFullscreen=true;prototypeFrame.src=prototypeUrl;
  mount.append(prototypeFrame);mount.hidden=false;cover.hidden=true;
  document.querySelector('#reset-prototype').hidden=false;document.querySelector('#expand-prototype').hidden=false;
  status.textContent='Loading the original Figma prototype… You can also open it directly in Figma.';
  prototypeFrame.addEventListener('load',()=>{clearTimeout(loadTimer);status.innerHTML='Start with <strong>Add New</strong>. At the searching state, click the search symbol to continue.';});
  loadTimer=setTimeout(()=>{status.textContent='If the prototype has not appeared, use Open in Figma or Restart. The original-screen decision sections above remain available.';},18000);
}
document.querySelector('#load-prototype').addEventListener('click',loadPrototype);
document.querySelector('#reset-prototype').addEventListener('click',loadPrototype);
const prototypeShell=document.querySelector('#prototype-shell'),expandButton=document.querySelector('#expand-prototype'),prototypeTools=document.querySelector('.prototype-tools');
function expandPrototype(on){prototypeShell.classList.toggle('expanded',on);prototypeTools.classList.toggle('expanded-tools',on);expandButton.textContent=on?'Close expanded view ×':'Expand ↗';expandButton.setAttribute('aria-expanded',String(on));document.body.style.overflow=on?'hidden':'';}
expandButton.addEventListener('click',()=>expandPrototype(!prototypeShell.classList.contains('expanded')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&prototypeShell.classList.contains('expanded')){expandPrototype(false);expandButton.focus();}});

const navLinks=[...document.querySelectorAll('.chapter-nav a')];
let navFrame=0;
function syncChapter(){
  navFrame=0;
  const current=navLinks.filter(link=>document.querySelector(link.hash)?.getBoundingClientRect().top<=190).at(-1);
  navLinks.forEach(link=>{if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
addEventListener('scroll',()=>{if(!navFrame)navFrame=requestAnimationFrame(syncChapter);},{passive:true});
addEventListener('resize',syncChapter);syncChapter();
