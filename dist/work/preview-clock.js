// A preview only has a clock while it is visible and allowed to play.
export function bindPreviewClock(frame,{button,stillTime=0}={}){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let visible=false,paused=false,time=reduced.matches?stillTime:0,timer=0,last=0,leaving=false;
 const playing=()=>visible&&!paused&&!reduced.matches&&!document.hidden&&!leaving;
 function send(){
  const play=playing();frame.dataset.motionPlaying=String(play);
  frame.contentWindow?.postMessage({type:'portfolio-motion',time:reduced.matches?stillTime:time,playing:play},location.origin);
 }
 function tick(){timer=0;if(!playing())return;const now=performance.now();time+=Math.min((now-last)/1000,.25);last=now;send();timer=setTimeout(tick,100)}
 function sync(){clearTimeout(timer);timer=0;last=performance.now();send();if(playing())timer=setTimeout(tick,100)}
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.05;sync()},{threshold:[0,.05]});
 observer.observe(frame);
 button?.addEventListener('click',()=>{paused=!paused;button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',paused?'Play preview motion':'Pause preview motion');button.textContent=paused?'▶':'Ⅱ';sync()});
 frame.addEventListener('load',sync);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 addEventListener('pagehide',()=>{leaving=true;sync()});
 addEventListener('pageshow',()=>{leaving=false;sync()});
 sync();
}
