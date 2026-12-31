import * as THREE from 'three'
import { buildMG, clamp, createCanvas, createRenderer, easeInOut, easeOut, lerp, lights, paintMat, release } from './shared.js'

const root = document.documentElement

/* avisa o resto da página de que ela já pode aparecer */
const enter = () => {
  if (!root.classList.contains('entrou')) {
    root.classList.add('entrou')
    dispatchEvent(new Event('entrou'))
  }
}

export function skipIntroNow() {
  root.classList.remove('abrindo')
  root.classList.add('pronto')
  enter()
}

/* abertura: parede de blocos, o MG montando e a parede se abrindo */
export function mountIntro(box) {
  if (!root.classList.contains('abrindo') || root.classList.contains('pronto')) {
    enter()
    return undefined
  }
  const canvas = createCanvas(box, { 'aria-hidden': 'true' })
  const renderer = createRenderer(canvas, 1.5)
  renderer.setSize(innerWidth, innerHeight, false)
  renderer.shadowMap.enabled = true
  const scene = new THREE.Scene();
  const fov = 30, viewH = 18, camZ = viewH / 2 / Math.tan(THREE.MathUtils.degToRad(fov / 2));
  const camera = new THREE.PerspectiveCamera(fov, innerWidth / innerHeight, 1, 200);
  camera.position.z = camZ;
  const viewW = viewH * camera.aspect;
  const sun = lights(scene);
  sun.position.set(-7, 10, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 14, bottom: -14, near: 1, far: 60 });

  const size = innerWidth < 700 ? 1.15 : 1;
  const cols = Math.ceil(viewW * 1.25 / size) + 1, rows = Math.ceil(viewH * 1.25 / size) + 1;
  const wall = new THREE.InstancedMesh(new THREE.BoxGeometry(0.93 * size, 0.93 * size, 1.4), paintMat('#ffffff', { roughness: 0.55 }), cols * rows);
  wall.receiveShadow = true;
  wall.frustumCulled = false;
  const tiles = [];
  const base = new THREE.Color(), hi = new THREE.Color('#1FE0FF'), tint = new THREE.Color();
  for (let j = 0, i = 0; j < rows; j++) for (let c = 0; c < cols; c++, i++) {
    const x = (c - (cols - 1) / 2) * size, y = (j - (rows - 1) / 2) * size;
    const n = Math.abs(Math.sin(i * 127.1) * 43758.5) % 1;
    base.set('#0A1A6E').lerp(new THREE.Color('#10309E'), n);
    tiles.push({ x, y, n, color: base.clone(), far: Math.hypot(x / viewW, y / viewH) });
  }
  scene.add(wall);

  const { group, cubes } = buildMG();
  const unit = Math.min(viewW * 0.66 / 11, viewH * 0.46 / 7);
  group.scale.setScalar(unit);
  group.position.z = 1.2;
  scene.add(group);

  /* para onde o MG voa no fim: o logo do cabeçalho */
  const dest = () => {
    const r = document.querySelector('.mg svg').getBoundingClientRect();
    return {
      x: ((r.left + r.width / 2) / innerWidth - 0.5) * viewW,
      y: (0.5 - (r.top + r.height / 2) / innerHeight) * viewH,
      s: (r.width / innerWidth) * viewW / 11,
    };
  };

  const dummy = new THREE.Object3D();
  const OUT = 2.15, END = 3.45;
  let start = performance.now(), target = null, raf = 0, done = false;

  let timer = 0
  const listeners = []
  const listen = (target, type, handler, options) => {
    target.addEventListener(type, handler, options)
    listeners.push(() => target.removeEventListener(type, handler, options))
  }
  let released = false
  const clean = () => {
    if (released) return
    released = true
    cancelAnimationFrame(raf)
    listeners.forEach((off) => off())
    release(renderer, scene)
  }
  const finish = () => {
    if (done) return
    done = true
    enter()
    root.classList.add('pronto')
    timer = setTimeout(() => root.classList.remove('abrindo'), 1200)
    clean()
  }
  const skip = (e) => {
    if (e.type === 'keydown' && !['Escape', 'Enter', ' '].includes(e.key)) return
    start = Math.min(start, performance.now() - (OUT + 0.45) * 1000)
  }
  listen(box, 'click', skip)
  listen(window, 'keydown', skip)
  listen(window, 'wheel', skip, { passive: true })
  listen(window, 'touchmove', skip, { passive: true })

  const draw = (now) => {
    const t = (now - start) / 1000;
    const leaving = clamp((t - OUT) / (END - OUT));
    if (t >= OUT) { enter(); target ||= dest(); }
    const sweep = lerp(-1.3, 1.3, clamp((t - 0.75) / 1.2));

    tiles.forEach((k, i) => {
      const along = k.x / viewW + k.y / viewH;
      const glow = Math.max(0, 1 - Math.abs(along - sweep) / 0.22);
      const open = easeOut(clamp((leaving - k.far * 0.62 - k.n * 0.08) / 0.3));
      const rise = easeOut(clamp(t / 0.7 - k.far * 0.5));
      dummy.position.set(k.x * (1 + open * 0.35), k.y * (1 + open * 0.35), -1.6 + (k.n - 0.5) * 0.45 + glow * 0.75 + open * 7 - (1 - rise) * 5);
      dummy.rotation.set(open * (k.n - 0.5) * 3, open * (k.n - 0.3) * 3, 0);
      dummy.scale.setScalar(Math.max(0.0001, (1 - open) * rise));
      dummy.updateMatrix();
      wall.setMatrixAt(i, dummy.matrix);
      wall.setColorAt(i, tint.copy(k.color).lerp(hi, glow * glow * 0.75));
    });
    wall.instanceMatrix.needsUpdate = true;
    wall.instanceColor.needsUpdate = true;

    cubes.forEach((c) => {
      const k = easeOut(clamp((t - 0.1 - (c.x + 5) * 0.045 - c.seed * 0.22) / 0.7));
      c.m.position.set(c.x + (1 - k) * (c.seed - 0.5) * 14, c.y + (1 - k) * (c.seed * 9 - 5), (1 - k) * 16);
      c.m.rotation.set((1 - k) * 4 * c.seed, (1 - k) * -3, 0);
      c.m.scale.setScalar(Math.max(0.0001, k));
    });
    const fly = easeInOut(clamp((leaving - 0.12) / 0.8));
    const to = target || { x: 0, y: 0, s: unit };
    group.position.set(lerp(0, to.x, fly), lerp(0, to.y, fly), lerp(1.2, 0, fly));
    group.scale.setScalar(lerp(unit, to.s, fly));
    group.rotation.y = lerp(-0.34 + easeOut(clamp(t / 1.9)) * 0.34 + Math.sin(t * 2) * 0.03, 0, fly);
    group.rotation.x = lerp(0.1, 0, fly);

    renderer.render(scene, camera);
    if (t >= END) finish(); else raf = requestAnimationFrame(draw);
  };
  window.aberturaViva = true
  draw(start)

  return () => {
    // se a abertura já terminou, a classe "abrindo" sai pelo próprio temporizador
    if (!done) clearTimeout(timer)
    clean()
  }
}
