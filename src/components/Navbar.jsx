import { useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'

const links = ['About', 'Skills', 'Projects', 'Education', 'Experience', 'Certifications', 'Contact']

export default function Navbar({ dark, toggleTheme }) {
  const [open, setOpen] = useState(false) // mobile menu state
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-slate-50/80 backdrop-blur-md dark:border-white/10 dark:bg-[#0a0a0f]/80">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-mono text-sm font-semibold text-slate-900 dark:text-white">kashif<span className="text-violet-500">.dev</span></a>
        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="transition hover:text-violet-500">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} aria-label="Toggle theme" className="rounded-lg p-2 hover:bg-slate-200 dark:hover:bg-white/10">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="rounded-lg p-2 hover:bg-slate-200 dark:hover:bg-white/10 lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-white/10 dark:bg-[#0a0a0f] lg:hidden">
          {links.map((l) => (
            <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="block py-2">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
