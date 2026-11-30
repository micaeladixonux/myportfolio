import * as THREE from './assets/three.module.js';
import {printedTexture,backTexture,loadImage} from './artwork.js';
import {discs} from './content.js';
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=v=>1-Math.pow(1-clamp(v),3),mix=(a,b,p)=>a+(b-a)*p;
const ringGeometry=(inner,outer)=>{
 const g=new THREE.RingGeometry(inner,outer,220),p=g.attributes.position,uv=g.attributes.uv;
 for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)*.5+.5,p.getY(i)*.5+.5);
 return g;
};
function bevelRing(inner,outer,thickness,bevel=.0015){
 const z=thickness/2,b=Math.min(bevel,(outer-inner)/4,z*.9);
 const points=[[inner+b,-z],[outer-b,-z],[outer,-z+b],[outer,z-b],[outer-b,z],[inner+b,z],[inner,z-b],[inner,-z+b],[inner+b,-z]].map(([r,z])=>new THREE.Vector2(r,z));
 const g=new THREE.LatheGeometry(points,180);g.rotateX(Math.PI/2);return g;
}
function surfaceMaps(radial=false){
 const n=512,c=document.createElement('canvas');c.width=c.height=n;
 const ctx=c.getContext('2d'),data=ctx.createImageData(n,n),height=new Float32Array(n*n);
 let seed=541;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.hypot(x-n/2,y-n/2);height[y*n+x]=radial?Math.sin(r*5.2)*.13+(random()-.5)*.06:(random()-.5)*.3;}
 for(let k=0;k<54;k++){const x0=random()*n,y0=random()*n,len=random()*100,angle=random()*TAU;for(let t=0;t<len;t++){const x=Math.round(x0+Math.cos(angle)*t),y=Math.round(y0+Math.sin(angle)*t);if(x>0&&x<n-1&&y>0&&y<n-1)height[y*n+x]+=.12;}}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=y*n+x,i=k*4,dx=height[y*n+Math.max(0,x-1)]-height[y*n+Math.min(n-1,x+1)],dy=height[Math.max(0,y-1)*n+x]-height[Math.min(n-1,y+1)*n+x];data.data[i]=128+dx*62;data.data[i+1]=128+dy*62;data.data[i+2]=254;data.data[i+3]=255;}
 ctx.putImageData(data,0,0);const normal=new THREE.CanvasTexture(c);normal.wrapS=normal.wrapT=THREE.RepeatWrapping;
 const roughCanvas=document.createElement('canvas');roughCanvas.width=roughCanvas.height=n;const rc=roughCanvas.getContext('2d'),rd=rc.createImageData(n,n);
 for(let k=0;k<n*n;k++){const a=radial?160+height[k]*130:205+height[k]*100;rd.data.set([a,a,a,255],k*4);}rc.putImageData(rd,0,0);
 return {normal,rough:new THREE.CanvasTexture(roughCanvas)};
}
export class DiscScene{
 constructor(container,{onSelect,onOpen,onProgress,reduced=false}={}){
  Object.assign(this,{container,onSelect,onOpen,onProgress,reduced,active:0,position:0,target:0,velocity:0,mode:'gallery',preloading:true,pointerType:'mouse',hover:-1,mobile:false,items:[],pointer:{x:0,y:0},last:0,nextProgress:0,continueProgress:0,drag:null,entry:null,flight:null,dirty:true,lastPaint:'',lastSketch:0});
  this.renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});this.renderer.setClearColor(0xf4f4f4,0);this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=.92;
  this.renderer.domElement.className='disc-canvas';this.renderer.domElement.setAttribute('aria-hidden','true');
  this.sketch=document.createElement('canvas');this.sketch.className='sketch-canvas';this.sketch.setAttribute('aria-hidden','true');this.ctx=this.sketch.getContext('2d');container.append(this.renderer.domElement,this.sketch);
  this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0xf4f4f4);this.camera=new THREE.PerspectiveCamera(40,1,.1,100);this.camera.position.z=4.4;
  this.root=new THREE.Group();this.root.rotation.set(-Math.PI/6,-Math.PI/6,0);this.scene.add(this.root);
  this.scene.add(new THREE.AmbientLight(0xffffff,.25));
  const key=new THREE.DirectionalLight(0xfff9e8,.75);key.position.set(3.5,-8,6);this.scene.add(key);
  const fill=new THREE.DirectionalLight(0xffffff,.3);fill.position.set(-5,-2,4);this.scene.add(fill);
  const rim=new THREE.DirectionalLight(0x499ff5,.75);rim.position.set(0,3,-6);this.scene.add(rim);
  this.raycaster=new THREE.Raycaster();this.ndc=new THREE.Vector2();this.bindEvents();this.resize();
  this.tick=this.tick.bind(this);this.frame=requestAnimationFrame(this.tick);
 }
 async init(){
  await document.fonts.ready;this.onProgress?.(.25);
  const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d');
  const g=ctx.createLinearGradient(0,0,0,512);g.addColorStop(0,'#e9e9eb');g.addColorStop(.4,'#8e9096');g.addColorStop(.7,'#3b3c43');g.addColorStop(1,'#101218');ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);ctx.fillStyle='#ffffff';ctx.fillRect(130,60,280,55);ctx.fillRect(660,60,60,380);ctx.fillRect(850,200,170,40);
  const env=new THREE.CanvasTexture(c);env.mapping=THREE.EquirectangularReflectionMapping;env.colorSpace=THREE.SRGBColorSpace;const pmrem=new THREE.PMREMGenerator(this.renderer);this.scene.environment=pmrem.fromEquirectangular(env).texture;pmrem.dispose();env.dispose();
  let completed=0;const names=['ai-agents-cover.png','agents-system.png','01-curating.png','about-portrait.png'];
  const imgs=await Promise.all(names.map(n=>loadImage(n).then(img=>{this.onProgress?.(.25+(++completed/4)*.6);return img;})));
  const images={cover:imgs[0],system:imgs[1],talk:imgs[2],portrait:imgs[3]},frontSurface=surfaceMaps(),backSurface=surfaceMaps(true),back=backTexture();
  for(let i=0;i<discs.length;i++){
   const group=new THREE.Group(),spin=new THREE.Group();group.add(spin);this.root.add(group);
   const art=printedTexture(i,images,this.renderer);
   const front=new THREE.Mesh(ringGeometry(.24,.974),new THREE.MeshPhysicalMaterial({map:art,normalMap:frontSurface.normal,normalScale:new THREE.Vector2(.23,.23),roughnessMap:frontSurface.rough,roughness:.48,metalness:.35,clearcoat:.8,clearcoatRoughness:.22}));front.position.z=.0053;spin.add(front);
   const reverse=new THREE.Mesh(ringGeometry(.24,.974),new THREE.MeshPhysicalMaterial({color:0xf0f1f7,map:back,envMapIntensity:1.5,normalMap:backSurface.normal,normalScale:new THREE.Vector2(.18,.18),roughnessMap:backSurface.rough,roughness:.27,metalness:1,clearcoat:.34,iridescence:1,iridescenceIOR:1.86,iridescenceThicknessRange:[650,1000]}));reverse.rotation.y=Math.PI;reverse.position.z=-.0053;spin.add(reverse);
   const edge=new THREE.Mesh(bevelRing(.973,1,.01,.002),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.04,metalness:.55,clearcoat:1}));spin.add(edge);
   const hub=new THREE.Mesh(bevelRing(.201,.241,.0105,.001),new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:.68,roughness:.38,ior:2,thickness:.035,metalness:0,clearcoat:.6,envMapIntensity:1.2}));spin.add(hub);
   const matrix=new THREE.Mesh(bevelRing(.174,.201,.009,.0007),new THREE.MeshPhysicalMaterial({color:0xc0c3cf,transmission:.25,roughness:.32,ior:1.8,thickness:.018,metalness:.35,clearcoat:.5}));spin.add(matrix);
   const frost=new THREE.Mesh(bevelRing(.14,.174,.0103,.001),new THREE.MeshPhysicalMaterial({color:0xf2f3f6,transmission:.55,roughness:.5,ior:1.5,thickness:.018,metalness:0,clearcoat:.5}));spin.add(frost);
   const pick=new THREE.Mesh(new THREE.CircleGeometry(1,64),new THREE.MeshBasicMaterial({visible:false,side:THREE.DoubleSide}));pick.userData.index=i;spin.add(pick);
   this.items.push({group,spin,pick,art,flip:0,flipGoal:0,rx:0,ry:0,reset:null,tiltX:0,tiltY:0,shoveX:0,shoveY:0,sketch:0,sketchOn:false,sketchChanged:0});
  }
  this.onProgress?.(1);this.loadStart=performance.now();this.ready=true;this.resize();
 }
 mount(container,mode='gallery',index=this.active){
  this.container=container;container.append(this.renderer.domElement,this.sketch);this.mode=mode;this.preloading=false;this.items.forEach(i=>{i.flip=i.flipGoal=i.rx=i.ry=i.tiltX=i.tiltY=0;i.reset=null;});this.active=index;this.target=index;this.position=index;this.velocity=0;this.hover=-1;this.flight=null;this.entry=null;this.scene.background=mode==='gallery'?new THREE.Color(0xf4f4f4):null;this.dirty=true;this.resize();
 }
 enter(initial=false){this.entry={initial,start:performance.now(),duration:this.reduced?0:initial?1550:1050};this.dirty=true;}
 select(index){const n=clamp(Math.round(index),0,3);if(n===this.target&&n===this.active)return;this.active=n;this.target=n;this.velocity=0;if(this.reduced)this.position=n;this.items.forEach(i=>this.resetDisc(i));this.onSelect?.(n);this.dirty=true;}
 flip(){const i=this.items[this.active];if(!i)return;i.flipGoal+=Math.PI;i.flipStart=i.flip;i.flipTime=performance.now();this.dirty=true;}
 resetDisc(item){if(!item)return;item.reset={start:performance.now(),x:item.rx,y:item.ry};}
 exit(index=this.active){if(this.reduced)return Promise.resolve();if(this.flight)return this.flight.promise;let resolve;const promise=new Promise(r=>resolve=r);this.flight={index,start:performance.now(),resolve,promise};this.hover=-1;this.dirty=true;return promise;}
 resize(){
  const r=this.container.getBoundingClientRect();this.width=Math.max(1,r.width||innerWidth);this.height=Math.max(1,r.height||innerHeight);this.mobile=innerWidth<=991;
  const dpr=Math.min(devicePixelRatio||1,2);this.renderer.setPixelRatio(dpr);this.renderer.setSize(this.width,this.height);this.sketch.width=this.width*dpr;this.sketch.height=this.height*dpr;this.sketch.style.width=`${this.width}px`;this.sketch.style.height=`${this.height}px`;this.ctx.setTransform(dpr,0,0,dpr,0,0);this.camera.aspect=this.width/this.height;this.camera.updateProjectionMatrix();
  const half=Math.tan(Math.PI/9)*this.width/this.height;this.baseScale=this.mobile?Math.min(.6*4.4*Math.tan(Math.PI/9)/1.5,half*4.4/(2.2-half*.5)):1.08;this.dirty=true;
 }
 hit(e){if(!this.ready)return -1;const r=this.renderer.domElement.getBoundingClientRect();this.ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);this.raycaster.setFromCamera(this.ndc,this.camera);const hit=this.raycaster.intersectObjects(this.items.filter(i=>i.group.visible).map(i=>i.pick));return hit.length?hit[0].object.userData.index:-1;}
 bindEvents(){
  const c=this.renderer.domElement;
  // Layout width does not tell us whether the visitor has a mouse.
  c.addEventListener('pointerenter',e=>{this.pointerType=e.pointerType;this.hover=this.hit(e);this.dirty=true;});
  c.addEventListener('pointerdown',e=>{
   if(e.button!==0||this.flight)return;const hit=this.hit(e),item=this.items[hit];
   this.drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,x:e.clientX,y:e.clientY,time:performance.now(),last:performance.now(),position:this.position,touch:e.pointerType!=='mouse',hit,mode:this.mode==='next'?'disc':e.pointerType!=='mouse'?'pending':hit===this.active?'disc':'gallery',moved:false,rx:item?.rx||0,ry:item?.ry||0,inertia:0};
   if(item)item.reset=null;this.velocity=0;c.setPointerCapture(e.pointerId);c.style.cursor='grabbing';
  });
  c.addEventListener('pointermove',e=>{
   this.pointerType=e.pointerType;const now=performance.now(),d=this.drag,dx=d?e.clientX-d.startX:0,dy=d?e.clientY-d.startY:0;
   const r=c.getBoundingClientRect();this.pointer={x:(e.clientX-r.left)/r.width*2-1,y:(e.clientY-r.top)/r.height*2-1};
   if(d){
    if(Math.hypot(dx,dy)<5&&!d.moved)return;d.moved=true;
    if(d.mode==='pending')d.mode=Math.abs(dx)>Math.abs(dy)||d.hit!==this.active?'gallery':'disc';
    if(d.mode==='disc'&&this.items[d.hit]){const i=this.items[d.hit];i.rx=clamp(d.rx+dy*.004275,-Math.PI,Math.PI);i.ry=clamp(d.ry+dx*.004275,-Math.PI,Math.PI);this.hover=d.hit;}
    else{const span=this.mobile?this.width*.65:this.width/5.7;this.position=clamp(d.position-dx/span,-.2,3.2);d.inertia=mix(d.inertia,-(e.clientX-d.x)/span/Math.max(1,now-d.last)*16.67,.32);const n=clamp(Math.round(this.position),0,3);if(n!==this.active){this.active=n;this.onSelect?.(n);}}
    d.x=e.clientX;d.y=e.clientY;d.last=now;
   }else{const hit=this.hit(e);if(hit===this.active&&this.lastPointer){const elapsed=Math.max(8,now-this.lastPointer.time),speed=Math.hypot(e.clientX-this.lastPointer.x,e.clientY-this.lastPointer.y)/elapsed;if(speed>1.2){const item=this.items[hit];item.shoveX=clamp((e.clientY-this.lastPointer.y)*.0008,-.05,.05);item.shoveY=clamp((e.clientX-this.lastPointer.x)*.0008,-.05,.05);}}this.lastPointer={x:e.clientX,y:e.clientY,time:now};this.hover=hit;c.style.cursor=hit>=0?'pointer':'grab';}
   this.dirty=true;
  });
  c.addEventListener('pointerup',e=>{
   const d=this.drag;if(!d)return;this.drag=null;c.releasePointerCapture(e.pointerId);c.style.cursor='grab';
   if(!d.moved&&d.hit<0)return;
   if(!d.moved&&d.hit>=0){if(this.mode==='next'||d.hit===this.active)this.onOpen?.(d.hit);else this.select(d.hit);}
   else if(d.mode==='disc')this.resetDisc(this.items[d.hit]);
   else{const flick=Math.abs(d.inertia)>.035,dir=Math.sign(d.inertia);const goal=flick&&d.touch?Math.round(d.position)+dir:Math.round(this.position+d.inertia*2);this.target=clamp(goal,0,3);this.active=this.target;this.velocity=clamp(d.inertia*15,-5,5);this.onSelect?.(this.active);}
   this.dirty=true;
  });
  c.addEventListener('pointercancel',()=>{if(this.drag?.hit>=0)this.resetDisc(this.items[this.drag.hit]);this.drag=null;this.target=clamp(Math.round(this.position),0,3);this.dirty=true;});
  c.addEventListener('pointerleave',()=>{if(!this.drag)this.hover=-1;this.lastPointer=null;this.dirty=true;});
 }
 tick(time){
  this.frame=requestAnimationFrame(this.tick);const dt=Math.min((time-this.last)/1000||.016,.04);this.last=time;if(!this.ready||document.hidden)return;
  const rect=this.container.getBoundingClientRect();if(this.mode==='next'&&(rect.bottom<0||rect.top>innerHeight)){if(this.flight){const end=this.flight;this.flight=null;end.resolve();}return;}
  const entering=this.entry&&!this.reduced?clamp((time-this.entry.start)/this.entry.duration):1;
  const flying=this.flight?clamp((time-this.flight.start)/(this.mode==='next'?480:1080)):0;
  if(!this.drag||this.drag.mode!=='gallery'){
   this.velocity+=(this.target-this.position)*90.25*dt;this.velocity*=Math.exp(-12*dt);this.position+=this.velocity*dt;if(Math.abs(this.target-this.position)<.0001&&Math.abs(this.velocity)<.001){this.position=this.target;this.velocity=0;}
  }
  this.root.rotation.set(-Math.PI/6,-Math.PI/6,0);this.root.scale.setScalar(this.baseScale);this.root.position.set(0,0,0);
  let animated=false;
  for(let n=0;n<this.items.length;n++){
   const i=this.items[n],offset=n-this.position,a=offset*.35,abs=Math.abs(offset);i.group.visible=(this.mode==='gallery'&&!this.preloading)||n===this.active;if(!i.group.visible)continue;
   if(this.mode==='gallery'){
    if(this.mobile){const p=new THREE.Vector3(offset*2.2,-Math.min(abs,2.5),-Math.min(abs,2.5)*.5).applyQuaternion(this.root.quaternion.clone().invert());i.group.position.copy(p);i.group.position.y+=n===this.active?.06:0;i.group.rotation.set(0,clamp(-offset,0,1)*Math.PI/3,0);i.group.scale.setScalar(n===this.active?1.5:Math.max(.6,1-abs*.4));}
    else{i.group.position.set(Math.sin(a)*5.52,n===this.active?.06:0,-Math.cos(a)*2.4+2.4);i.group.rotation.set(0,-a,clamp(-this.velocity*.018,-.1,.1));i.group.scale.setScalar(Math.max(.8,1-abs*.12));}
    if(this.preloading){const q=this.reduced?1:ease(clamp((time-this.loadStart)/1000));i.group.scale.multiplyScalar(mix(.03,.8,q));i.group.position.y-=3*(1-q);i.group.rotation.y-=Math.PI/2*(1-q);i.group.rotation.z+=1.1*(1-q);animated=true;}
    if(entering<1){const p=ease(clamp((entering-(n===this.active?0:.2+Math.min(abs,3)*.08))/(n===this.active?.8:.6)));if(this.entry.initial&&n===this.active){i.group.scale.multiplyScalar(mix(.8,1,p));}else{i.group.scale.multiplyScalar(n===this.active?mix(.05,1,p):p);i.group.position.z-=2.2*(1-p);i.group.position.y-=n===this.active?3*(1-p):.3*(1-p);i.group.rotation.y-=Math.PI/2*(1-p);i.group.rotation.z+=1.1*(1-p)**2;}animated=true;}
    if(this.flight){const p=clamp((time-this.flight.start)/1080);if(n===this.flight.index){let scale=1;if(p<.111)scale=mix(1,.94,p/.111);else if(p<.259)scale=mix(.94,1.015,ease((p-.111)/.148));else scale=1.015*(1-Math.pow((p-.259)/.741,2));i.group.scale.multiplyScalar(Math.max(.001,scale));i.group.rotation.y+=Math.PI/2*clamp((p-.259)/.741);i.group.position.z-=.55*Math.sin(Math.min(p/.259,1)*Math.PI);}else{const q=ease(clamp((p-.05-abs*.05)/.55));i.group.scale.multiplyScalar(1-q);i.group.position.z-=2.2*q;}animated=true;}
   }else{
    const p=clamp(this.nextProgress),rise=ease(clamp((p-.26)/.71));this.root.rotation.set(mix(-.907,-Math.PI/6,rise),mix(.174,this.mobile?-.244:-Math.PI/6,rise),0);this.root.scale.setScalar(this.mobile?this.baseScale*1.9:.95);this.root.position.y=mix(-2.2,-.9,rise);i.group.position.set(0,0,0);i.group.rotation.set(0,0,this.reduced?0:-time*.00014-this.nextProgress*.6);i.group.scale.setScalar(1);if(this.flight){const q=ease(flying);this.root.position.y+=q*1.25;i.group.scale.multiplyScalar(1-q*.98);i.group.rotation.z-=q*4;i.group.rotation.y+=q*Math.PI/2;}animated=!this.reduced;
   }
   if(i.reset){const p=this.reduced?1:clamp((time-i.reset.start)/1200);i.rx=i.reset.x*(1-ease(p));i.ry=i.reset.y*(1-ease(p));if(p===1)i.reset=null;else animated=true;}
   if(Math.abs(i.flip-i.flipGoal)>.0001){const p=this.reduced?1:clamp((time-i.flipTime)/750),smooth=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;i.flip=mix(i.flipStart,i.flipGoal,smooth);animated=true;}
   const hovered=n===this.hover&&(!this.drag||this.drag.mode==='disc'),tx=hovered?-.21*this.pointer.y:0,ty=hovered?.21*this.pointer.x:0;
   i.tiltX=mix(i.tiltX,tx,1-Math.exp(-10*dt));i.tiltY=mix(i.tiltY,ty,1-Math.exp(-10*dt));
   i.shoveX*=Math.exp(-6*dt);i.shoveY*=Math.exp(-6*dt);i.spin.rotation.set(i.rx+i.tiltX+i.shoveX,i.ry+i.flip+i.tiltY+i.shoveY,0);
   const sketchOn=this.pointerType!=='touch'&&n===this.active&&hovered&&!this.flight&&!this.preloading;if(sketchOn!==i.sketchOn){i.sketchOn=sketchOn;i.sketchChanged=time;}const step=Math.min(3,Math.floor((time-i.sketchChanged)/100));i.sketch=this.reduced?(sketchOn?1:0):(sketchOn?[.3,.5,.72,1]:[.72,.5,.3,0])[step];
   if(i.sketch>.01||Math.abs(i.tiltX-tx)>.0001||Math.abs(i.tiltY-ty)>.0001)animated=true;
  }
  if(this.entry&&entering===1)this.entry=null;
  const signature=[this.mode,this.position.toFixed(4),this.hover,this.pointer.x.toFixed(3),this.pointer.y.toFixed(3),this.nextProgress.toFixed(3),this.width,this.height].join('|');
  if(animated||this.dirty||signature!==this.lastPaint||this.velocity!==0){this.scene.updateMatrixWorld(true);this.renderer.render(this.scene,this.camera);this.drawSketch(time);this.lastPaint=signature;this.dirty=false;}
  if(this.flight&&flying===1){const end=this.flight;this.flight=null;end.resolve();}
 }
 drawSketch(time){
  const ctx=this.ctx;ctx.clearRect(0,0,this.width,this.height);const item=this.items[this.active];if(!item)return;
  const amount=this.mode==='next'?Math.max(this.continueProgress,item.sketch):item.sketch;if(amount<.02)return;
  const phase=this.reduced?0:Math.floor(time/100),project=(angle,r)=>{const v=new THREE.Vector3(Math.cos(angle)*r,Math.sin(angle)*r,.025).applyMatrix4(item.spin.matrixWorld).project(this.camera);return{x:(v.x+1)*this.width/2,y:(1-v.y)*this.height/2};};
  const centre=project(0,0),edge=project(0,1),radius=Math.hypot(edge.x-centre.x,edge.y-centre.y);
  ctx.strokeStyle='#060606';ctx.lineCap='round';
  // Two independent, broken strokes. Resample at 10 fps, with smooth
  // irregularity and a short stepped draw-on/draw-off instead of a full ellipse.
  const random=seed=>{const v=Math.sin(seed*127.1+311.7)*43758.5453;return v-Math.floor(v);};
  for(let loop=0;loop<2;loop++){
   const seed=phase*61+loop*991,start=random(seed)*TAU;
   const sweep=TAU*(this.mode==='next'&&this.continueProgress>0?.96:this.reduced?.68:.68*(.8+random(seed+1)*.4))*amount;
   const jitter=Array.from({length:25},(_,k)=>(random(seed+k*13+2)*2-1)*.028),points=[];
   for(let k=0;k<=72;k++){
    const t=k/72,u=t*24,lo=Math.min(23,Math.floor(u)),f=u-lo,smooth=f*f*(3-2*f),noise=mix(jitter[lo],jitter[lo+1],smooth);
    points.push(project(start+sweep*t,(1.06+loop*.045)*(1+noise)));
   }
   for(let k=1;k<points.length;k++){const t=k/(points.length-1);ctx.lineWidth=Math.max(.2,radius*.012*Math.min(1,Math.min(t,1-t)*14+.15));ctx.beginPath();ctx.moveTo(points[k-1].x,points[k-1].y);ctx.lineTo(points[k].x,points[k].y);ctx.stroke();}
  }
 }
}
