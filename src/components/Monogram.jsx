import { MG_PATH } from '../data/glyphs.js'

export default function Monogram(props) {
  return (
    <svg viewBox="0 0 88 56" {...props}>
      <path d={MG_PATH} />
    </svg>
  )
}
