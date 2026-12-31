import { useEffect, useRef } from 'react'
import { mountIntro, skipIntroNow } from '../three/intro.js'

/* abertura: parede de blocos, o MG montando e voando até o logo */
export default function Intro() {
  const box = useRef(null)

  useEffect(() => {
    try {
      return mountIntro(box.current)
    } catch (error) {
      console.warn('Abertura indisponível:', error.message)
      skipIntroNow()
      return undefined
    }
  }, [])

  return (
    <div id="abertura" ref={box}>
      <button type="button" id="pular">Pular abertura</button>
    </div>
  )
}
