import { useCallback, useEffect, useRef, useState } from 'react'
import Monogram from './Monogram.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { sections } from '../data/profile.js'
import { pauseScroll, scrollToSection, startSmoothScroll } from '../lib/scroll.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const burger = useRef(null)

  /* aplica na hora (e não em um efeito) para a rolagem já estar solta quando um link for seguido */
  const setMenu = useCallback((next) => {
    pauseScroll(next)
    document.documentElement.classList.toggle('menu-aberto', next)
    const main = document.querySelector('main')
    if (main) main.inert = next
    setOpen(next)
  }, [])

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > 12)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  /* links internos de toda a página */
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      const target = link && document.querySelector(link.getAttribute('href'))
      if (!target) return
      event.preventDefault()
      setMenu(false)
      scrollToSection(target)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [setMenu])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setMenu(false)
      burger.current.focus()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open, setMenu])

  return (
    <header className={['top', solid && 'solid', open && 'open'].filter(Boolean).join(' ')}>
      <a className="mg" href="#inicio" aria-label="Matheus Galdino, início">
        <Monogram width="66" height="42" aria-hidden="true" />
      </a>
      <nav id="menu" aria-label="Principal">
        {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <div className="tools">
        <ThemeToggle />
        <button
          type="button"
          id="burger"
          ref={burger}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenu(!open)}
        >
          {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
        </button>
      </div>
    </header>
  )
}
