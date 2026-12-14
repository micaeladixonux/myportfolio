const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

// Exercise the printer's actual scheduling code without requiring a GPU.
const source = fs.readFileSync(require('node:path').join(__dirname, '../dist/printer.js'), 'utf8');
const runtime = source.slice(source.indexOf('  let activePrint = null'), source.lastIndexOf('\n}'));
const frames = new Map(), canvasEvents = new Map(), documentEvents = new Map(), windowEvents = new Map();
let time = 0, nextFrame = 1, renders = 0, sizes = 0;
const reducedMotion = { matches: false }, finePointer = { matches: false };
const canvas = { dataset: {}, nextElementSibling: {}, getBoundingClientRect: () => ({ width: 320, height: 215, left: 0, top: 0 }), addEventListener: (n, f) => canvasEvents.set(n, f), removeEventListener: n => canvasEvents.delete(n) };
const doc = { hidden: false, addEventListener: (n, f) => documentEvents.set(n, f), removeEventListener: n => documentEvents.delete(n) };
const renderer = { setSize() { sizes++; }, render() { renders++; }, dispose() {} };
const attributes = { setXYZ() {}, setXY() {} };
const ctx = {
  canvas, document: doc, renderer, reducedMotion, finePointer,
  scene: {}, camera: { updateProjectionMatrix() {} }, printer: { rotation: {}, position: {}, matrixWorld: {} },
  button: { position: {} }, ledMaterial: {}, paperMaterial: {}, printPaper: {},
  paperGeometry: { attributes: { position: attributes, uv: attributes }, computeVertexNormals() {} },
  THREE: { CanvasTexture: class { dispose() {} }, Vector3: class { constructor() { this.x = 0; this.y = 0; } applyMatrix4() { return this; } project() { return this; } } },
  performance: { now: () => time }, matchMedia: () => ({ matches: true }),
  requestAnimationFrame: fn => { const id = nextFrame++; frames.set(id, fn); return id; },
  cancelAnimationFrame: id => frames.delete(id),
  addEventListener: (n, f) => windowEvents.set(n, f), removeEventListener: n => windowEvents.delete(n),
  ResizeObserver: class { observe() {} disconnect() {} },
};
vm.createContext(ctx);
const api = vm.runInContext('(function(){' + runtime + '})()', ctx);
assert.equal(canvas.dataset.ready, 'true', 'first sized frame must be drawn synchronously');
assert.equal(frames.size, 0, 'an idle printer must not run a frame loop');
const tick = nextTime => { time = nextTime; for (const [id, fn] of [...frames]) { frames.delete(id); fn(time); } };
const move = pointerType => canvasEvents.get('pointermove')({ pointerType, clientX: 300 });
move('touch'); assert.equal(frames.size, 0, 'touch must not wake hover rendering');
move('mouse'); assert.equal(frames.size, 0, 'coarse-pointer devices must not tilt');
finePointer.matches = true; move('touch'); assert.equal(frames.size, 0);
move('mouse'); assert.equal(frames.size, 1);
for (let n = 0; n < 150; n++) tick(time + 16);
assert.equal(frames.size, 0, 'hover must settle and stop');

(async () => {
  let complete = false;
  const printed = api.print({}).then(() => { complete = true; });
  tick(time + 300); api.setActive(false);
  const pausedRenders = renders;
  tick(time + 4000);
  assert.equal(renders, pausedRenders, 'an open panel must stop printer rendering');
  assert.equal(complete, false, 'a suspended print must not finish in the background');
  api.setActive(true); tick(time + 799); await Promise.resolve();
  assert.equal(complete, false, 'resume must preserve the remaining print time');
  tick(time + 1); await printed;
  assert.equal(complete, true); assert.equal(frames.size, 0);
  api.hidePaper(); doc.hidden = true; documentEvents.get('visibilitychange')();
  assert.equal(frames.size, 0, 'hidden pages cancel pending frames');
  doc.hidden = false; documentEvents.get('visibilitychange')(); tick(time + 16);
  assert.equal(frames.size, 0, 'visible idle pages draw once then stop');
  reducedMotion.matches = true;
  await api.print({}); tick(time + 16);
  assert.equal(frames.size, 0, 'reduced motion draws a still print');
  api.dispose(); assert.equal(documentEvents.size, 0); assert.equal(windowEvents.size, 0);
  assert.equal(frames.size, 0);
  console.log('PASS: sized first frame, touch-safe hover, idle stop, panel pause/resume, page visibility, reduced motion and disposal');
})().catch(error => { console.error(error); process.exitCode = 1; });
