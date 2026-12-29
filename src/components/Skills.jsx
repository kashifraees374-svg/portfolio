import { skills } from '../data'
export default function Skills() {
  return (
    <div className="skills-grid">{skills.map((group,index) => <article key={group.category} className="skill-card">
      <div className="skill-index">{String(index + 1).padStart(2,'0')}</div><h3>{group.category}</h3>
      <div className="tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
    </article>)}</div>
  )
}
