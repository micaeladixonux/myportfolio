import {renderScene,renderMaterial} from './ui.js?v=20261207-r6';
const detail=new URLSearchParams(location.search).get('detail')||'search',stage=document.querySelector('#gallery-ui');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lastScene='',playing=true,suspended=document.hidden||reduced.matches,anchorTime=0,anchorNow=performance.now();
function paint(time){
 const t=reduced.matches?3:Math.max(0,Number(time)||0);
 if(detail==='connections'){
  if(!lastScene){renderMaterial(stage);lastScene='material';stage.querySelectorAll('button').forEach(x=>x.tabIndex=-1);}
  const chosen=Math.floor(t/5)%4;
  stage.querySelectorAll('[data-material-panel]').forEach(x=>{x.classList.toggle('gallery-selected',Number(x.dataset.materialPanel)===chosen);});
 }else{
  const frames=detail==='search'?[['search',0],['search',1],['search',2]]:detail==='correction'?[['correction',2],['correction',1],['correction',0]]:detail==='method'?[['allocation',1]]:[['allocation',0],['allocation',2]];
  const [kind,index]=frames[Math.floor(t/8)%frames.length],key=kind+index;
  if(lastScene!==key){renderScene(stage,kind,index);lastScene=key;stage.querySelectorAll('button,input').forEach(x=>x.tabIndex=-1);}
 }
 stage.classList.toggle('method-overview',detail==='method'&&Math.floor(t/8)%2===0);
 stage.classList.toggle('method-distribution',detail==='method'&&Math.floor(t/8)%2===1);
 stage.classList.toggle('recommendation-alternative',detail==='search'&&t%8>=4);
 // Each animation keeps its own duration. A forced eight-second modulus used
 // to reset the ten-second allocation transition before it could finish.
 for(const animation of stage.getAnimations({subtree:true})){animation.pause();animation.currentTime=t*1000;}
}
function currentTime(now=performance.now()){return anchorTime+(playing&&!suspended?(now-anchorNow)/1000:0);}
function hold(){anchorTime=currentTime();anchorNow=performance.now();}
addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='portfolio-motion')return;
 anchorTime=Math.max(0,Number(e.data.time)||0);anchorNow=performance.now();playing=e.data.playing===true;paint(anchorTime);
});
// Interpolate the parent clock between messages, so a 10Hz host never turns
// into a 10fps UI. Stop immediately for pause, card flip or reduced motion.
function tick(now){if(!document.hidden&&!reduced.matches&&playing)paint(currentTime(now));requestAnimationFrame(tick);}
function syncSuspension(){hold();suspended=document.hidden||reduced.matches;paint(anchorTime);}
document.addEventListener('visibilitychange',syncSuspension);
reduced.addEventListener('change',syncSuspension);
paint(0);requestAnimationFrame(tick);
