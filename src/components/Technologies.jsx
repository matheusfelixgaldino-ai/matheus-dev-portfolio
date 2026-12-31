import Icon from './Icon.jsx'
import KeyList from './KeyList.jsx'
import { technologies } from '../data/technologies.js'

export default function Technologies() {
  return (
    <section className="techs" id="tecnologias">
      <h2>Tecnologias que eu uso</h2>
      <KeyList toggleOnTouch>
        {technologies.map(({ name, color, on, viewBox, path }) => (
          <li key={name} style={{ '--c': color, '--on': on }}>
            <Icon viewBox={viewBox} path={path} />
            {name}
          </li>
        ))}
      </KeyList>
    </section>
  )
}
