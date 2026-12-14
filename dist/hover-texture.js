// A cached halftone print with a smoothly interpolated, fading cursor mask.
// The brush is clipped to the home perimeter. Interactive controls stay clear.
export function createHoverTexture(surface, canvas, reducedMotion) {
  const context=canvas.getContext('2d');
  if(!context)return;
  const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
  const artwork=document.createElement('canvas'),art=artwork.getContext('2d');
  const mask=document.createElement('canvas'),ink=mask.getContext('2d');
  const brush=document.createElement('canvas');brush.width=256;brush.height=256;
  const brushContext=brush.getContext('2d'),gradient=brushContext.createRadialGradient(128,128,8,128,128,128);
  gradient.addColorStop(0,'rgba(0,0,0,.42)');gradient.addColorStop(.4,'rgba(0,0,0,.30)');gradient.addColorStop(1,'rgba(0,0,0,0)');
  brushContext.fillStyle=gradient;brushContext.fillRect(0,0,256,256);
  let width=0,height=0,frame=0,previousTime=0,lastMove=0,lastInk=0,inside=false,point=null,target=null,images=[],enabled=true,loaded=false;
  const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const load=src=>new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=src;});
  function loadArtwork(){if(loaded||!finePointer.matches||reducedMotion.matches)return;loaded=true;Promise.all([load('./assets/01-curating.png'),load('./assets/agents-system.png')]).then(result=>{images=result;buildArtwork();});}
  function printImage(img,crop,x,y,w,h,opacity){
    if(!img)return;
    const step=2.1,sw=Math.ceil(w/step),sh=Math.ceil(h/step),sample=document.createElement('canvas');
    sample.width=sw;sample.height=sh;const c=sample.getContext('2d',{willReadFrequently:true});
    c.drawImage(img,...crop,0,0,sw,sh);const pixels=c.getImageData(0,0,sw,sh).data;
    art.fillStyle='#545458';
    for(let py=0;py<sh;py++)for(let px=0;px<sw;px++){
      const i=(py*sw+px)*4,light=(pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722)/255;
      if(Math.min(.8,(1-light)*.9)>(bayer[(py%4)*4+px%4]+.5)/16){
        const edge=Math.max(0,Math.min(1,px/15,(sw-1-px)/15,py/15,(sh-1-py)/15));
        art.globalAlpha=opacity*edge;art.fillRect(x+px*step,y+py*step,1.45,1.45);
      }
    }
    art.globalAlpha=1;
  }
  function buildArtwork(){
    if(!width)return;art.clearRect(0,0,width,height);
    const band=Math.min(85,width*.11);
    art.fillStyle='#636366';
    for(let y=0;y<height;y+=3)for(let x=0;x<width;x+=3){
      const edge=Math.min(x,y,width-x,height-y);
      if(edge>band)continue;
      const density=(1-edge/band)*(.25+.3*(.5+.5*Math.sin(x*.015+y*.027)));
      const noise=((x*73+y*159)%251)/251;
      if(noise<density){art.globalAlpha=.45;art.fillRect(x,y,1.4,1.4);}
    }
    art.globalAlpha=1;
    const size=Math.min(380,width*.35);
    printImage(images[0],[1024,1024,512,512],-size*.35,height-size*.8,size,size,.7);
    printImage(images[1],[1110,80,1220,1000],width-size*.65,-size*.2,size,size,.65);
  }
  function clear(){
    cancelAnimationFrame(frame);frame=0;point=null;target=null;inside=false;previousTime=0;
    ink.clearRect(0,0,width,height);context.clearRect(0,0,width,height);
  }
  function resize(){
    if(!finePointer.matches||reducedMotion.matches){clear();return;}
    const rect=surface.getBoundingClientRect();width=Math.round(rect.width);height=Math.round(rect.height);
    [canvas,mask,artwork].forEach(c=>{c.width=width;c.height=height;});clear();buildArtwork();
  }
  function wake(){if(enabled&&!document.hidden&&!frame)frame=requestAnimationFrame(draw);}
  function draw(now){
    frame=0;
    if(!enabled||document.hidden||reducedMotion.matches||!finePointer.matches){clear();return;}
    const dt=Math.min(64,previousTime?now-previousTime:16);previousTime=now;
    ink.globalCompositeOperation='destination-out';ink.fillStyle='rgba(0,0,0,'+(1-Math.exp(-dt/270))+')';ink.fillRect(0,0,width,height);
    ink.globalCompositeOperation='source-over';
    if(inside&&target&&now-lastMove<110){
      const from=point||target,blend=1-Math.exp(-dt/32);
      const next={x:from.x+(target.x-from.x)*blend,y:from.y+(target.y-from.y)*blend};
      const distance=Math.hypot(next.x-from.x,next.y-from.y),steps=Math.max(1,Math.ceil(distance/7));
      for(let i=1;i<=steps;i++){const t=i/steps;ink.drawImage(brush,from.x+(next.x-from.x)*t-115,from.y+(next.y-from.y)*t-115,230,230);}
      point=next;lastInk=now;
    }
    context.clearRect(0,0,width,height);context.globalCompositeOperation='source-over';context.drawImage(artwork,0,0);
    context.globalCompositeOperation='destination-in';context.drawImage(mask,0,0);
    // Remove the middle of the surface after compositing, so no trail can
    // pass under the headline, printer or navigation, regardless of speed.
    const edge=Math.min(76,width*.12);
    context.globalCompositeOperation='destination-out';context.fillStyle='#000';context.beginPath();context.roundRect(edge,edge,width-edge*2,height-edge*2,30);context.fill();
    const outer=surface.getBoundingClientRect();
    surface.querySelectorAll('.home-identity,.section-menu,#clear-prints,.hero-aside').forEach(el=>{const r=el.getBoundingClientRect();context.clearRect(r.left-outer.left-8,r.top-outer.top-8,r.width+16,r.height+16);});
    context.globalCompositeOperation='source-over';
    if(now-lastInk<1600)wake();else{context.clearRect(0,0,width,height);previousTime=0;point=null;}
  }
  surface.addEventListener('pointermove',event=>{
    if(!enabled||!finePointer.matches||reducedMotion.matches||event.pointerType==='touch'||document.querySelector('dialog[open]'))return;
    const r=surface.getBoundingClientRect();target={x:event.clientX-r.left,y:event.clientY-r.top};
    if(!inside)point=target;inside=true;lastMove=performance.now();wake();
  },{passive:true});
  surface.addEventListener('pointerleave',()=>{inside=false;point=null;});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
  function preference(){clear();loadArtwork();resize();}
  reducedMotion.addEventListener('change',preference);
  finePointer.addEventListener('change',preference);
  new ResizeObserver(resize).observe(surface);
  loadArtwork();
  return {setActive(value){enabled=value;if(!value)clear();}};
}
