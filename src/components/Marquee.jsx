import { Fragment } from 'react'

const phrases = ['Sites e apps para a web', 'Com apoio de IA', 'Jogos no Roblox']

export default function Marquee() {
  return (
    <div className="marquee" role="img" aria-label="Sites e apps para a web, com apoio de IA, e jogos no Roblox">
      <div id="track" aria-hidden="true">
        {[0, 1, 2].flatMap((round) => phrases.map((phrase) => (
          <Fragment key={`${round}-${phrase}`}><span>{phrase}</span><i /></Fragment>
        )))}
      </div>
    </div>
  )
}
