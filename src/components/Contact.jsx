import Icon from './Icon.jsx'
import KeyList from './KeyList.jsx'
import { profile } from '../data/profile.js'
import { social } from '../data/social.js'

export default function Contact() {
  return (
    <section className="contact" id="contato">
      <h2>Vamos conversar</h2>
      <p>Estou aberto a conversas sobre estágio, tecnologia e oportunidades para aprender e colaborar.</p>
      <KeyList className="keys social">
        {social.map(({ name, label, href, color, on, viewBox, path, dark }) => (
          <li key={name} className={dark ? 'escuro' : undefined} style={{ '--c': color, '--on': on }}>
            <a href={href} aria-label={label} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
              <Icon viewBox={viewBox} path={path} />
              <span className="name">{name}</span>
            </a>
          </li>
        ))}
      </KeyList>
      <p className="mail">{profile.email}</p>
      <a className="btn white cv" href={profile.cv} download>Baixar currículo</a>
      <div className="giant" aria-hidden="true"><span>{profile.firstName}</span><span>{profile.lastName}</span></div>
    </section>
  )
}
