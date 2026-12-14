import * as THREE from './assets/three.module.js';

export function createPrinter(canvas, reducedMotion) {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, finePointer.matches ? 2 : 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5.7, 5.7, 3.7, -3.7, .1, 100);
  camera.position.set(6, 7.7, 12);
  camera.lookAt(0, 0, .65);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x77777b, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 2.7);
  sun.position.set(-4, 8, 5);
  sun.castShadow = true;
  const shadowSize = finePointer.matches ? 2048 : 1024;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: .5, far: 25 });
  sun.shadow.bias = -.0007;
  sun.shadow.normalBias = .035;
  sun.shadow.radius = 5; sun.shadow.blurSamples = finePointer.matches ? 12 : 6;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xf5f5f7, 1.3);
  fill.position.set(4, 2, -4);
  scene.add(fill);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .16 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -.73; ground.receiveShadow = true; scene.add(ground);
  const printer = new THREE.Group();
  printer.rotation.y = -.12;
  scene.add(printer);
  const plastic = new THREE.MeshStandardMaterial({ color: 0xe8ddc9, roughness: .64, metalness: .03 });
  const lightPlastic = new THREE.MeshStandardMaterial({ color: 0xfff3dc, roughness: .5, metalness: .025 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x242426, roughness: .85 });
  const seam = new THREE.MeshStandardMaterial({ color: 0x9b9383, roughness: .8 });
  function roundedBox(w, h, d, radius, material, x = 0, y = 0, z = 0) {
    const r = Math.min(radius, w / 2, h / 2), s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const bevel = Math.min(.07, d / 4);
    const geometry = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bevel, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: bevel, bevelThickness: bevel, curveSegments: 12 });
    geometry.translate(0, 0, -d / 2 + bevel);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; printer.add(mesh); return mesh;
  }
  roundedBox(4.65, 1.12, 3.1, .34, plastic, 0, .05, 0);
  roundedBox(4.59, .48, 3.04, .22, lightPlastic, 0, .57, 0);
  // The seam, feet and recessed output slot give the small object a believable scale.
  roundedBox(4.55, .025, 2.97, .01, seam, 0, .34, .03);
  [-1.65, 1.65].forEach(x => roundedBox(.55, .12, 2.1, .05, dark, x, -.58, 0));
  roundedBox(3.85, .34, .09, .15, seam, -.15, -.03, 1.58);
  roundedBox(3.62, .18, .075, .07, dark, -.15, -.045, 1.65);
  roundedBox(3.43, .04, .09, .01, lightPlastic, -.15, -.13, 1.71);
  for (let i = 0; i < 7; i++) roundedBox(.55, .035, .03, .01, seam, 1.7, -.11 - i * .065, 1.56);
  // Mechanical button, mounted into the top shell.
  const buttonBase = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .035, 48), seam);
  buttonBase.position.set(1.65, .84, .85); printer.add(buttonBase);
  const button = new THREE.Mesh(new THREE.CylinderGeometry(.205, .205, .075, 48), new THREE.MeshStandardMaterial({ color: 0xe43d48, roughness: .42 }));
  button.position.set(1.65, .89, .85); button.castShadow = true; printer.add(button);
  const ledMaterial = new THREE.MeshStandardMaterial({ color: 0xc7c7cc, emissive: 0xd2d2d7, emissiveIntensity: .5 });
  const led = new THREE.Mesh(new THREE.SphereGeometry(.045, 14, 10), ledMaterial);
  led.position.set(1.18, .89, .85); printer.add(led);
  function topLabel(draw, w, h, x, z) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w);
    const ctx = c.getContext('2d'); draw(ctx, c);
    const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace;
    const label = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: texture, transparent: true, roughness: .9, depthWrite: false }));
    label.rotation.x = -Math.PI / 2; label.position.set(x, .886, z); printer.add(label); return label;
  }
  topLabel((ctx, c) => {
    ctx.fillStyle = '#303033'; ctx.font = 'bold 110px Helvetica'; ctx.fillText('micaela', 0, 120);
    ctx.font = '29px Montreal, sans-serif'; ctx.fillText('LITTLE PRINT STUDIO', 4, 176);
    ctx.fillRect(4, 215, 710, 2); ctx.font = '23px Montreal, sans-serif'; ctx.fillText('A LITTLE AI. A LOT OF HUMANITY.', 4, 259);
  }, 2.2, .64, -.8, -.46);
  topLabel((ctx, c) => {
    ctx.fillStyle = '#28282a'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#e5e5ea'; ctx.font = '65px Montreal, sans-serif'; ctx.fillText('READY TO PRINT', 35, 91);
    ctx.fillStyle = '#8e8e93'; for (let i = 0; i < 24; i++) ctx.fillRect(35 + i * 37, 125, 24, 8);
  }, 1.6, .29, -.83, .8);
  topLabel((ctx) => { ctx.fillStyle = '#6e6e73'; ctx.font = '60px Montreal, sans-serif'; ctx.fillText('MD—01', 15, 80); }, .7, .15, 1.45, -.9);

  const paperGeometry = new THREE.PlaneGeometry(3.25, 3.9, 16, 64);
  const paperMaterial = new THREE.MeshStandardMaterial({ color: 0xfafafa, side: THREE.DoubleSide, roughness: .94, alphaTest: .2 });
  const printPaper = new THREE.Mesh(paperGeometry, paperMaterial);
  printPaper.castShadow = true; printPaper.receiveShadow = true; printPaper.visible = false; printer.add(printPaper);
  let activePrint = null, yaw = -.12, targetYaw = -.12, frameId = 0, active = true, suspendedAt = null, lastWidth = 0, lastHeight = 0;
  function size() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height || (width === lastWidth && height === lastHeight)) return;
    lastWidth = width; lastHeight = height;
    renderer.setSize(width, height, false);
    const viewHeight = 7.1;
    camera.left = -viewHeight * width / height / 2; camera.right = -camera.left;
    camera.top = viewHeight / 2; camera.bottom = -camera.top; camera.updateProjectionMatrix();
    if (canvas.dataset.ready) wake(); else render(performance.now());
  }
  const observer = new ResizeObserver(size); observer.observe(canvas);
  function bendPaper(progress) {
    const pos = paperGeometry.attributes.position, uv = paperGeometry.attributes.uv;
    const length = 3.9 * progress;
    for (let j = 0; j <= 64; j++) for (let i = 0; i <= 16; i++) {
      const n = j * 17 + i, distance = j / 64 * length, x = i / 16 * 3.25 - 1.775;
      pos.setXYZ(n, x, -.045 - .06 * distance - .026 * distance * distance + .025 * Math.cos(x * 2) * progress, 1.69 + distance);
      uv.setXY(n, i / 16, 1 - distance / 3.9);
    }
    pos.needsUpdate = true; uv.needsUpdate = true; paperGeometry.computeVertexNormals();
  }
  function render(time) {
    frameId = 0;
    if (!active || document.hidden) return;
    yaw += (targetYaw - yaw) * .07; printer.rotation.y = yaw;
    if (activePrint) {
      const elapsed = time - activePrint.start, progress = Math.min(elapsed / activePrint.duration, 1);
      bendPaper(.035 + .965 * progress);
      printer.position.y = Math.sin(elapsed * .045) * .008 * (progress < 1);
      button.position.y = .87;
      ledMaterial.emissiveIntensity = .5 + .7 * Math.sin(elapsed / 80) ** 2;
      if (progress === 1) {
        const done = activePrint.resolve;
        activePrint = null; printer.position.y = 0; button.position.y = .89;
        const p = new THREE.Vector3(-.15, -.38, 3.6).applyMatrix4(printer.matrixWorld).project(camera);
        const rect = canvas.getBoundingClientRect();
        done({ x: rect.left + (p.x + 1) * rect.width / 2, y: rect.top + (1 - p.y) * rect.height / 2 });
      }
    }
    renderer.render(scene, camera);
    // Reveal the real object only after its correctly sized first frame exists.
    canvas.dataset.ready = 'true';
    if (activePrint || Math.abs(targetYaw - yaw) > .001) wake();
  }
  function wake() { if (active && !document.hidden && !frameId) frameId = requestAnimationFrame(render); }
  function syncRendering() {
    if (!active || document.hidden) {
      if (suspendedAt === null) suspendedAt = performance.now();
      cancelAnimationFrame(frameId); frameId = 0;
    } else {
      if (suspendedAt !== null && activePrint) activePrint.start += performance.now() - suspendedAt;
      suspendedAt = null; wake();
    }
  }
  function move(e) {
    if (reducedMotion.matches || activePrint || !finePointer.matches || e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect(); targetYaw = -.12 + ((e.clientX - r.left) / r.width - .5) * .3; wake();
  }
  function leave() { if (targetYaw !== -.12) { targetYaw = -.12; wake(); } }
  canvas.addEventListener('pointermove', move, {passive:true});
  canvas.addEventListener('pointerleave', leave);
  document.addEventListener('visibilitychange', syncRendering);
  addEventListener('pageshow', syncRendering);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    if (activePrint) { activePrint.resolve(null); activePrint = null; }
    canvas.hidden = true; canvas.nextElementSibling.hidden = false;
  });
  size();
  return {
    setActive(value) { active = value; syncRendering(); },
    async print(textureCanvas) {
      paperMaterial.map?.dispose(); paperMaterial.map = new THREE.CanvasTexture(textureCanvas);
      paperMaterial.map.colorSpace = THREE.SRGBColorSpace; paperMaterial.needsUpdate = true;
      printPaper.visible = true;
      if (reducedMotion.matches) { bendPaper(1); wake(); return null; }
      return new Promise(resolve => { activePrint = { start: performance.now(), duration: matchMedia('(max-width:650px)').matches ? 1100 : 1450, resolve }; if (!active || document.hidden) suspendedAt = performance.now(); wake(); });
    },
    hidePaper() { printPaper.visible = false; wake(); },
    dispose() { observer.disconnect(); cancelAnimationFrame(frameId); canvas.removeEventListener('pointermove',move); canvas.removeEventListener('pointerleave',leave); document.removeEventListener('visibilitychange',syncRendering); removeEventListener('pageshow',syncRendering); renderer.dispose(); }
  };
}
