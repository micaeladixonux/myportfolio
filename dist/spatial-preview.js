import * as THREE from './assets/three.module.js';

// Small static glTF reader for the original, uncompressed Sage sample model.
// No camera permission, AR session, generation or network service is started.
export function createSpatialPreview(surface) {
 let renderer, frame=0, playing=false, disposed=false, model, time=0, previous=0, currentStage='';
 const canvas=surface.querySelector('.spatial-canvas'), stage=surface.querySelector('.spatial-stage');
 const detail=surface.querySelector('.spatial-detail'), stepLabel=surface.querySelector('.sage-step');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(32,1,.01,30);
 const geometries=new Set(), materials=new Set(), textures=new Set();
 try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});}catch{return {setPlaying(){},dispose(){}};}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
 scene.add(new THREE.HemisphereLight(0xffffff,0x787264,3));
 const light=new THREE.DirectionalLight(0xfffaf0,4);light.position.set(-3,5,4);scene.add(light);
 const fill=new THREE.DirectionalLight(0xffffff,1.5);fill.position.set(4,2,-3);scene.add(fill);
 camera.zoom=1.35;camera.updateProjectionMatrix();camera.position.set(2.8,1.7,4.3);camera.lookAt(0,.32,0);
 const room=new THREE.Group();scene.add(room);room.visible=false;
 function plane(w,h,color,x,y,z,rx=0,ry=0){const geometry=new THREE.PlaneGeometry(w,h),material=new THREE.MeshStandardMaterial({color,roughness:.95,side:THREE.DoubleSide});geometries.add(geometry);materials.add(material);const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,0);room.add(mesh);return mesh;}
 plane(8,7,0xc9b9a4,0,-.025,1,-Math.PI/2);
 plane(7,3.8,0xe6e0d5,0,1.85,-1.1);
 plane(5,3.8,0xd8d2c6,-2.8,1.85,1.4,0,Math.PI/2);
 plane(1.05,1.5,0xf6f7e9,-1.7,1.55,-1.08);
 plane(.035,1.5,0xc3bcae,-1.7,1.55,-1.06);
 plane(1.05,.035,0xc3bcae,-1.7,1.55,-1.05);
 const shadowGeo=new THREE.CircleGeometry(1.2,48),shadowMat=new THREE.MeshBasicMaterial({color:0x473c32,transparent:true,opacity:.08,depthWrite:false});geometries.add(shadowGeo);materials.add(shadowMat);const shadow=new THREE.Mesh(shadowGeo,shadowMat);shadow.rotation.x=-Math.PI/2;shadow.position.set(0,-.015,0);shadow.scale.set(1,.48,1);room.add(shadow);
 function updateFlow(){
  const t=reduced?6:time%26;
  const phase=t<4.5?'conversation':t<10?'preview':t<13?'scan':t<19?'placement':'return';
  if(phase!==currentStage){currentStage=phase;detail.dataset.stage=phase;stepLabel.textContent={conversation:'Find your piece',preview:'Explore in 3D',scan:'Find a surface',placement:'In your room',return:'Keep the conversation'}[phase];}
  const inRoom=phase==='scan'||phase==='placement';room.visible=inRoom;
  const targetZoom=inRoom?1:1.35;camera.zoom+=(targetZoom-camera.zoom)*.05;camera.position.lerp(new THREE.Vector3(inRoom?3.4:2.8,inRoom?2.2:1.7,inRoom?4.8:4.3),.05);camera.lookAt(0,.32,0);camera.updateProjectionMatrix();
  if(model){model.visible=phase!=='scan';model.rotation.y=phase==='preview'?Math.sin((t-4.5)*.6)*.6:Math.sin(t*.35)*.08;}
 }
 function resize(){if(disposed)return;const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();render();}
 function render(){if(!disposed)renderer.render(scene,camera);}
 function tick(now){frame=0;if(!playing||disposed)return;time+=Math.min(48,previous?now-previous:16)/1000;previous=now;updateFlow();render();frame=requestAnimationFrame(tick);}
 updateFlow();
 const observer=new ResizeObserver(resize);observer.observe(stage);resize();
 fetch('./assets/agents/spatial/sofa.glb').then(r=>{if(!r.ok)throw new Error('Model unavailable');return r.arrayBuffer();}).then(async buffer=>{
  if(disposed)return;
  const view=new DataView(buffer),jsonLength=view.getUint32(12,true),gltf=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,jsonLength))),binOffset=28+jsonLength;
  const component={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},size={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
  function accessor(id){const a=gltf.accessors[id],b=gltf.bufferViews[a.bufferView],T=component[a.componentType],n=size[a.type],offset=binOffset+(b.byteOffset||0)+(a.byteOffset||0),stride=b.byteStride||n*T.BYTES_PER_ELEMENT;if(stride!==n*T.BYTES_PER_ELEMENT)throw new Error('Unsupported sample stride');return new THREE.BufferAttribute(new T(buffer,offset,a.count*n),n,!!a.normalized);}
  const maps=await Promise.all((gltf.images||[]).map(async im=>{const b=gltf.bufferViews[im.bufferView],blob=new Blob([new Uint8Array(buffer,binOffset+(b.byteOffset||0),b.byteLength)],{type:im.mimeType});const bitmap=await createImageBitmap(blob,{imageOrientation:'flipY'});if(disposed){bitmap.close();return null;}const texture=new THREE.Texture(bitmap);texture.colorSpace=THREE.SRGBColorSpace;texture.flipY=false;texture.needsUpdate=true;textures.add(texture);return texture;}));
  if(disposed)return;
  const mats=(gltf.materials||[]).map(m=>{const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1];const mat=new THREE.MeshStandardMaterial({color:new THREE.Color(c[0],c[1],c[2]),roughness:p.roughnessFactor??.8,metalness:p.metallicFactor??0,map:p.baseColorTexture?maps[gltf.textures[p.baseColorTexture.index].source]:null,side:m.doubleSided?THREE.DoubleSide:THREE.FrontSide});materials.add(mat);return mat;});
  const nodes=gltf.nodes.map(node=>{const group=new THREE.Group();if(node.mesh!==undefined)gltf.meshes[node.mesh].primitives.forEach(p=>{const geometry=new THREE.BufferGeometry();geometries.add(geometry);Object.entries(p.attributes).forEach(([key,id])=>{const name={POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',COLOR_0:'color'}[key];if(name)geometry.setAttribute(name,accessor(id));});if(p.indices!==undefined)geometry.setIndex(accessor(p.indices));if(!geometry.attributes.normal)geometry.computeVertexNormals();group.add(new THREE.Mesh(geometry,mats[p.material]));});if(node.matrix)group.applyMatrix4(new THREE.Matrix4().fromArray(node.matrix));else{if(node.translation)group.position.fromArray(node.translation);if(node.rotation)group.quaternion.fromArray(node.rotation);if(node.scale)group.scale.fromArray(node.scale);}return group;});
  gltf.nodes.forEach((n,i)=>(n.children||[]).forEach(child=>nodes[i].add(nodes[child])));
  model=new THREE.Group();(gltf.scenes[gltf.scene||0].nodes||[]).forEach(i=>model.add(nodes[i]));
  const bounds=new THREE.Box3().setFromObject(model),center=bounds.getCenter(new THREE.Vector3());model.position.set(-center.x,-bounds.min.y,-center.z);scene.add(model);surface.classList.add('spatial-loaded');updateFlow();resize();
 }).catch(()=>{/* The original poster remains available if WebGL/model loading fails. */});
 return {setPlaying(value){if(disposed||playing===value)return;playing=value;previous=0;if(value&&!frame)frame=requestAnimationFrame(tick);else if(!value){cancelAnimationFrame(frame);frame=0;render();}},dispose(){disposed=true;playing=false;cancelAnimationFrame(frame);observer.disconnect();geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>{t.image?.close?.();t.dispose();});renderer.dispose();renderer.forceContextLoss();}};
}
