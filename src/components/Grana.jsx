import screen from '../assets/img/g-desk.webp'
import { grana } from '../data/profile.js'

export default function Grana() {
  return (
    <section className="grana" id="grana">
      <div className="grana-head">
        <h2>Grana.app</h2>
        <p>Quanto você pode gastar hoje, e quantos dias de fôlego isso compra.</p>
        <div className="actions">
          <a className="btn lime" href={grana.demo} target="_blank" rel="noopener noreferrer">Testar com dados de exemplo</a>
          <a className="btn line" href={grana.code} target="_blank" rel="noopener noreferrer">Ver código</a>
        </div>
      </div>
      <div className="screen">
        <img id="desk" src={screen} alt="Tela inicial do Grana.app, com o valor disponível para gastar hoje e o gráfico do mês" width="1024" height="1072" loading="lazy" />
      </div>
    </section>
  )
}
