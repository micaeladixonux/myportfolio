const reduced = matchMedia('(prefers-reduced-motion: reduce)');
document.body.classList.add('portfolio-liquid');

const outsideProduct = el => !el.closest('.ui-stage,.laptop-screen,.work-preview,.phone-shell,.product-window');
const surfaces = '.project-link,.prototype-stage,.iteration-visual,.concept-panel,.system-path>li,.constraint-grid>article,.voice-diagram>div,.state-path,.review-grid>article';
const controls = '.case-topics a,.topic-row button,.site-header .back,.site-header .back-link,.prototype-controls button,.campaign-controls button,.media-controls button,.window-caption button,.motion-toggle,.motion-button,.motion-control';
function decorate(root=document) {
  root.querySelectorAll('.work-card').forEach(el=>el.classList.add('liquid-card'));
  root.querySelectorAll(surfaces).forEach(el=>el.classList.add('liquid-surface'));
  root.querySelectorAll(controls).forEach(el=>{if(outsideProduct(el))el.classList.add('liquid-control')});
  root.querySelectorAll('.decision-copy,.campaign-decision-copy,.iteration-copy').forEach(el=>{if(outsideProduct(el))el.classList.add('liquid-note')});
}
decorate();

// Keep original tab semantics and handlers; the highlight only follows state.
function selection(group) {
  group.classList.add('liquid-tabs');
  let frame=0;
  function update() {
    frame=0;
    let pill=group.querySelector(':scope > .liquid-selection');
    if(!pill){pill=document.createElement('span');pill.className='liquid-selection';pill.setAttribute('aria-hidden','true');group.append(pill)}
    const selected=group.querySelector(':scope > [aria-selected="true"],:scope > [aria-pressed="true"],:scope > a[aria-current]');
    if(!selected){pill.style.opacity='0';return}
    const r=selected.getBoundingClientRect(),g=group.getBoundingClientRect();
    pill.style.width=r.width+'px';pill.style.height=r.height+'px';
    pill.style.transform=`translate(${r.left-g.left+group.scrollLeft-group.clientLeft}px,${r.top-g.top+group.scrollTop-group.clientTop}px)`;
    pill.style.setProperty('--selection-radius',getComputedStyle(selected).borderRadius);
    pill.style.opacity='1';
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  new MutationObserver(schedule).observe(group,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-pressed','aria-current']});
  new ResizeObserver(schedule).observe(group);
  document.fonts.ready.then(schedule);
  schedule();
}
document.querySelectorAll('[role="tablist"],.variant-control>div').forEach(group=>{if(outsideProduct(group))selection(group)});

const chapterNav=document.querySelector('nav[aria-label="Case study chapters"]');
if(chapterNav){
  chapterNav.classList.add('liquid-chapters');
  const rail=chapterNav.querySelector('.wrap');
  if(rail)selection(rail);
  const links=[...chapterNav.querySelectorAll('a[href^="#"]')];
  const chapters=links.map(link=>({link,section:document.getElementById(link.hash.slice(1))})).filter(x=>x.section);
  let scheduled=false;
  function readPosition(){
    scheduled=false;
    const cutoff=chapterNav.getBoundingClientRect().height+100;
    let current=chapters[0];
    for(const chapter of chapters)if(chapter.section.getBoundingClientRect().top<=cutoff)current=chapter;
    for(const chapter of chapters){if(chapter===current){if(chapter.link.getAttribute('aria-current')!=='location')chapter.link.setAttribute('aria-current','location')}else if(chapter.link.hasAttribute('aria-current'))chapter.link.removeAttribute('aria-current')}
    const start=(chapters[0]?.section.getBoundingClientRect().top||0)+scrollY-cutoff,end=document.documentElement.scrollHeight-innerHeight;
    chapterNav.style.setProperty('--reading-progress',String(Math.min(1,Math.max(0,(scrollY-start)/Math.max(1,end-start)))));
  }
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(readPosition)}};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);readPosition();
}

// A gentle material highlight follows the pointer without moving the content.
let pointerFrame=0,pointerTarget=null,pointerX=0,pointerY=0;
document.addEventListener('pointermove',event=>{
  if(reduced.matches||event.pointerType!=='mouse')return;
  const target=event.target.closest('.liquid-surface,.liquid-control,.liquid-card');
  if(!target)return;
  pointerTarget=target;pointerX=event.clientX;pointerY=event.clientY;
  if(pointerFrame)return;
  pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;const r=pointerTarget.getBoundingClientRect();pointerTarget.style.setProperty('--glass-x',pointerX-r.left+'px');pointerTarget.style.setProperty('--glass-y',pointerY-r.top+'px')});
},{passive:true});

// Feedback for a changed design decision; never animate the native app player.
document.querySelectorAll('.decision-copy,.campaign-decision-copy,.iteration-copy,.concept-panel').forEach(panel=>{
  if(!outsideProduct(panel))return;
  let frame=0;
  new MutationObserver(()=>{if(reduced.matches||frame)return;frame=requestAnimationFrame(()=>{frame=0;panel.getAnimations().forEach(a=>a.cancel());panel.animate([{opacity:.65,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'})})}).observe(panel,{childList:true,subtree:true});
});

// Work results and project topic links are authored by their existing modules.
const results=document.querySelector('#work-content');
if(results)new MutationObserver(()=>decorate(results)).observe(results,{childList:true});
addEventListener('pageshow',()=>decorate());
