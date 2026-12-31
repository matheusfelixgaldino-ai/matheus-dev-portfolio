import { clamp, reducedMotion } from '../lib/motion.js'

const COLS = 100
const ROWS = 99

/* revelação em pixels: segue o ponteiro com inércia e se desfaz ao sair */
export function mountPixelLens(portrait, lens, artUrl) {
  const reduced = reducedMotion()
  const context = lens.getContext('2d')
  const art = new Image()
  art.src = artUrl
  const level = new Float32Array(COLS * ROWS)
  const noise = Float32Array.from({ length: COLS * ROWS }, () => Math.random() - 0.5)
  let W = 0, H = 0, mouse = null, lastInput = -1e9, pos = { x: 50, y: 38 }, radius = 0, visible = true, prev = 0, raf = 0

  const size = () => {
    const rect = portrait.getBoundingClientRect()
    const ratio = Math.min(devicePixelRatio || 1, 2)
    W = lens.width = Math.round(rect.width * ratio)
    H = lens.height = Math.round(rect.height * ratio)
  }
  const resize = new ResizeObserver(size)
  resize.observe(portrait)
  const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
  watch.observe(portrait)

  const point = (e) => { mouse = { x: e.clientX, y: e.clientY }; lastInput = performance.now() }
  const leave = () => { mouse = null }
  const release = (e) => { if (e.pointerType !== 'mouse') mouse = null }
  addEventListener('pointermove', point, { passive: true })
  portrait.addEventListener('pointerdown', point)
  document.addEventListener('pointerleave', leave)
  addEventListener('pointerup', release)
  addEventListener('pointercancel', release)

  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(50, now - prev || 16)
    prev = now
    if (!visible || !W) return
    const rect = portrait.getBoundingClientRect()
    let target = null, want = 0
    if (mouse) {
      const x = (mouse.x - rect.left) / rect.width * COLS
      const y = (mouse.y - rect.top) / rect.height * ROWS
      if (x > -4 && x < COLS + 4 && y > -4 && y < ROWS + 4) { target = { x, y }; want = 19 }
    }
    // depois de uma pausa o efeito passeia sozinho, para mostrar que dá para interagir
    if (!target && !reduced && now - lastInput > 1600) {
      const t = now / 1000
      target = { x: 48 + Math.sin(t * 0.7) * 17, y: 40 + Math.sin(t * 1.1) * 16 }
      want = 13
    }
    const from = { x: pos.x, y: pos.y }
    if (target) {
      if (radius < 0.6) { pos = { ...target }; from.x = pos.x; from.y = pos.y }
      const k = reduced ? 1 : 1 - Math.exp(-dt / 110)
      pos.x += (target.x - pos.x) * k
      pos.y += (target.y - pos.y) * k
    }
    radius += (want - radius) * (reduced ? 1 : 1 - Math.exp(-dt / 180))

    const rise = reduced ? 1 : 1 - Math.exp(-dt / 60)
    const fall = reduced ? 0 : Math.exp(-dt / 260)
    const sx = pos.x - from.x, sy = pos.y - from.y, length = sx * sx + sy * sy
    const cw = W / COLS, ch = H / ROWS
    context.globalCompositeOperation = 'source-over'
    context.clearRect(0, 0, W, H)
    context.fillStyle = '#A9C4FF'
    context.beginPath()
    for (let j = 0, i = 0; j < ROWS; j++) for (let c = 0; c < COLS; c++, i++) {
      // distância até o trajeto entre o quadro anterior e o atual: deixa um rastro em movimentos rápidos
      const t = length ? clamp(((c - from.x) * sx + (j - from.y) * sy) / length) : 0
      const distance = Math.hypot(c - from.x - sx * t, j - from.y - sy * t) + noise[i] * radius * 0.42
      const goal = radius > 0.5 ? clamp((radius - distance) / (radius * 0.28)) : 0
      let v = level[i]
      v = goal > v ? v + (goal - v) * rise : Math.max(goal, v * fall)
      level[i] = v
      if (v > 0.06) {
        const s = Math.min(1, v * 1.08), w = cw * s, h = ch * s
        context.rect(c * cw + (cw - w) / 2, j * ch + (ch - h) / 2, w + (s === 1 ? 0.6 : 0), h + (s === 1 ? 0.6 : 0))
      }
    }
    context.fill()
    if (art.complete && art.naturalWidth) {
      context.globalCompositeOperation = 'source-atop'
      context.imageSmoothingEnabled = false
      context.drawImage(art, 0, 0, W, H)
    }
  }
  raf = requestAnimationFrame(frame)

  return () => {
    cancelAnimationFrame(raf)
    resize.disconnect()
    watch.disconnect()
    removeEventListener('pointermove', point)
    portrait.removeEventListener('pointerdown', point)
    document.removeEventListener('pointerleave', leave)
    removeEventListener('pointerup', release)
    removeEventListener('pointercancel', release)
  }
}
