import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { GLYPHS } from '../data/glyphs.js'
import { reducedMotion } from '../lib/motion.js'
import { clamp, createCanvas, followPointer, lerp, mouse, stage } from './shared.js'

/* ---------- fliperama dos projetos ---------- */
const canvas2d = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const textureOf = (c, aniso = 8) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
};
const roundRect = (shape, w, h, r, cx = 0, cy = 0) => {
  const x = cx - w / 2, y = cy - h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y); shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r); shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h); shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r); shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
};

function sideArt(mgX) {
  const [c, x] = canvas2d(512, 1060);
  const bg = x.createLinearGradient(0, 0, 0, 1060);
  bg.addColorStop(0, '#0A3BFF'); bg.addColorStop(1, '#051A7E');
  x.fillStyle = bg; x.fillRect(0, 0, 512, 1060);
  // faixas diagonais
  [['#FF8B1F', 0, 74], ['#CFF25A', 98, 30], ['#1FE0FF', 150, 54]].forEach(([color, dy, h]) => {
    x.fillStyle = color;
    x.beginPath();
    x.moveTo(0, 640 + dy); x.lineTo(512, 330 + dy); x.lineTo(512, 330 + dy + h); x.lineTo(0, 640 + dy + h);
    x.fill();
  });
  // MG em pixels
  x.fillStyle = '#F4F7FF';
  GLYPHS.forEach((g, k) => g.forEach((row, j) => [...row].forEach((v, i) => {
    if (v === '1') x.fillRect(mgX + (k * 6 + i) * 23, 215 + j * 23, 20, 20);
  })));
  // pontilhado que vai sumindo
  for (let i = 0; i < 260; i++) {
    const a = Math.abs(Math.sin(i * 12.9) * 4375.8) % 1, b = Math.abs(Math.sin(i * 78.2) * 2443.1) % 1;
    x.fillStyle = i % 5 ? '#5C8DFF' : '#1FE0FF';
    x.globalAlpha = b;
    x.fillRect(Math.floor(a * 32) * 16, 880 + Math.floor(b * b * 11) * 16, 12, 12);
  }
  x.globalAlpha = 1;
  return c;
}

export function mountCabinet(container, projects) {
  const reduced = reducedMotion()
  const canvas = createCanvas(container, { id: 'cabinet', role: 'img', 'aria-label': 'Fliperama em 3D mostrando na tela o projeto atual' })
  const [screen, sx] = canvas2d(1024, 704);
  const screenTex = textureOf(screen);
  const shot = new Image();
  let current = 0, lastPick = 0;

  const title = (text, y, size, color) => {
    sx.font = `900 ${size}px Shoulders, Impact, sans-serif`;
    sx.textAlign = 'center'; sx.textBaseline = 'middle';
    sx.lineWidth = size * 0.16; sx.strokeStyle = '#03082B'; sx.lineJoin = 'round';
    sx.strokeText(text, 512, y);
    sx.fillStyle = color; sx.fillText(text, 512, y);
  };
  // o primeiro projeto é a captura de um site; os outros preenchem a tela com a foto escolhida
  const photos = projects.map((_, i) => (i ? new Image() : null));
  const cover = (img, x, y, w, h) => {
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight), sw = w / k, sh = h / k;
    sx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
  };
  const paint = () => {
    if (current === 0) {
      sx.fillStyle = '#0A3BFF'; sx.fillRect(0, 0, 1024, 704);
      if (shot.complete && shot.naturalWidth) sx.drawImage(shot, 0, 0, shot.naturalWidth, shot.naturalHeight * 0.86, 40, 30, 944, Math.min(500, 944 * shot.naturalHeight * 0.86 / shot.naturalWidth));
      title(projects[0].title, 616, 130, '#FFFFFF');
    } else {
      sx.fillStyle = current === 1 ? '#32176A' : '#0628B8'; sx.fillRect(0, 0, 1024, 704);
      const img = photos[current];
      if (img.complete && img.naturalWidth) cover(img, 0, 0, 1024, 704);
      const fade = sx.createLinearGradient(0, 390, 0, 704);
      fade.addColorStop(0, 'rgba(3,8,43,0)'); fade.addColorStop(1, 'rgba(3,8,43,.92)');
      sx.fillStyle = fade; sx.fillRect(0, 390, 1024, 314);
      title(projects[current].title, 616, 92, '#FFFFFF');
    }
    // cara de tubo: linhas de varredura e cantos escurecidos
    sx.fillStyle = 'rgba(3,8,43,.16)';
    for (let y = 0; y < 704; y += 8) sx.fillRect(0, y, 1024, 3);
    const v = sx.createRadialGradient(512, 352, 250, 512, 352, 660);
    v.addColorStop(0, 'rgba(3,8,43,0)'); v.addColorStop(1, 'rgba(3,8,43,.62)');
    sx.fillStyle = v; sx.fillRect(0, 0, 1024, 704);
    screenTex.needsUpdate = true;
  };

  const [marquee, mx] = canvas2d(1024, 248);
  const marqueeTex = textureOf(marquee);
  const paintMarquee = () => {
    const g = mx.createRadialGradient(512, 124, 40, 512, 124, 520);
    g.addColorStop(0, '#FFC061'); g.addColorStop(1, '#F26F00');
    mx.fillStyle = g; mx.fillRect(0, 0, 1024, 248);
    mx.fillStyle = '#FFF4E0';
    for (let i = 0; i < 22; i++) [22, 226].forEach((y) => { mx.beginPath(); mx.arc(28 + i * 46, y, 7, 0, 7); mx.fill(); });
    mx.textAlign = 'center'; mx.textBaseline = 'middle';
    mx.font = '900 168px Shoulders, Impact, sans-serif';
    mx.fillStyle = '#FFFFFF'; mx.fillText('PROJETOS', 518, 138);
    mx.fillStyle = '#0B0E1A'; mx.fillText('PROJETOS', 512, 132);
    marqueeTex.needsUpdate = true;
  };

  const rig = new THREE.Group();
  const M = (color, roughness = 0.4, metalness = 0.05, extra) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const gloss = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
  const dark = M('#0A1030', 0.5, 0.2), body = M('#0B2AA8', 0.42, 0.1), chrome = M('#DDE6FF', 0.18, 1);
  const put = (parent, geometry, material, x = 0, y = 0, z = 0, rx = 0) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z); m.rotation.x = rx;
    parent.add(m);
    return m;
  };
  const rbox = (w, h, d, r = 0.04) => new RoundedBoxGeometry(w, h, d, 3, r);
  const flat = (map) => new THREE.MeshBasicMaterial({ map });

  // laterais: perfil chanfrado, arte nos dois lados e friso de neon na borda
  const points = [[-0.95, 0], [0.8, 0], [0.8, 1.85], [1.22, 2.02], [1.18, 2.16], [0.62, 2.42], [0.38, 3.62], [0.9, 3.82], [0.9, 4.5], [-0.62, 4.62], [-0.95, 4.3]];
  const profile = new THREE.Shape();
  points.forEach(([z, y], i) => (i ? profile.lineTo(z, y) : profile.moveTo(z, y)));
  const slab = new THREE.ExtrudeGeometry(profile, { depth: 0.11, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelOffset: -0.03, bevelSegments: 3 });
  slab.rotateY(-Math.PI / 2);
  slab.translate(0.055, 0, 0);
  const face = new THREE.ShapeGeometry(profile);
  face.rotateY(-Math.PI / 2);
  const glow = M('#1FE0FF', 0.3, 0, { emissive: '#1FE0FF', emissiveIntensity: 0.85 });
  [-1.17, 1.17].forEach((x) => {
    put(rig, slab, body, x, 0, 0);
    const map = textureOf(sideArt(x > 0 ? 222 : 40));
    map.repeat.set((x > 0 ? -1 : 1) / 2.17, 1 / 4.62);
    map.offset.set(x > 0 ? 1.22 / 2.17 : 0.95 / 2.17, 0);
    const skin = put(rig, face, M('#ffffff', 0.34, 0.05, { map, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }), x + Math.sign(x) * 0.089, 0, 0);
    skin.scale.set(1, 0.995, 0.985);
    // friso
    for (let i = 1; i < points.length - 2; i++) {
      const a = new THREE.Vector3(x, points[i][1], points[i][0]), b = new THREE.Vector3(x, points[i + 1][1], points[i + 1][0]);
      const dir = b.clone().sub(a);
      const tube = put(rig, new THREE.CylinderGeometry(0.042, 0.042, dir.length(), 12), glow);
      tube.position.copy(a).addScaledVector(dir, 0.5);
      tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      put(rig, new THREE.SphereGeometry(0.042, 12, 8), glow, b.x, b.y, b.z);
    }
  });

  const W = 2.24;
  put(rig, new THREE.BoxGeometry(W, 4.3, 0.12), dark, 0, 2.15, -0.86);
  put(rig, rbox(W, 1.84, 0.14), body, 0, 0.93, 0.68);
  put(rig, rbox(W, 0.1, 1.6), body, 0, 4.48, 0.05);
  put(rig, rbox(W, 0.2, 0.1), dark, 0, 0.14, 0.76);
  put(rig, rbox(W, 0.14, 0.12, 0.04), chrome, 0, 1.86, 0.76);

  // porta de fichas
  put(rig, rbox(0.86, 0.94, 0.08), chrome, 0, 0.92, 0.76);
  put(rig, rbox(0.76, 0.84, 0.09), M('#141B45', 0.35, 0.7), 0, 0.92, 0.775);
  [-0.18, 0.18].forEach((x) => {
    put(rig, rbox(0.2, 0.34, 0.06), M('#FF8B1F', 0.3, 0.1, { emissive: '#FF6A00', emissiveIntensity: 0.55 }), x, 1.04, 0.82);
    put(rig, new THREE.BoxGeometry(0.035, 0.2, 0.03), dark, x, 1.04, 0.855);
    put(rig, rbox(0.2, 0.09, 0.05, 0.02), chrome, x, 0.74, 0.82);
  });
  put(rig, new THREE.CylinderGeometry(0.045, 0.045, 0.04, 20), chrome, 0, 0.6, 0.83, Math.PI / 2);

  // painel de controle
  const tilt = 0.44;
  const deck = new THREE.Group();
  deck.position.set(0, 2.13, 0.87); deck.rotation.x = tilt;
  rig.add(deck);
  put(deck, rbox(W, 0.17, 0.82, 0.07), gloss('#5C8DFF'), 0, -0.02, 0);
  put(deck, rbox(W - 0.14, 0.02, 0.66, 0.008), gloss('#101A55'), 0, 0.072, -0.02);
  [['#FF8B1F', -0.3], ['#1FE0FF', 0.26]].forEach(([c, z]) => put(deck, new THREE.BoxGeometry(W - 0.2, 0.012, 0.028), M(c, 0.4, 0, { emissive: c, emissiveIntensity: 0.5 }), 0, 0.086, z));
  put(deck, new THREE.CylinderGeometry(0.19, 0.2, 0.035, 36), chrome, -0.66, 0.095, 0);
  put(deck, new THREE.CylinderGeometry(0.14, 0.14, 0.04, 36), dark, -0.66, 0.105, 0);
  const stick = new THREE.Group();
  stick.position.set(-0.66, 0.1, 0); deck.add(stick);
  put(stick, new THREE.CylinderGeometry(0.032, 0.04, 0.34, 20), chrome, 0, 0.17, 0);
  put(stick, new THREE.SphereGeometry(0.135, 36, 24), gloss('#FF7A00'), 0, 0.4, 0);
  const cap = new THREE.SphereGeometry(0.085, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  const buttons = [];
  [['#1FE0FF', 0.0, 0.08], ['#CFF25A', 0.27, -0.01], ['#FF7A00', 0.55, -0.04], ['#FF7A00', 0.08, -0.19], ['#1FE0FF', 0.35, 0.18], ['#CFF25A', 0.63, 0.16]].forEach(([c, x, z], i) => {
    put(deck, new THREE.TorusGeometry(0.098, 0.018, 12, 32), chrome, x + 0.05, 0.088, z - (i > 2 ? 0 : 0.02)).rotation.x = Math.PI / 2;
    const b = new THREE.Group();
    b.position.set(x + 0.05, 0.09, z - (i > 2 ? 0 : 0.02));
    put(b, new THREE.CylinderGeometry(0.085, 0.085, 0.05, 32), gloss(c), 0, 0.02, 0);
    put(b, cap, gloss(c), 0, 0.045, 0).scale.y = 0.4;
    deck.add(b); buttons.push(b);
  });
  [-0.2, -0.04].forEach((x) => put(deck, new THREE.CylinderGeometry(0.038, 0.038, 0.05, 20), gloss('#FFFFFF'), x, 0.095, -0.24));

  // tela curva com moldura e vidro
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0, 3.02, 0.45); screenGroup.rotation.x = -Math.atan2(0.24, 1.2);
  rig.add(screenGroup);
  put(screenGroup, new THREE.BoxGeometry(W, 1.34, 0.06), dark, 0, 0, -0.06);
  const frame = roundRect(new THREE.Shape(), 2.2, 1.32, 0.06);
  frame.holes.push(roundRect(new THREE.Path(), 1.86, 1.12, 0.12));
  put(screenGroup, new THREE.ExtrudeGeometry(frame, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelOffset: -0.025, bevelSegments: 3 }), M('#0D1438', 0.28, 0.45), 0, 0, -0.01);
  const curved = new THREE.PlaneGeometry(1.9, 1.16, 40, 28);
  const pos = curved.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / 0.95, v = pos.getY(i) / 0.58;
    pos.setZ(i, 0.075 * (1 - u * u * 0.7) * (1 - v * v * 0.7));
  }
  curved.computeVertexNormals();
  put(screenGroup, curved, flat(screenTex), 0, 0, -0.02);
  put(screenGroup, curved, M('#000000', 0.12, 0, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 0, -0.012);

  // alto-falantes, no teto inclinado sobre a tela
  const [grill, gx] = canvas2d(512, 128);
  gx.fillStyle = '#0A1030'; gx.fillRect(0, 0, 512, 128);
  gx.fillStyle = '#4B66C8';
  [96, 416].forEach((cx) => { for (let j = -3; j <= 3; j++) for (let i = -6; i <= 6; i++) if ((i * i) / 36 + (j * j) / 9 <= 1.1) { gx.beginPath(); gx.arc(cx + i * 11, 64 + j * 14, 3.4, 0, 7); gx.fill(); } });
  const ceil = Math.hypot(0.52, 0.2);
  put(rig, new THREE.PlaneGeometry(W, ceil), M('#ffffff', 0.5, 0.3, { map: textureOf(grill), side: THREE.DoubleSide }), 0, 3.72, 0.62, Math.atan2(0.52, 0.2));

  // letreiro iluminado
  put(rig, rbox(W, 0.7, 0.16), dark, 0, 4.16, 0.78);
  put(rig, new THREE.PlaneGeometry(2.08, 0.5), flat(marqueeTex), 0, 4.16, 0.862);
  [3.86, 4.46].forEach((y) => put(rig, rbox(W, 0.06, 0.08, 0.025), chrome, 0, y, 0.86));

  // sombra e brilho no chão
  const [floor, fx] = canvas2d(256, 256);
  const halo = fx.createRadialGradient(128, 128, 20, 128, 128, 128);
  halo.addColorStop(0, 'rgba(31,224,255,.55)'); halo.addColorStop(0.5, 'rgba(10,59,255,.28)'); halo.addColorStop(1, 'rgba(10,59,255,0)');
  fx.fillStyle = halo; fx.fillRect(0, 0, 256, 256);
  put(rig, new THREE.PlaneGeometry(4.2, 3), new THREE.MeshBasicMaterial({ map: textureOf(floor), transparent: true, depthWrite: false }), 0, -0.02, 0.1, -Math.PI / 2);
  const [shade, hx] = canvas2d(256, 256);
  const soft = hx.createRadialGradient(128, 128, 60, 128, 128, 126);
  soft.addColorStop(0, 'rgba(0,0,10,.85)'); soft.addColorStop(1, 'rgba(0,0,10,0)');
  hx.fillStyle = soft; hx.fillRect(0, 0, 256, 256);
  put(rig, new THREE.PlaneGeometry(3.4, 2.8), new THREE.MeshBasicMaterial({ map: textureOf(shade), transparent: true, depthWrite: false }), 0, -0.01, 0, -Math.PI / 2);

  rig.position.y = -2.3;
  const turn = new THREE.Group();
  turn.add(rig);

  const lamp = new THREE.PointLight(projects[0].glow, 2.4, 3.5, 1.5);
  lamp.position.set(0, 0.75, 1.55);
  turn.add(lamp);

  let angle = null;
  const s = stage(canvas, 28, 11, (t, camera) => {
    // no celular os blocos não disparam a troca, então a tela alterna sozinha
    if (innerWidth <= 860 && !reduced && t - lastPick > 2.8) { lastPick = t; current = (current + 1) % projects.length; change(); }
    camera.position.z = Math.max(10.8, 7.2 / camera.aspect);
    camera.position.y = 1.15; camera.lookAt(0, -0.14, 0);
    const box = canvas.parentElement.parentElement.getBoundingClientRect();
    const progress = clamp((innerHeight - box.top) / (box.height + innerHeight));
    const want = reduced ? -0.45 : -0.72 + progress * 0.62 + mouse.x * 0.16;
    angle = angle === null || reduced ? want : lerp(angle, want, 0.08);
    turn.rotation.y = angle;
    stick.rotation.z = reduced ? 0 : Math.sin(t * 1.8) * 0.26;
    stick.rotation.x = reduced ? 0 : Math.cos(t * 1.3) * 0.16;
    buttons.forEach((b, i) => { b.position.y = !reduced && Math.sin(t * 3 + i * 2.1) > 0.88 ? 0.066 : 0.09; });
  }, 2);

  const pmrem = new THREE.PMREMGenerator(s.renderer);
  s.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  s.scene.environmentIntensity = 0.5;
  s.scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x0a1450, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-4, 6, 7); s.scene.add(key);
  const rim = new THREE.DirectionalLight(0x1fe0ff, 2.2); rim.position.set(6, 3, -4); s.scene.add(rim);
  s.scene.add(turn);

  const refresh = () => { paint(); paintMarquee(); lamp.color.set(projects[current].glow); s.render(performance.now()); };
  const change = () => { paint(); lamp.color.set(projects[current].glow); };
  photos.forEach((img, i) => { if (img) { img.onload = refresh; img.src = projects[i].photos[0].src; } });
  shot.onload = refresh; shot.src = projects[0].photos[0].src;
  document.fonts.load('900 88px Shoulders').then(refresh, refresh);
  const unfollow = followPointer()

  return {
    /* mostra um projeto na tela do fliperama, com a foto escolhida */
    show(index, src) {
      current = index
      lastPick = performance.now() / 1000
      const img = photos[index]
      if (img && img.getAttribute('src') !== src) img.src = src
      refresh()
    },
    dispose() {
      photos.forEach((img) => { if (img) img.onload = null })
      shot.onload = null
      unfollow()
      pmrem.dispose()
      s.dispose()
    },
  }
}
