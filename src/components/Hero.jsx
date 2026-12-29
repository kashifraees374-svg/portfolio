import { Github, Linkedin, Download, ArrowRight, MapPin, Code2, Database, BrainCircuit, ArrowUpRight } from 'lucide-react'
import { profile } from '../data'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span /> COMPUTER SCIENCE · PAKISTAN</div>
          <p className="hero-name">Hi, I'm {profile.name}.</p>
          <h1>Turning ideas and data into <em>practical software.</em></h1>
          <p className="hero-intro">{profile.summary}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">Explore my work <ArrowRight size={19} /></a>
            <a href={profile.cv} download className="button button-outline"><Download size={18} /> Download CV</a>
          </div>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={13} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={13} /></a>
            <span><MapPin size={17} /> {profile.location}</span>
          </div>
        </div>
        <aside className="profile-panel" aria-label="Professional focus">
          <div className="profile-panel-top"><span className="profile-monogram">MK<span>.</span></span><span className="profile-index">01 / PROFILE</span></div>
          <p className="profile-caption">MY FOCUS</p>
          <h2>{profile.title}</h2>
          <div className="focus-list">
            <div><Database size={22} /><span><strong>Data & analysis</strong><small>Python, SQL, practical insights</small></span></div>
            <div><Code2 size={22} /><span><strong>Web applications</strong><small>React, responsive UI, REST APIs</small></span></div>
            <div><BrainCircuit size={22} /><span><strong>AI & automation</strong><small>Machine learning and workflow prototypes</small></span></div>
          </div>
          <div className="profile-panel-footer"><span className="status-dot" /> Open to discussing opportunities</div>
        </aside>
      </div>
    </section>
  )
}
