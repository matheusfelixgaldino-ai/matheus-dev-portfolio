import { useEffect, useRef } from 'react'
import { projects } from '../data/projects.js'
import { mountCabinet } from '../three/cabinet.js'

/* fliperama 3D: a tela acompanha o projeto em foco e a foto escolhida */
export default function Cabinet({ active, picked }) {
  const box = useRef(null)
  const scene = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    try {
      scene.current = mountCabinet(box.current, projects)
    } catch (error) {
      root.classList.add('sem-fliperama')
      console.warn('Sem 3D neste aparelho:', error.message)
    }
    return () => {
      scene.current?.dispose()
      scene.current = null
    }
  }, [])

  useEffect(() => {
    scene.current?.show(active, projects[active].photos[picked[active]].src)
  }, [active, picked])

  return <div className="cabinet" ref={box} />
}
