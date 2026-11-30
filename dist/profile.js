// The photo stays registered to a fixed grid. Individual ink pixels respond to
// a small local pointer field, then spring back to their exact starting points.
export function createProfilePortrait(surface, canvas, reducedMotion) {
 if (!surface || !canvas) return () => {};
 const ctx=canvas.getContext('2d'); if(!ctx)return()=>{};
 const bayer=[0,48,12,60,3,51,15,63,32,16,44,28,35,19,47,31,8,56,4,52,11,59,7,55,40,24,36,20,43,27,39,23,2,50,14,62,1,49,13,61,34,18,46,30,33,17,45,29,10,58,6,54,9,57,5,53,42,26,38,22,41,25,37,21];
 let points=[],width=0,height=0,frame=0,closed=false,last=0,photo=null;
 let pointer={x:-1000,y:-1000,active:false};
 function rebuild(){
  if(!photo||closed)return;
  const r=canvas.getBoundingClientRect();width=r.width;height=r.height;
  const dpr=Math.min(devicePixelRatio,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const step=2.05,w=Math.ceil(width/step),h=Math.ceil(height/step),sample=document.createElement('canvas');sample.width=w;sample.height=h;
  const c=sample.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';c.fillRect(0,0,w,h);
  const scale=Math.min(w/photo.width,h/photo.height),sw=photo.width*scale,sh=photo.height*scale;
  c.save();c.translate((w-sw)/2,(h-sh)/2);c.scale(sw,sh);c.beginPath();c.moveTo(0,.83);c.quadraticCurveTo(.06,.78,.15,.76);c.quadraticCurveTo(.12,.64,.16,.45);c.quadraticCurveTo(.18,.13,.4,.07);c.quadraticCurveTo(.64,.02,.78,.28);c.quadraticCurveTo(.82,.5,.91,.72);c.quadraticCurveTo(.98,.77,1,.83);c.lineTo(1,1);c.lineTo(0,1);c.closePath();c.clip();c.drawImage(photo,0,0,1,1);c.restore();
  const data=c.getImageData(0,0,w,h).data;points=[];
  for(let py=0;py<h;py++)for(let px=0;px<w;px++){
   const i=(py*w+px)*4,light=(data[i]*.2126+data[i+1]*.7152+data[i+2]*.0722)/255;
   const bottom=Math.max(0,Math.min(1,(h*.97-py)/(h*.20))),edge=Math.max(0,Math.min(1,px/6,(w-px)/6));
   const ink=Math.max(0,Math.min(.98,(1-light)*1.48-.08))*bottom*edge;
   if(ink>(bayer[(py%8)*8+px%8]+.5)/64)points.push({x:px*step,y:py*step,dx:0,dy:0,vx:0,vy:0,size:1.93});
  }
  canvas.parentElement.classList.add('portrait-ready');draw();
 }
 function draw(){ctx.clearRect(0,0,width,height);ctx.fillStyle='#242824';for(const p of points)ctx.fillRect(p.x+p.dx,p.y+p.dy,p.size,p.size);}
 function tick(now){
  frame=0;if(closed)return;const dt=Math.min(2,(now-(last||now-16))/16.67);last=now;let energy=0;
  for(const p of points){
   let tx=0,ty=0;
   if(pointer.active&&!reducedMotion.matches){const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy),radius=80;if(d<radius){const f=Math.sin(d/radius*Math.PI)*2.2;tx=(dx/(d||1))*f;ty=(dy/(d||1))*f;}}
   p.vx=(p.vx+(tx-p.dx)*.095*dt)*Math.pow(.72,dt);p.vy=(p.vy+(ty-p.dy)*.095*dt)*Math.pow(.72,dt);p.dx+=p.vx*dt;p.dy+=p.vy*dt;
   energy+=Math.abs(p.vx)+Math.abs(p.vy)+Math.abs(tx-p.dx)+Math.abs(ty-p.dy);
  }
  draw();if(energy>.06)frame=requestAnimationFrame(tick);else last=0;
 }
 function wake(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);}
 function move(e){if(reducedMotion.matches||e.pointerType==='touch')return;const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top,active:true};wake();}
 function reset(){pointer.active=false;wake();}
 function preference(){pointer.active=false;points.forEach(p=>{p.dx=p.dy=p.vx=p.vy=0;});draw();}
 function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;preference();}else wake();}
 canvas.addEventListener('pointermove',move,{passive:true});canvas.addEventListener('pointerleave',reset);reducedMotion.addEventListener('change',preference);document.addEventListener('visibilitychange',visibility);
 const observer=new ResizeObserver(rebuild);observer.observe(canvas);
 const image=new Image();image.onload=()=>{photo=image;rebuild();};image.src='./assets/micaela-portrait.png';
 return()=>{closed=true;cancelAnimationFrame(frame);observer.disconnect();canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',reset);reducedMotion.removeEventListener('change',preference);document.removeEventListener('visibilitychange',visibility);};
}
