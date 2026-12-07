import {renderScene,renderMaterial} from './ui.js?v=20261207-r3';
const detail=new URLSearchParams(location.search).get('detail')||'search',stage=document.querySelector('#gallery-ui');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let lastScene='',external=false;
function paint(time){
 const t=reduced.matches?3:Math.max(0,Number(time)||0);
 if(detail==='connections'){
  if(!lastScene){renderMaterial(stage);lastScene='material';}
  const chosen=Math.floor(t/5)%4;
  stage.querySelectorAll('[data-material-panel]').forEach(x=>{x.classList.toggle('gallery-selected',Number(x.dataset.materialPanel)===chosen);});
 }else{
  const frames=detail==='search'?[['search',1],['search',0],['search',2]]:detail==='correction'?[['correction',2],['correction',1],['correction',0]]:detail==='method'?[['allocation',1]]:[['allocation',0],['allocation',2]];
  const [kind,index]=frames[Math.floor(t/8)%frames.length],key=kind+index;
  if(lastScene!==key){renderScene(stage,kind,index);lastScene=key;stage.querySelectorAll('button,input').forEach(x=>x.tabIndex=-1);}
 }
 stage.classList.toggle('method-overview',detail==='method'&&Math.floor(t/8)%2===0);
 stage.classList.toggle('method-distribution',detail==='method'&&Math.floor(t/8)%2===1);
 for(const animation of document.getAnimations()){animation.pause();animation.currentTime=(t%8)*1000;}
}
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='portfolio-motion')return;external=true;paint(e.data.time);});
let start;function fallback(now){start??=now;if(!external&&!document.hidden)paint((now-start)/1000);if(!external)requestAnimationFrame(fallback);}paint(3);requestAnimationFrame(fallback);
