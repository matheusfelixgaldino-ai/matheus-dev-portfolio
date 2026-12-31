import { useEffect, useRef } from 'react'
import PixelPortrait from './PixelPortrait.jsx'
import { education, goal, story } from '../data/profile.js'
import { mountCurtain } from '../effects/curtain.js'

export default function About() {
  const section = useRef(null)
  const curtain = useRef(null)

  useEffect(() => mountCurtain(section.current, curtain.current), [])

  return (
    <section className="about" id="sobre" ref={section}>
      <figure className="photo">
        <PixelPortrait />
      </figure>
      <div className="about-text">
        <h2>Comecei jogando. Hoje eu construo.</h2>
        {/* uma palavra por <span> para o texto acender conforme a rolagem */}
        <p className="story" id="story">
          {story.split(' ').map((word, i) => <span key={i}>{word} </span>)}
        </p>
        <p className="goal">{goal}</p>
        <dl>
          {education.map(({ title, text }) => (
            <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
          ))}
        </dl>
        <p className="also">Português nativo e inglês intermediário.</p>
      </div>
      <canvas className="curtain" ref={curtain} aria-hidden="true" />
    </section>
  )
}
