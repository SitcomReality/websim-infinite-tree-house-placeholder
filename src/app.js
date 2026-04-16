import { Renderer } from './renderer.js';
import { TreeGenerator } from './treeGenerator.js';

const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

function resize() {
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
resize();
addEventListener('resize', resize);

// simple world state
const state = {
  offsetX: 0,
  offsetY: 0,
  speed: 260, // px per second
  keys: { w:false,a:false,s:false,d:false },
  pointer: { down:false, x:0, y:0, lastX:0, lastY:0 }
};

const treeGen = new TreeGenerator();
const renderer = new Renderer(canvas, ctx, treeGen);

// keyboard controls (WASD)
addEventListener('keydown', e => {
  if (e.key === 'w') state.keys.w = true;
  if (e.key === 'a') state.keys.a = true;
  if (e.key === 's') state.keys.s = true;
  if (e.key === 'd') state.keys.d = true;
});
addEventListener('keyup', e => {
  if (e.key === 'w') state.keys.w = false;
  if (e.key === 'a') state.keys.a = false;
  if (e.key === 's') state.keys.s = false;
  if (e.key === 'd') state.keys.d = false;
});

// pointer drag to pan
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId);
  state.pointer.down = true;
  state.pointer.lastX = e.clientX;
  state.pointer.lastY = e.clientY;
});
canvas.addEventListener('pointermove', e => {
  if (!state.pointer.down) return;
  const dx = e.clientX - state.pointer.lastX;
  const dy = e.clientY - state.pointer.lastY;
  state.offsetX -= dx;
  state.offsetY -= dy;
  state.pointer.lastX = e.clientX;
  state.pointer.lastY = e.clientY;
});
canvas.addEventListener('pointerup', e => {
  state.pointer.down = false;
  canvas.releasePointerCapture(e.pointerId);
});

// tap to recentre (single tap)
canvas.addEventListener('click', e => {
  // center on click point (smooth anim would be added later)
  state.offsetX += (e.clientX - innerWidth / 2);
  state.offsetY += (e.clientY - innerHeight / 2);
});

// main loop
let last = performance.now();
function loop(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;

  // movement
  let vx = 0, vy = 0;
  if (state.keys.w) vy -= 1;
  if (state.keys.s) vy += 1;
  if (state.keys.a) vx -= 1;
  if (state.keys.d) vx += 1;
  if (vx !== 0 || vy !== 0) {
    const len = Math.hypot(vx, vy) || 1;
    state.offsetX += vx / len * state.speed * dt;
    state.offsetY += vy / len * state.speed * dt;
  }

  renderer.render(state.offsetX, state.offsetY, dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);