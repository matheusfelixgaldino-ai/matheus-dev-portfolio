import { clamp } from '../lib/motion.js'

/* cortina de pixels: o mergulho do claro para o escuro no fim do "Sobre mim" */
export function mountCurtain(section, canvas) {
  const context = canvas.getContext('2d')
  let cells = [], cell = 48, last = -1

  const draw = () => {
    const p = clamp((innerHeight - section.getBoundingClientRect().bottom) / (innerHeight * 0.85))
    if (Math.abs(p - last) < 0.002) return
    last = p
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#03082B'
    cells.forEach((c) => {
      const v = clamp((p * 1.62 - c.at) / 0.2)
      if (v <= 0) return
      const s = cell * v
      context.fillRect(c.x + (cell - s) / 2, c.y + (cell - s) / 2, s + 1, s + 1)
    })
  }

  const size = () => {
    canvas.width = section.clientWidth
    canvas.height = Math.min(innerHeight, section.offsetHeight)
    canvas.style.height = `${canvas.height}px`
    cell = innerWidth < 700 ? 30 : 56
    const cols = Math.ceil(canvas.width / cell), rows = Math.ceil(canvas.height / cell)
    cells = []
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      cells.push({ x: i * cell, y: j * cell, at: (1 - (j + 1) / rows) + Math.random() * 0.42 })
    }
    last = -1
    draw()
  }

  const resize = new ResizeObserver(size)
  resize.observe(section)
  addEventListener('scroll', draw, { passive: true })

  return () => {
    resize.disconnect()
    removeEventListener('scroll', draw)
  }
}
