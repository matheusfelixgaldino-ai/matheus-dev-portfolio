import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { reducedMotion } from './motion.js'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

/* rolagem suave; devolve a função que desliga tudo */
export function startSmoothScroll() {
  if (reducedMotion()) return () => {}
  lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}

export const pauseScroll = (paused) => {
  if (!lenis) return
  if (paused) lenis.stop()
  else lenis.start()
}

export function scrollToSection(el) {
  if (lenis) lenis.scrollTo(el, { duration: 1.4 })
  else el.scrollIntoView()
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}
