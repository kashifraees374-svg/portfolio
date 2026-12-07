import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import { profile, education, experience, certifications } from './data'

export default function App() {
  // Dark by default; remember the visitor's choice.
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <>
      <Navbar dark={dark} toggleTheme={() => setDark(!dark)} />
      <main>
        <Hero />
        <Section id="about" title="About Me" subtitle="Who I am and what I build.">
          <p className="max-w-3xl text-slate-600 dark:text-slate-400">
            I'm a Computer Science graduate from the University of Swabi, Pakistan, focused on AI/ML and full-stack development. I enjoy turning ideas into working software, from computer vision systems and AI-powered recruitment tools to responsive web platforms. I also founded Khyber Quick, a local delivery service in KPK.
          </p>
        </Section>
        <Section id="skills" title="Technical Skills" subtitle="Technologies I work with."><Skills /></Section>
        <Section id="projects" title="Featured Projects" subtitle="Selected work across web, AI and data."><Projects /></Section>
        <Section id="education" title="Education"><Timeline items={education} /></Section>
        <Section id="experience" title="Professional Journey"><Timeline items={experience} /></Section>
        <Section id="certifications" title="Certifications"><Timeline items={certifications} /></Section>
        <Section id="contact" title="Contact Me"><Contact /></Section>
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-white/10">
        © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.
      </footer>
    </>
  )
}
