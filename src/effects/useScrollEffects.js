import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { reducedMotion } from '../lib/motion.js'

/* animações ligadas à rolagem: nome na capa, tela do Grana.app, faixa, história e nome gigante */
export default function useScrollEffects() {
  useEffect(() => {
    if (reducedMotion()) return undefined

    const context = gsap.context(() => {
      const scrub = (target, from, to, trigger, start, end) =>
        gsap.fromTo(target, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: 0.6 } })

      scrub('.l1', { x: 0 }, { x: () => -innerWidth * 0.04 }, '.hero', 'top top', 'bottom top')
      scrub('.l2', { x: 0 }, { x: () => innerWidth * 0.04 }, '.hero', 'top top', 'bottom top')
      scrub('#desk', { rotateX: 34, scale: 0.82, y: 40 }, { rotateX: 0, scale: 1, y: 0 }, '.screen', 'top bottom', 'top 18%')
      scrub('#track', { x: 0 }, { x: () => -document.querySelector('#track').scrollWidth / 3 }, '.marquee', 'top bottom', 'bottom top')

      gsap.fromTo('#story span', { opacity: 0.22 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '#story', start: 'top 85%', end: 'bottom 50%', scrub: true },
      })

      gsap.utils.toArray('.giant span').forEach((el, i) =>
        scrub(el, { xPercent: i ? 24 : -24 }, { xPercent: 0 }, '.giant', 'top bottom', 'bottom bottom'))
    })

    let alive = true
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh())

    return () => {
      alive = false
      context.revert()
    }
  }, [])
}
