import * as THREE from 'three'
import { reducedMotion } from '../lib/motion.js'
import { block, buildMG, clamp, createCanvas, easeOut, followPointer, lerp, lights, mouse, paintMat, stage } from './shared.js'

const root = document.documentElement

/* capa: o MG em blocos, que reage ao mouse e ao toque */
export function mountHero(container) {
  const reduced = reducedMotion()
  const canvas = createCanvas(container, { id: 'voxels', 'aria-hidden': 'true' })
  const { group, cubes } = buildMG();
  const small = [
    [-0.82, 0.6, -1, 0.9, '#5C8DFF'], [0.84, 0.66, -2, 0.8, '#D6E3FF'], [0.78, -0.56, 1.5, 0.7, '#1FE0FF'],
    [-0.78, -0.62, 0, 1.0, '#FF8B1F'], [-0.3, 0.8, -4, 0.8, '#1FE0FF'], [0.4, -0.78, -3, 1.1, '#0628B8'],
  ];
  const loose = [];
  let since = root.classList.contains('entrou') || !root.classList.contains('abrindo') ? -1e9 : null;
  const onEnter = () => { since = performance.now() / 1000 + 0.75; };
  addEventListener('entrou', onEnter);

  const s = stage(canvas, 30, 30, (t, camera) => {
    const h = Math.tan(THREE.MathUtils.degToRad(15)) * camera.position.z, w = h * camera.aspect;
    const unit = Math.min((w * 2 * 0.8) / 11, (h * 2 * 0.5) / 7);
    const age = reduced ? 99 : since === null ? -1 : t - since;
    const away = reduced ? 0 : clamp(scrollY / innerHeight);
    group.scale.setScalar(unit);
    group.rotation.y = -0.26 + mouse.x * 0.2 + Math.sin(t * 0.5) * 0.07 + away * 0.9;
    group.rotation.x = 0.1 + mouse.y * 0.12;

    // ponteiro convertido para as coordenadas do MG; parado, um brilho passeia sozinho
    const r = canvas.getBoundingClientRect();
    let px = (((mouse.cx - r.left) / r.width) * 2 - 1) * w / unit;
    let py = -(((mouse.cy - r.top) / r.height) * 2 - 1) * h / unit;
    const inside = mouse.cx > r.left && mouse.cx < r.right && mouse.cy > r.top && mouse.cy < r.bottom;
    if (!inside || performance.now() - mouse.at > 2500) { px = ((t * 3.2) % 20) - 10; py = Math.sin(t * 1.3) * 2; }

    cubes.forEach((c) => {
      const k = easeOut(clamp((age - c.seed * 0.35) / 0.8));
      const near = reduced ? 0 : clamp(1 - Math.hypot(c.x - px, c.y - py) / 2.6);
      c.near = lerp(c.near || 0, near, 0.14);
      c.m.scale.setScalar(Math.max(0.0001, k));
      c.m.position.set(
        c.x * (1 + away * 0.4), c.y * (1 + away * 0.4) + (1 - k) * (c.seed - 0.5) * 8,
        (1 - k) * 8 + c.near * 1.0 + away * (c.seed - 0.5) * 9 + (reduced ? 0 : Math.sin(t * 1.6 + c.x * 0.6) * 0.1));
      c.front.color.set('#FFFFFF').lerp(neonColor, c.near);
    });
    loose.forEach(({ m, x, y, z, k }, i) => {
      const appear = easeOut(clamp((age - 0.3 - i * 0.08) / 0.8));
      m.position.set(x * w * (1 + away * 0.5), y * h + Math.sin(t * 0.8 + i * 1.7) * 0.3 - mouse.y * z * 0.15, z);
      m.scale.setScalar(Math.max(0.0001, k * unit * 1.1 * appear));
      m.rotation.set(0.4 + Math.sin(t * 0.35 + i) * 0.2 + away * 2, -0.6 + Math.sin(t * 0.3 + i * 2) * 0.3, 0);
    });
  });
  const neonColor = new THREE.Color('#1FE0FF');
  lights(s.scene);
  s.scene.add(group);
  small.forEach(([x, y, z, k, color]) => {
    const m = new THREE.Mesh(block, paintMat(color));
    s.scene.add(m);
    loose.push({ m, x, y, z, k });
  });
  s.render(performance.now());
  root.classList.add('has3d');
  const unfollow = followPointer()

  return () => {
    removeEventListener('entrou', onEnter)
    unfollow()
    root.classList.remove('has3d')
    s.dispose()
  }
}
