const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),images={};
await Promise.all(['intent','video-content','photo-content','ai-content','cadence','audience','video-landing','photo-landing','ai-landing'].map(name=>new Promise(resolve=>{const im=new Image();im.onload=()=>{images[name]=im;resolve()};im.onerror=resolve;im.src='../../assets/activation/'+name+'.png'})));
let time=0,at=performance.now(),playing=false,dirty=true,lastFrame=0,raf=0;
function wake(){if(!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
new ResizeObserver(()=>{dirty=true;wake()}).observe(canvas);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else{dirty=true;wake()}});
addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='portfolio-motion'||!Number.isFinite(e.data.time)||typeof e.data.playing!=='boolean')return;dirty=dirty||time!==e.data.time||playing!==e.data.playing;time=e.data.time;at=performance.now();playing=e.data.playing;canvas.dataset.motionPlaying=String(playing);wake()});
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function crop(name,rect,x,y,w,h){const im=images[name];if(!im)return;const scale=im.width/375;ctx.drawImage(im,rect[0]*scale,rect[1]*scale,rect[2]*scale,rect[3]*scale,x,y,w,h)}
function round(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function pulse(x,y,t){const p=(t%1);ctx.strokeStyle=`rgba(255,255,255,${(1-p)*.85})`;ctx.lineWidth=1.7;ctx.beginPath();ctx.arc(x,y,7+p*22,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#ed49f5';ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fill()}
const scenes=[
 {name:'intent',rect:[17,210,341,295],tap:[.5,.16]},
 {name:'video-content',rect:[16,211,342,290],tap:[.76,.23]},
 {name:'cadence',rect:[18,208,339,290],tap:[.50,.49]},
 {name:'video-landing',rect:[7,136,361,183],tap:[.17,.48]},
 {name:'intent',rect:[17,210,341,295],tap:[.5,.84]},
 {name:'ai-content',rect:[17,220,341,282],tap:[.76,.23]},
 {name:'audience',rect:[17,210,341,289],tap:[.25,.73]},
 {name:'ai-landing',rect:[11,102,353,245],tap:[.50,.47]},
 {name:'intent',rect:[17,210,341,295],tap:[.5,.50]},
 {name:'photo-content',rect:[17,210,341,282],tap:[.25,.23]},
 {name:'photo-landing',rect:[10,352,352,290],tap:[.17,.16]}
];
function draw(now){raf=0;if(document.hidden||(!dirty&&!playing))return;if(!dirty&&now-lastFrame<33){wake();return}dirty=false;lastFrame=now;const dpr=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#111';ctx.fillRect(0,0,w,h);const t=(time+(playing&&!document.hidden?(now-at)/1000:0))%44,index=Math.floor(t/4),local=t%4,s=scenes[index];const fit=Math.min(w*.88/s.rect[2],h*.83/s.rect[3]),dw=s.rect[2]*fit,dh=s.rect[3]*fit,x=(w-dw)/2,y=(h-dh)/2;const enter=ease(local/.42);ctx.save();ctx.translate((1-enter)*w*.12,0);crop(s.name,s.rect,x,y,dw,dh);if(local>1.4&&local<3.5){const tx=x+dw*s.tap[0],ty=y+dh*s.tap[1];pulse(tx,ty,local-1.4);if(local>1.8&&s.name.endsWith('-content')){const col=s.tap[0]>.5?1:0;const bx=21+174*col,by=s.name==='ai-content'?227:216;ctx.strokeStyle='#ec49f2';ctx.lineWidth=1.5;round(x+(bx-s.rect[0])*fit,y+(by-s.rect[1])*fit,161*fit,126*fit,16*fit);ctx.stroke();const cx=x+(bx+142-s.rect[0])*fit,cy=y+(by+19-s.rect[1])*fit;ctx.fillStyle='#ec49f2';ctx.beginPath();ctx.arc(cx,cy,9*fit,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(cx-3*fit,cy);ctx.lineTo(cx-1*fit,cy+2.5*fit);ctx.lineTo(cx+4*fit,cy-3*fit);ctx.stroke()}if(s.name==='intent'||s.name==='cadence'){const row=s.name==='intent'?Math.min(2,Math.floor(s.tap[1]*3)):1;ctx.strokeStyle='#ec49f2';ctx.lineWidth=1.4;round(x+3,y+dh*(row*.342+.03),dw-6,dh*.25,14);ctx.stroke()}}ctx.restore();if(playing)wake()}wake();
