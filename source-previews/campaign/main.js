// Original campaign pixels and video assets. Motion only sequences their details.
const stage=document.querySelector('#stage'),concepts=document.querySelector('#concepts'),headlines=document.querySelector('#headlines'),placement=document.querySelector('#placement'),creator=document.querySelector('#creator'),counter=document.querySelector('#creator-counter'),count=document.querySelector('#count'),value=document.querySelector('#copy-value span'),caret=document.querySelector('#copy-value i'),copyCount=document.querySelector('#copy-count'),focus=document.querySelector('#copy-focus'),search=document.querySelector('#search-source');
const videos=[...document.querySelectorAll('video')];const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>1-Math.pow(1-clamp(v),3),step=(t,a,b)=>ease((t-a)/(b-a));
let time=0,playing=false,raf=0,last=0,previousBeat=-1,previousLoop=-1;
function draw(t){const loop=Math.floor(t/12);t%=12;document.body.dataset.motionTime=t.toFixed(2);const beat=t<3.8?0:t<7.7?1:2;
 [concepts,headlines,placement].forEach((el,i)=>{el.style.opacity=String(i===beat?1:0);el.style.visibility=i===beat?'visible':'hidden'});
 const local=beat===0?t:beat===1?t-3.8:t-7.7,enter=step(local,0,.35);[concepts,headlines,placement][beat].style.transform=`translateY(${8*(1-enter)}px)`;
 const selected=t>=1.6;creator.classList.toggle('selected',selected);counter.innerHTML=selected?'−<b>1</b>+':'+';count.textContent=selected?'1 video added':'0 videos added';
 const n=beat===1?Math.floor(clamp((local-.3)/1.4)*17):17;value.textContent='Discover Farm Rio'.slice(0,n);copyCount.textContent=n+'/30';caret.style.opacity=String(beat===1&&local<2.5?(Math.floor(local*2)%2?0:1):0);focus.style.opacity=String(beat===1&&local<2.7?1:0);
 search.style.top=`${-8-207*step(local,.7,2.8)}px`;
 videos.forEach(v=>{const shouldPlay=playing&&beat===0&&!document.hidden;if(shouldPlay){if(previousBeat!==0||previousLoop!==loop)v.currentTime=.15+t;if(v.paused)v.play().catch(()=>{});}else if(!v.paused)v.pause();});previousBeat=beat;previousLoop=loop;
}
function tick(now){raf=0;if(!playing)return;const dt=last?Math.min((now-last)/1000,.05):0;last=now;time+=dt;draw(time);raf=requestAnimationFrame(tick)}
function update(){draw(time);if(playing&&!raf){last=0;raf=requestAnimationFrame(tick)}else if(!playing){cancelAnimationFrame(raf);raf=0;}}
addEventListener('message',event=>{if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='portfolio-motion')return;time=Number(event.data.time)||0;playing=!!event.data.playing;update();});
function resize(){const scale=innerWidth/520;stage.style.transform=`translateY(${(innerHeight-360*scale)/2}px) scale(${scale})`;draw(time)}
addEventListener('resize',resize);addEventListener('visibilitychange',()=>{if(document.hidden){videos.forEach(v=>v.pause());}else draw(time)});addEventListener('pagehide',()=>{playing=false;cancelAnimationFrame(raf);videos.forEach(v=>v.pause())});resize();
