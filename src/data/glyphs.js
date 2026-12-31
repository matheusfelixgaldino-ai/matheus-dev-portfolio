/* o monograma MG em blocos, usado no logo e nos modelos 3D */
export const GLYPHS = [
  ['10001', '11011', '10101', '10001', '10001', '10001', '10001'],
  ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
]

export const MG_PATH = GLYPHS.map((glyph, k) =>
  glyph.map((row, j) =>
    [...row].map((v, i) => (v === '1' ? `M${k * 48 + i * 8} ${j * 8}h8v8h-8z` : '')).join(''),
  ).join(''),
).join('')
