import { useEffect, useState } from 'react'

/* sol e lua em pixels: um se transforma no outro */
const SUN = ['....#....', '.#.....#.', '...###...', '..#####..', '#.#####.#', '..#####..', '...###...', '.#.....#.', '....#....']
const MOON = ['...###...', '..###....', '.###.....', '.###.....', '.###.....', '.####....', '.#####.##', '..######.', '...####..']
const CELLS = Array.from({ length: 81 }, (_, n) => ({ x: n % 9, y: Math.floor(n / 9) }))

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('tema', theme)
    } catch {
      // o tema continua alternando mesmo se o navegador bloquear o armazenamento
    }
  }, [dark])

  const icon = dark ? SUN : MOON

  return (
    <button type="button" id="theme" onClick={() => setDark((value) => !value)} aria-label={dark ? 'Ativar modo claro' : 'Ativar modo escuro'}>
      <svg viewBox="0 0 27 27" aria-hidden="true">
        {CELLS.map(({ x, y }) => (
          <rect
            key={`${x}-${y}`}
            x={x * 3}
            y={y * 3}
            width="3.05"
            height="3.05"
            className={icon[y][x] === '#' ? 'on' : undefined}
            style={{ transitionDelay: `${(x + y) * 16}ms` }}
          />
        ))}
      </svg>
    </button>
  )
}
