import { useEffect, useState } from 'react'
import { ArrowUpRight, ArrowUp, GraduationCap, Briefcase, Award, CheckCircle2 } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import { profile, education, experience, certifications } from './data'

export default function App() {
  const [dark,setDark] = useState(() => localStorage.getItem('theme') !== 'light')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar dark={dark} toggleTheme={() => setDark(!dark)}/>
      <main id="main">
        <Hero />
        <div className="proof-strip"><div className="shell proof-content"><span>MY APPROACH</span><span><CheckCircle2 size={17} /> Practical problem-solving</span><span><CheckCircle2 size={17} /> Evidence-first development</span><span><CheckCircle2 size={17} /> Continuous learning</span></div></div>
        <Section id="projects" label="01 / SELECTED WORK" title="Projects built around real problems." subtitle="A selection of academic, personal and collaborative work, with the scope of each project made clear."><Projects /></Section>
        <Section id="services" label="02 / SERVICES" title="Ways I can contribute." subtitle="I can help turn a defined problem into a practical, maintainable first solution." className="section-alternate"><Services /></Section>
        <Section id="about" label="03 / ABOUT ME" title="Curiosity, code and a commitment to learning." subtitle="I bring a computer science foundation and a practical approach to every project.">
          <div className="about-grid"><div className="about-copy"><p>{profile.about}</p><p>I like working through problems from the first question to a usable result: understand the data, choose the right approach, build and test, then make it easier for people to use. I'm continuing to deepen my skills through hands-on projects.</p><a href="#contact" className="button button-outline">Get in touch <ArrowUpRight size={17}/></a></div>
            <div className="about-facts"><div><GraduationCap size={23}/><span><small>Education</small><strong>University of Swabi</strong>BS Computer Science</span></div><div><Briefcase size={23}/><span><small>Career interests</small><strong>Data · AI · Software</strong>Early-career opportunities</span></div><div><Award size={23}/><span><small>Learning focus</small><strong>Building real projects</strong>Practical, testable outcomes</span></div></div></div>
          <div className="journey-grid"><div><h3 className="subheading"><Briefcase size={20}/> Experience</h3><Timeline items={experience}/></div><div><h3 className="subheading"><GraduationCap size={20}/> Education</h3><Timeline items={education}/><h3 className="subheading credential-heading"><Award size={20}/> Certification</h3><Timeline items={certifications}/></div></div>
        </Section>
        <Section id="skills" label="04 / TECHNICAL TOOLKIT" title="Tools I work with." subtitle="Languages, frameworks and tools used in my projects and coursework." className="section-alternate"><Skills /></Section>
        <Section id="contact" label="05 / CONTACT" title="Let's build something useful." subtitle="For hiring, internships, collaboration or a project enquiry, reach out directly."><Contact /></Section>
      </main>
      <footer className="site-footer"><div className="shell footer-grid"><div><strong>Muhammad Kashif<span className="accent">.</span></strong><p>Data · AI · Software development</p></div><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top <ArrowUp size={16}/></a></div></footer>
    </>
  )
}
