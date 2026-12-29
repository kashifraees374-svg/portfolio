import { useState } from 'react'
import { ArrowUpRight, Github, ExternalLink, Database, BrainCircuit, Code2, Gamepad2, UtensilsCrossed, GraduationCap, Workflow, Truck, ChevronDown } from 'lucide-react'
import { projects } from '../data'

const icons = { data: Database, ai: BrainCircuit, software: Code2, game: Gamepad2, food: UtensilsCrossed, education: GraduationCap, automation: Workflow, delivery: Truck }
const categories = ['All projects','Data','AI & automation','Web & software']

function ProjectCard({ project, index }) {
  const [expanded,setExpanded] = useState(false)
  const Icon = icons[project.icon] || Code2
  return (
    <article className="project-card">
      <div className={`project-visual visual-${project.icon}`}>
        <span className="project-seq">PROJECT / {String(index + 1).padStart(2,'0')}</span>
        <span className="project-icon"><Icon size={40} strokeWidth={1.4} /></span>
        <div className="project-visual-detail"><strong>{project.highlight}</strong><span>{project.highlightLabel}</span></div>
      </div>
      <div className="project-body">
        <div className="project-overline"><span>{project.category}</span><span>{project.status}</span></div>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <button type="button" className="project-detail-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? 'Hide project details' : 'Project details'} <ChevronDown size={17} className={expanded ? 'rotated' : ''} />
        </button>
        {expanded && <div className="project-detail"><h4>Scope & contribution</h4><p>{project.detail}</p></div>}
        <div className="project-links">
          {project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo <ArrowUpRight size={13} /></a>}
          {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>}
          {!project.live && <span className="link-unavailable">Demo not published</span>}
          {!project.github && <span className="link-unavailable">Case study only</span>}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [category,setCategory] = useState('All projects')
  const filtered = category === 'All projects' ? projects : projects.filter(project => project.category === category)
  return (
    <>
      <div className="project-toolbar">
        <div className="filter-list" aria-label="Project categories">{categories.map(item => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? 'filter-active' : ''}>{item}</button>)}</div>
        <span className="muted small" aria-live="polite">{filtered.length} projects</span>
      </div>
      <div className="projects-grid">{filtered.map(project => <ProjectCard key={project.title} project={project} index={projects.indexOf(project)} />)}</div>
    </>
  )
}
