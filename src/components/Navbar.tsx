import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Home', 'About', 'Services', 'Contact']

export function Navbar() {
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * .72)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const go = (id: string) => {
    setOpen(false)
    document.querySelector(`#${id.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <header className={`navbar ${visible ? 'navbar-visible' : ''}`}>
      <button className="nav-brand" onClick={() => go('home')} aria-label="Go to home">
        <span className="nav-logo">
          <img src="/images/branding/logo.jpg" alt="SUSMANTH CAPTURES official logo" />
        </span>
        <span className="brand-name">SUSMANTH CAPTURES</span>
      </button>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => <button key={link} onClick={() => go(link)}>{link}</button>)}
      </nav>
      <button className="nav-cta" onClick={() => go('contact')}>BOOK NOW</button>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
      <div className={`mobile-nav ${open ? 'mobile-nav-open' : ''}`}>
        {links.map((link) => <button key={link} onClick={() => go(link)}>{link}</button>)}
        <button className="gold-button" onClick={() => go('contact')}>BOOK NOW</button>
      </div>
    </header>
  )
}
