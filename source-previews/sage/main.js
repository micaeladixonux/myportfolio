import * as THREE from '/Users/micaeladixon/Documents/AI Agents/sites/sage-room-mobile-test-20261118/node_modules/three/build/three.module.js';
import {GLTFLoader} from '/Users/micaeladixon/Documents/AI Agents/sites/sage-room-mobile-test-20261118/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
// Editorial AR illustration: original UI and sofa asset, staged in a room image.
// No camera access, WebXR tracking, account connection or invented platform controls.
const stage=document.querySelector('#stage'),product=document.querySelector('#product'),photo=document.querySelector('#photo'),modelCanvas=document.querySelector('#model'),room=document.querySelector('#room'),instructions=document.querySelector('#instructions'),reticle=document.querySelector('#reticle');
const base='../../assets/work-originals/';
const ease=v=>1-Math.pow(1-Math.max(0,Math.min(1,v)),3),step=(t,a,b)=>ease((t-a)/(b-a));
const image=src=>new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i);i.src=base+src});
const [ui,roomImage]=await Promise.all([image('sage-dark-chat.png'),image('sage-room-source.png')]);
for(const c of [product,photo]){c.width=1040;c.height=720;c.getContext('2d').scale(2,2);}
const pg=product.getContext('2d'),bg=photo.getContext('2d');
bg.drawImage(roomImage,0,420,624,432,0,0,520,360);
const renderer=new THREE.WebGLRenderer({canvas:modelCanvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(520,360,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(39,520/360,.1,30);camera.position.set(.15,1.52,4.6);camera.lookAt(0,.56,0);
scene.add(new THREE.HemisphereLight(0xfff8e8,0x7d7161,2));const sun=new THREE.DirectionalLight(0xfff1d6,3);sun.position.set(-3,5,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:20});sun.shadow.bias=-.001;sun.shadow.normalBias=.015;sun.shadow.radius=4;scene.add(sun);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(15,15),new THREE.ShadowMaterial({opacity:.24}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const gltf=await new GLTFLoader().loadAsync(base+'sage-sofa.glb');const sofa=gltf.scene;const bounds=new THREE.Box3().setFromObject(sofa),size=bounds.getSize(new THREE.Vector3());const normalise=2.12/size.x;sofa.scale.setScalar(normalise);bounds.setFromObject(sofa);const center=bounds.getCenter(new THREE.Vector3());sofa.position.set(-center.x,-bounds.min.y,-center.z);const placement=new THREE.Group();placement.add(sofa);scene.add(placement);sofa.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
let lastTime=0,playing=false,raf=0,lastFrame=0;
function draw(time){lastTime=time;const t=time%14;document.body.dataset.motionTime=t.toFixed(2);pg.fillStyle='#111';pg.fillRect(0,0,520,360);
 // Keep the product image, typography and room CTA as original pixels.
 const intro=step(t,0,.5);pg.globalAlpha=intro;pg.drawImage(ui,40,359,305,172,76,18+10*(1-intro),368,207.5);pg.drawImage(ui,40,587,310,104,76,234,368,123.5);pg.globalAlpha=1;
 const roomIn=step(t,3.4,4.2),out=step(t,13.2,14);room.style.opacity=String(roomIn*(1-out));
 const placed=step(t,5.4,6.2);placement.visible=placed>0;placement.scale.setScalar(.94+.06*placed);placement.position.y=.13*(1-placed);placement.position.x=-.06+.19*step(t,8,9.5)-.08*step(t,11,12);placement.rotation.y=.1-.24*step(t,9.4,11.1);floor.visible=placement.visible;
 sofa.traverse(o=>{if(o.isMesh){const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{m.transparent=placed<1;m.opacity=placed;});}});
 reticle.style.opacity=String(step(t,4,4.5)*(1-step(t,5.4,6.1))*.8);reticle.style.transform=`scale(${1+.08*Math.sin(t*2.2)})`;
 instructions.style.opacity=String(step(t,6.3,6.8)*(1-out));renderer.render(scene,camera);
}
function resize(){const scale=Math.max(innerWidth/520,innerHeight/360);stage.style.transform=`translate(${(innerWidth-520*scale)/2}px,${(innerHeight-360*scale)/2}px) scale(${scale})`;draw(lastTime)}
function tick(now){raf=0;if(!playing)return;const dt=lastFrame?Math.min((now-lastFrame)/1000,.05):0;lastFrame=now;draw(lastTime+dt);raf=requestAnimationFrame(tick)}
addEventListener('message',event=>{if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='portfolio-motion')return;lastTime=event.data.time;playing=event.data.playing;draw(lastTime);if(playing&&!raf){lastFrame=0;raf=requestAnimationFrame(tick)}else if(!playing){cancelAnimationFrame(raf);raf=0;}});
addEventListener('resize',resize);addEventListener('pagehide',()=>{playing=false;cancelAnimationFrame(raf);renderer.dispose();scene.traverse(o=>{o.geometry?.dispose();const mats=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];mats.forEach(m=>{m.map?.dispose();m.dispose()})});});resize();
