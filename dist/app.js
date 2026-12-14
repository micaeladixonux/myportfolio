import { sections, cardFace, content } from './print-content.js?v=20261207-activation-grid';
import { createHoverTexture } from './hover-texture.js?v=20261214-shell';
import { createProfilePortrait } from './profile.js?v=20261207-r7';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const homeTexture = createHoverTexture(document.querySelector('#home'), document.querySelector('#hover-texture'), reducedMotion);
const board = document.querySelector('#print-board');
const dialog = document.querySelector('#detail-dialog');
const dialogContent = document.querySelector('#dialog-content');
const status = document.querySelector('#printer-status');
const printWrap = document.querySelector('#printer-wrap');
const clearButton = document.querySelector('#clear-prints');
const cards = new Map(), pending = new Set(), printQueue = [];
let printer = null, printing = false, selectedCard = null, pausedByUser = reducedMotion.matches;
let mobileDestination='';
const mobileHome=matchMedia('(max-width: 650px)'),sectionMenu=document.querySelector('#section-menu'),menuAnchor=document.createComment('desktop menu');
sectionMenu.before(menuAnchor);
function placeMenu(){sectionMenu.classList.toggle('mobile-dock',mobileHome.matches);if(mobileHome.matches)document.body.append(sectionMenu);else menuAnchor.after(sectionMenu);}
placeMenu();mobileHome.addEventListener('change',placeMenu);
let portraitCleanup = null, spatialPreview = null;
let activeSection = '', returnFocus = null, zIndex = 4, visibleMotion = new Set(), videoObserver;
const printerReady = import('./printer.js?v=20261214-shell').then(({createPrinter}) => {
  printer = createPrinter(document.querySelector('#printer'), reducedMotion);
  printer.setActive(!dialog.open);
  document.querySelector('.printer-fallback').hidden = true;
}).catch(() => {
  document.querySelector('#printer').hidden = true;
  document.querySelector('.printer-fallback').hidden = false;
});
const images = new Map();
function imageLoaded(src) {
  if (!images.has(src)) images.set(src, new Promise(resolve => {
    const image = new Image(); image.onload = () => resolve(image); image.onerror = () => resolve(null); image.src = src;
  }));
  return images.get(src);
}
imageLoaded('./assets/01-curating.png');
imageLoaded('./assets/work-gallery-grid.jpg?v=20261207-activation-grid');

async function printTexture(id) {
 const s = sections[id], c = document.createElement('canvas'); c.width = 600; c.height = 745;
 const ctx = c.getContext('2d'); ctx.fillStyle = '#fafafa'; ctx.beginPath(); ctx.roundRect(0, 0, 600, 745, 45); ctx.fill();
 ctx.save(); ctx.beginPath(); ctx.roundRect(38, 38, 524, 524, 24); ctx.clip();
 if (id === 'work') {
   ctx.fillStyle = '#f5f5f7'; ctx.fillRect(38,38,524,524);
   const grid = await imageLoaded('./assets/' + s.image);
   if (grid) {
     ctx.filter = 'grayscale(1) contrast(1.15)';
     const scale = Math.min(524 / grid.naturalWidth, 524 / grid.naturalHeight);
     const width = grid.naturalWidth * scale, height = grid.naturalHeight * scale;
     ctx.drawImage(grid, 38 + (524 - width) / 2, 38 + (524 - height) / 2, width, height);
   }
 } else if (s.image) {
   const img = await imageLoaded('./assets/' + s.image);
   if (img) {
     ctx.filter = 'grayscale(1) contrast(1.15)';
     if (s.portrait) ctx.drawImage(img, 1024, 1024, 512, 512, 38, 38, 524, 524);
     else if (id === 'thoughts') ctx.drawImage(img,38,38,524,524);
     else ctx.drawImage(img, 0, 0, 1024, 1536, 38, 38, 524, 524);
     ctx.filter = 'none';
   }
 } else {
   ctx.fillStyle = '#e5e5e7'; ctx.fillRect(38, 38, 524, 524); ctx.fillStyle = '#1d1d1f';
   ctx.font = '430px Georgia'; ctx.textAlign = 'center'; ctx.fillText('¿', 300, 465); ctx.textAlign = 'left';
 }
 ctx.restore();
 ctx.fillStyle = '#1d1d1f'; ctx.font = '56px Montreal, sans-serif'; ctx.fillText(s.title, 38, 655);
 ctx.font = '18px Montreal, sans-serif'; ctx.fillText('MICAELA DIXON / LITTLE PRINT STUDIO', 38, 706);
 return c;
}
function homePosition(id) {
 const w = board.clientWidth;
 const index = Object.keys(sections).indexOf(id);
 if (w < 610) return [[6,64],[w-115,29],[w*.14,17],[w-130,89]][index];
 const cardWidth = w < 1000 ? 125 : 145;
 const positions = [[w*.12,70],[w*.23,20],[w*.70,18],[w*.82,78]];
 return [Math.max(10, Math.min(w-cardWidth-12, positions[index][0])), positions[index][1]];
}
function positionCard(card, id) {
 const [x,y] = homePosition(id);
 card.style.setProperty('--card-x', x + 'px'); card.style.setProperty('--card-y', y + 'px');
 card.style.setProperty('--turn', sections[id].turn + 'deg');
}
function makeCard(id) {
 const card = document.createElement(id === 'work' ? 'a' : 'button');
 if(id === 'work') { card.href = '/work/'; card.draggable = false; } else card.type = 'button';
 card.className = 'print-card'; card.dataset.section = id;
 card.setAttribute('aria-label', 'Open ' + sections[id].title); card.innerHTML = cardFace(id);
 card.style.zIndex = ++zIndex; positionCard(card, id); board.append(card); cards.set(id,card);
 attachDrag(card, id);
 document.querySelectorAll('[data-print="' + id + '"]').forEach(b => {
   b.classList.remove('is-printed');
 });
 clearButton.hidden = false; document.querySelector('#board-hint').hidden = false;
 return card;
}
function attachDrag(card,id) {
 let start = null, dragged = false, suppressClick = false;
 card.addEventListener('pointerdown', e => {
   if (e.button !== 0) return;
   start = { x: e.clientX, y: e.clientY, left: card.offsetLeft, top: card.offsetTop };
   dragged = false; suppressClick = false; card.setPointerCapture(e.pointerId); card.style.zIndex = ++zIndex;
 });
 card.addEventListener('pointermove', e => {
   if (!start) return;
   const dx = e.clientX-start.x, dy=e.clientY-start.y;
   if (Math.hypot(dx,dy)>6) { dragged=true; card.classList.add('dragging'); }
   if (dragged) {
     card.style.setProperty('--card-x', Math.max(8, Math.min(board.clientWidth-card.offsetWidth-8, start.left+dx))+'px');
     card.style.setProperty('--card-y', Math.max(28, Math.min(board.clientHeight-card.offsetHeight-20, start.top+dy))+'px');
   }
 });
 function end(e) { if (!start) return; suppressClick=dragged; start=null; card.classList.remove('dragging'); if(card.hasPointerCapture(e.pointerId))card.releasePointerCapture(e.pointerId); }
 card.addEventListener('pointerup',end); card.addEventListener('pointercancel',end);
 card.addEventListener('click', e => { if (suppressClick && e.detail !== 0) { suppressClick=false; e.preventDefault(); return; } if(id !== 'work')openSection(id); });
}
async function enqueuePrint(id) {
 if (cards.has(id)) { if(id === 'work')cards.get(id).focus({preventScroll:true}); else openSection(id); return; }
 if (pending.has(id)) return;
 pending.add(id); printQueue.push(id);
 document.querySelectorAll('[data-print="' + id + '"]').forEach(b => { b.disabled=true; });
 await drainPrintQueue();
}
async function drainPrintQueue() {
 if (printing) return;
 printing=true; clearButton.disabled=true;
 try {
   await printerReady;
   while (printQueue.length) {
     const id=printQueue.shift();
     status.textContent='Printing ' + sections[id].title.toLowerCase() + '…'; printWrap.classList.add('is-printing');
     const texture = await printTexture(id);
     const origin = printer ? await printer.print(texture) : null;
     const card=makeCard(id);
     if (!reducedMotion.matches) {
       const r=card.getBoundingClientRect(), from=origin || { x: printWrap.getBoundingClientRect().left+printWrap.clientWidth/2, y:printWrap.getBoundingClientRect().top+170 };
       const dx=from.x-(r.left+r.width/2),dy=from.y-(r.top+r.height/2),turn=sections[id].turn;
       const animation=card.animate([
         { transform:'translate('+dx+'px,'+dy+'px) rotate(-16deg) scale(.88)', opacity:.6 },
         { transform:'translate('+dx*.12+'px,'+(dy*.12-16)+'px) rotate('+(turn+3)+'deg)', opacity:1, offset:.75 },
         { transform:'rotate('+turn+'deg)', opacity:1 }
       ],{duration:mobileHome.matches?420:650,easing:'cubic-bezier(.22,.8,.25,1)'});
       printer?.hidePaper();
       await animation.finished.catch(()=>{});
     } else printer?.hidePaper();
     pending.delete(id); document.querySelectorAll('[data-print="'+id+'"]').forEach(b=>b.disabled=false);
     status.textContent=sections[id].title+' is ready. Click the print.';
     if(id==='work'){card.focus({preventScroll:true});}
     else if(mobileHome.matches&&mobileDestination===id){mobileDestination='';openSection(id);}
   }
 } finally {
   printing=false; clearButton.disabled=false; printWrap.classList.remove('is-printing');
 }
}
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>{if(mobileHome.matches)mobileDestination=b.dataset.print==='work'?'':b.dataset.print;enqueuePrint(b.dataset.print);}));
clearButton.addEventListener('click',()=>{
 if(printing)return; cards.forEach(c=>c.remove());cards.clear();clearButton.hidden=true;document.querySelector('#board-hint').hidden=true;
 document.querySelectorAll('.is-printed').forEach(b=>{b.classList.remove('is-printed');const icon=b.querySelector('.menu-icon');if(icon)icon.textContent='＋';});
 status.textContent='Prints cleared';
});
new ResizeObserver(()=>cards.forEach((card,id)=>positionCard(card,id))).observe(board);

function stopGallery() {
 portraitCleanup?.();portraitCleanup=null;spatialPreview?.dispose();spatialPreview=null;
 videoObserver?.disconnect(); visibleMotion.clear(); dialogContent.querySelectorAll('video').forEach(v=>v.pause()); dialogContent.querySelectorAll('[data-motion]').forEach(d=>d.classList.add('motion-paused')); selectedCard=null;
}
function syncMotion() {
 const shouldPlay=['work','speaking'].includes(activeSection)&&dialog.open&&!pausedByUser&&!selectedCard&&!document.hidden;
 dialogContent.querySelectorAll('video').forEach(video=>{
   if(shouldPlay&&visibleMotion.has(video)) video.play().catch(()=>{});
   else video.pause();
 });
 dialogContent.querySelectorAll('[data-motion]').forEach(d=>d.classList.toggle('motion-paused',!shouldPlay||!visibleMotion.has(d)));
 spatialPreview?.setPlaying(shouldPlay && visibleMotion.has(dialogContent.querySelector('.demo-spatial')) && !reducedMotion.matches);
 const toggle=dialogContent.querySelector('.pause-motion');
 if(toggle) {
   const label=pausedByUser?'Play motion':'Pause motion';
   toggle.setAttribute('aria-label',label);toggle.title=label;toggle.classList.toggle('is-paused',pausedByUser);toggle.classList.toggle('is-reading',!!selectedCard);
   toggle.disabled=!!selectedCard;toggle.setAttribute('aria-hidden',String(!!selectedCard));toggle.setAttribute('aria-pressed',String(pausedByUser));
 }
}
function setFlipped(card,flip) {
 card.classList.toggle('is-flipped',flip);
 const front=card.querySelector('.gallery-front'),back=card.querySelector('.gallery-back');
 front.inert=flip; front.setAttribute('aria-hidden',String(flip)); front.setAttribute('aria-expanded',String(flip));
 back.inert=!flip;back.setAttribute('aria-hidden',String(!flip));
}
function flipCard(card) {
 if(selectedCard && selectedCard!==card)setFlipped(selectedCard,false);
 selectedCard=card;setFlipped(card,true);syncMotion();card.querySelector('[data-flip-back]').focus({preventScroll:true});
}
function initializeGallery() {
 videoObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>entry.isIntersecting?visibleMotion.add(entry.target):visibleMotion.delete(entry.target));syncMotion();
 },{root:dialog,threshold:.08});
 dialogContent.querySelectorAll('video,[data-motion]').forEach(v=>videoObserver.observe(v));
 dialogContent.querySelector('.pause-motion')?.addEventListener('click',()=>{pausedByUser=!pausedByUser;syncMotion();});
 dialogContent.querySelectorAll('.gallery-card').forEach(card=>{
   card.querySelector('.gallery-front').addEventListener('click',()=>flipCard(card));
   card.querySelector('.gallery-back').addEventListener('click',e=>{
     if(e.target.closest('a')||window.getSelection()?.isCollapsed===false)return;
     setFlipped(card,false);selectedCard=null;syncMotion();card.querySelector('.gallery-front').focus({preventScroll:true});
   });
 });

 syncMotion();
}
function renderSection(id) {
 if(id==='work'||id==='ai-agents'){location.replace(id==='work'?'/work/':'/work/ai-agents/');return;}
 if(!sections[id]&&id!=='ai-agents')return;
 stopGallery(); activeSection=id; mobileDestination='';
 document.body.classList.add('has-open-panel');printer?.setActive(false);homeTexture?.setActive(false);
 sectionMenu.querySelectorAll('[data-print]').forEach(b=>{b.classList.toggle('is-current',b.dataset.print===id);if(b.dataset.print===id)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 dialogContent.innerHTML=content(id);
 if(!dialog.open){returnFocus=document.activeElement===document.body?sectionMenu.querySelector('[data-print="'+id+'"]'):document.activeElement;dialog.showModal();document.body.style.overflow='hidden';}
 dialog.scrollTop=0;
 dialogContent.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openSection(b.dataset.open)));
 dialogContent.querySelector('#dialog-title')?.focus({preventScroll:true});
 if(id==='speaking')initializeGallery();
 if(id==='about')portraitCleanup=createProfilePortrait(dialogContent.querySelector('.about-layout'),dialogContent.querySelector('#profile-portrait'),reducedMotion);
}
function openSection(id) {
 if(id==='work'||id==='ai-agents'){location.assign(id==='work'?'/work/':'/work/ai-agents/');return;}
 if(!sections[id]&&id!=='ai-agents')return;
 if(location.hash!=='#'+id){history.pushState({portfolio:true},'', '#'+id);}
 renderSection(id);
}
function closeDialog(updateUrl=true) {
 stopGallery();activeSection='';mobileDestination='';dialog.close();document.body.style.overflow='';
 document.body.classList.remove('has-open-panel');printer?.setActive(true);homeTexture?.setActive(true);
 sectionMenu.querySelectorAll('[data-print]').forEach(b=>{b.classList.remove('is-current');b.removeAttribute('aria-current');});
 if(updateUrl&&location.hash){history.pushState({},'',location.pathname+location.search);}
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
}
document.querySelector('.close-dialog').addEventListener('click',()=>closeDialog());
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
let backdropDown=false;
dialog.addEventListener('pointerdown',e=>{backdropDown=e.target===dialog;});
dialog.addEventListener('click',e=>{if(e.target===dialog&&backdropDown)closeDialog();});
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]'); if(!link)return;
 const id=link.getAttribute('href').slice(1);
 if(id==='section-menu')return;
 if(!id){if(dialog.open){e.preventDefault();closeDialog();}return;}
 if(sections[id]||id==='ai-agents'){e.preventDefault();openSection(id);}
});
function followHash(){const id=location.hash.slice(1);if(id===activeSection&&dialog.open)return;if(sections[id]||id==='ai-agents')renderSection(id);else if(dialog.open)closeDialog(false);}
window.addEventListener('popstate',followHash);window.addEventListener('hashchange',followHash);
document.addEventListener('visibilitychange',syncMotion);
reducedMotion.addEventListener('change',()=>{pausedByUser=reducedMotion.matches;syncMotion();});
followHash();
