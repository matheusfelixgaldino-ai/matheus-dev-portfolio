import { useCallback, useEffect, useRef, useState } from 'react'
import Cabinet from './Cabinet.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  const [active, setActive] = useState(0)
  const [picked, setPicked] = useState(() => projects.map(() => 0))
  const list = useRef(null)

  /* o cartão no meio da tela decide o que o fliperama mostra (no celular ele alterna sozinho) */
  useEffect(() => {
    if (innerWidth <= 860) return undefined
    const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(Number(entry.target.dataset.p))
    }), { rootMargin: '-48% 0px -48% 0px' })
    list.current.querySelectorAll('.card').forEach((card) => spy.observe(card))
    return () => spy.disconnect()
  }, [])

  const pick = useCallback((project, photo) => {
    setActive(project)
    setPicked((current) => current.map((value, i) => (i === project ? photo : value)))
  }, [])

  return (
    <section className="others" id="projetos">
      <h2>Outros projetos</h2>
      <div className="arcade">
        <Cabinet active={active} picked={picked} />
        <div className="list" ref={list}>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} index={i} project={project} picked={picked[i]} onPick={pick} />
          ))}
        </div>
      </div>
    </section>
  )
}
