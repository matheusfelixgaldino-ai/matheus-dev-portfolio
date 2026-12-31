import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/motion.js'

/* lista de teclas em 3D que acendem em onda quando entram na tela */
export default function KeyList({ className = 'keys', toggleOnTouch = false, children }) {
  const list = useRef(null)

  useEffect(() => {
    const element = list.current
    const keys = [...element.children]
    const timers = []
    let watch

    if (!reducedMotion()) {
      watch = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        watch.disconnect()
        keys.forEach((key, i) => {
          timers.push(setTimeout(() => key.classList.add('lit'), 250 + i * 110))
          timers.push(setTimeout(() => key.classList.remove('lit'), 1000 + i * 110))
        })
      }, { threshold: 0.4 })
      watch.observe(element)
    }

    /* no toque não existe "passar o mouse": um toque acende a tecla */
    const toggle = (e) => {
      if (e.pointerType !== 'mouse') e.target.closest('li')?.classList.toggle('lit')
    }
    if (toggleOnTouch) element.addEventListener('pointerdown', toggle)

    return () => {
      watch?.disconnect()
      timers.forEach(clearTimeout)
      keys.forEach((key) => key.classList.remove('lit'))
      element.removeEventListener('pointerdown', toggle)
    }
  }, [toggleOnTouch])

  return <ul className={className} ref={list}>{children}</ul>
}
