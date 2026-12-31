// Peças usadas pelas três cenas 3D, todas modeladas no próprio código.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { GLYPHS } from '../data/glyphs.js'
import { clamp, reducedMotion } from '../lib/motion.js'

export { clamp }
export const lerp = (a, b, k) => a + (b - a) * k
export const easeOut = (k) => 1 - Math.pow(1 - k, 3)
export const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)

/* posição do ponteiro na janela, atualizada enquanto alguma cena estiver montada */
export const mouse = { x: 0, y: 0, cx: -1e4, cy: -1e4, at: -1e9 }
const track = (e) => {
  mouse.x = (e.clientX / innerWidth) * 2 - 1
  mouse.y = (e.clientY / innerHeight) * 2 - 1
  mouse.cx = e.clientX
  mouse.cy = e.clientY
  mouse.at = performance.now()
}
let followers = 0
export function followPointer() {
  if (followers++ === 0) {
    addEventListener('pointermove', track, { passive: true })
    addEventListener('pointerdown', track, { passive: true })
  }
  return () => {
    if (--followers === 0) {
      removeEventListener('pointermove', track)
      removeEventListener('pointerdown', track)
    }
  }
}

/* ---------- o MG em blocos (mesmo desenho do logo) ---------- */
const CELLS = []
GLYPHS.forEach((g, k) => g.forEach((row, j) => [...row].forEach((v, i) => {
  if (v === '1') CELLS.push({ x: k * 6 + i - 5, y: 3 - j })
})))
export const block = new RoundedBoxGeometry(0.94, 0.94, 0.94, 3, 0.09)
export const paintMat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.05, ...extra })

export function buildMG() {
  const group = new THREE.Group()
  const side = paintMat('#0A3BFF'), under = paintMat('#0628B8')
  const cubes = CELLS.map((c, i) => {
    const front = paintMat('#FFFFFF', { emissive: '#4A5272' })
    const m = new THREE.Mesh(block, [side, side, front, under, front, under])
    m.castShadow = true
    m.position.set(c.x, c.y, 0)
    group.add(m)
    return { m, front, ...c, seed: Math.abs(Math.sin(i * 91.7)) }
  })
  return { group, cubes }
}

export const lights = (scene) => {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x14227a, 1.5))
  const sun = new THREE.DirectionalLight(0xffffff, 1.7)
  sun.position.set(-6, 9, 12)
  scene.add(sun)
  return sun
}

/* libera a memória de vídeo de uma cena e remove o canvas dela */
export function release(renderer, scene) {
  scene.traverse((object) => {
    object.geometry?.dispose()
    ;[].concat(object.material ?? []).forEach((material) => {
      material.map?.dispose()
      material.dispose()
    })
  })
  scene.environment?.dispose()
  renderer.dispose()
  renderer.forceContextLoss()
  renderer.domElement.remove()
}

/* cria um canvas novo a cada montagem: um contexto WebGL descartado não pode ser reaproveitado */
export function createCanvas(container, attributes = {}) {
  const canvas = document.createElement('canvas')
  Object.entries(attributes).forEach(([name, value]) => canvas.setAttribute(name, value))
  container.prepend(canvas)
  return canvas
}

export function createRenderer(canvas, maxRatio) {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, maxRatio))
    return renderer
  } catch (error) {
    canvas.remove()
    throw error
  }
}

/* cena presa a um <canvas>; só desenha quando ele está visível */
export function stage(canvas, fov, distance, draw, maxRatio = 1.75) {
  const renderer = createRenderer(canvas, maxRatio)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200)
  camera.position.z = distance
  let visible = false, raf = 0, alive = true
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const render = (t) => {
    if (!alive) return
    draw(t / 1000, camera)
    renderer.render(scene, camera)
  }
  const resize = new ResizeObserver(() => { size(); render(performance.now()) })
  resize.observe(canvas)
  const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  watch.observe(canvas)
  const loop = (t) => {
    if (visible) render(t)
    raf = requestAnimationFrame(loop)
  }
  if (!reducedMotion()) raf = requestAnimationFrame(loop)
  const dispose = () => {
    alive = false
    cancelAnimationFrame(raf)
    resize.disconnect()
    watch.disconnect()
    release(renderer, scene)
  }
  return { renderer, scene, camera, render, dispose }
}
