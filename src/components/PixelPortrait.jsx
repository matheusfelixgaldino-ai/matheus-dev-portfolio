import { useEffect, useRef } from 'react'
import photo from '../assets/img/foto.webp'
import pixelArt from '../assets/img/pixel.webp'
import { mountPixelLens } from '../effects/pixelLens.js'

/* a foto vira pixel art onde o mouse ou o dedo passam */
export default function PixelPortrait() {
  const box = useRef(null)
  const lens = useRef(null)

  useEffect(() => mountPixelLens(box.current, lens.current, pixelArt), [])

  return (
    <div className="portrait" ref={box}>
      <img src={photo} alt="Matheus sorrindo, de óculos e camiseta preta" width="1000" height="992" />
      <canvas ref={lens} aria-hidden="true" />
    </div>
  )
}
