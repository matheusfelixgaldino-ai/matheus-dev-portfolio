import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Grana from './components/Grana.jsx'
import Projects from './components/Projects.jsx'
import Technologies from './components/Technologies.jsx'
import Marquee from './components/Marquee.jsx'
import Contact from './components/Contact.jsx'
import useScrollEffects from './effects/useScrollEffects.js'

export default function App() {
  useScrollEffects()

  return (
    <>
      <Intro />
      <a className="skip" href="#projetos">Pular para os projetos</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Grana />
        <Projects />
        <Technologies />
        <Marquee />
        <Contact />
      </main>
    </>
  )
}
