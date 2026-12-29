import { useState } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'

const links = [['Work','projects'],['Services','services'],['About','about'],['Skills','skills'],['Contact','contact']]

export default function Navbar({ dark, toggleTheme }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Main navigation">
        <a href="#home" className="brand" aria-label="Muhammad Kashif home"><span className="brand-mark">MK</span><span>Kashif<span className="accent">.</span><small>PORTFOLIO</small></span></a>
        <ul className="nav-links">{links.map(([label,id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        <div className="nav-actions">
          <button type="button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} className="icon-button">{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
          <a className="button button-small button-primary nav-hire" href="#contact">Let's talk <ArrowUpRight size={16} /></a>
          <button type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)} className="icon-button mobile-toggle">{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </nav>
      {open && <ul className="shell mobile-menu">{links.map(([label,id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>)}</ul>}
    </header>
  )
}
