// A torus knot traced by filaments. Draw once, then move the canvas as a unit.
const canvas = document.querySelector('#orbit');
const ctx = canvas.getContext('2d');
const tau = 2 * Math.PI;
const { sin, cos } = Math;
ctx.scale(2, 2);
ctx.translate(340, 300);
let seed = 761;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}

function point(t, phase, spread) {
  const angle = 2 * t + .45;
  const twist = 3 * t + .8;
  const thickness = spread * (44 + 12 * sin(5 * t + phase));
  const r = 163 + 71 * cos(twist) + thickness * cos(phase + 4 * t);
  const z = 100 * sin(twist) + thickness * sin(phase + 4 * t);
  const x = r * cos(angle);
  const y = r * sin(angle);
  return [x + .19 * z, y * .89 + .36 * z, z - .36 * y];
}

ctx.globalCompositeOperation = 'lighter';
const palette = ctx.createLinearGradient(-195, -185, 175, 165);
palette.addColorStop(0, '#51ffcf');
palette.addColorStop(.42, '#26bfff');
palette.addColorStop(.68, '#5764ff');
palette.addColorStop(1, '#be6eff');
ctx.fillStyle = ctx.strokeStyle = palette;

for (let i = 0; i < 2200; i++) {
  const radius = 90 + 300 * random();
  const angle = random() * tau;
  ctx.globalAlpha = random() ** 3 * .9;
  ctx.beginPath();
  ctx.arc(radius * cos(angle), radius * sin(angle) * .82, .3 + random() * 1.4, 0, tau);
  ctx.fill();
}

for (let i = 0; i < 146; i++) {
  const phase = tau * i / 146;
  const spread = i < 110 ? 1 : 1 + random() ** 2 * 1.15;
  ctx.beginPath();
  for (let j = 0; j <= 500; j++) {
    const [x, y] = point(tau * j / 500, phase, spread);
    ctx.lineTo(x, y);
  }
  ctx.lineWidth = .6;
  ctx.globalAlpha = (i < 110 ? .125 : .07) * random();
  ctx.stroke();
}

for (let i = 0; i < 94; i++) {
  const phase = tau * i / 94;
  for (let j = 0; j < 370; j++) {
    const t = tau * j / 370;
    const [x, y, z] = point(t, phase, random() < .93 ? 1 : 1 + random() * .65);
    const depth = Math.max(.12, (z + 220) / 400);
    const radius = .34 + depth * .93;
    ctx.globalAlpha = depth * (.3 + .7 * random());
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
    ctx.fill();
    if (random() < .004) {
      for (const size of [12, 6, 2]) {
        ctx.globalAlpha = 3 / (size * size);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, tau);
        ctx.fill();
      }
    }
  }
}

const hero = document.querySelector('.hero');
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
hero.addEventListener('pointermove', event => {
  if (!motion.matches) return;
  const box = hero.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - .5;
  const y = (event.clientY - box.top) / box.height - .5;
  canvas.style.transform = `translate(${x * 24}px, ${y * 18}px) rotate(${x * 8}deg)`;
});
hero.addEventListener('pointerleave', () => canvas.style.transform = '');
