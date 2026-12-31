import { useEffect, useRef } from 'react'
import Monogram from './Monogram.jsx'
import { profile } from '../data/profile.js'
import { mountHero } from '../three/hero.js'

export default function Hero() {
  const stage = useRef(null)

  useEffect(() => {
    try {
      return mountHero(stage.current)
    } catch (error) {
      console.warn('Sem 3D neste aparelho:', error.message)
      return undefined
    }
  }, [])

  return (
    <section className="hero" id="inicio">
      <div className="stage" ref={stage}>
        {/* aparece apenas quando o aparelho não consegue desenhar em 3D */}
        <Monogram className="mg-flat" role="img" aria-label="MG" />
      </div>
      <div className="intro">
        <h1><span className="l1">{profile.firstName}</span> <span className="l2">{profile.lastName}</span></h1>
        <p>{profile.role}</p>
      </div>
    </section>
  )
}
