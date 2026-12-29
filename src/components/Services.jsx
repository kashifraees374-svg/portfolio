import { Database, Globe2, Layers3, Workflow, ArrowUpRight } from 'lucide-react'
import { services } from '../data'

const icons = [Database, Globe2, Layers3, Workflow]

export default function Services() {
  return (
    <div className="services-grid">
      {services.map((service, index) => {
        const Icon = icons[index]
        return <article key={service.title} className="service-card"><span className="service-icon"><Icon size={25} strokeWidth={1.7} /></span>
          <span className="service-number">0{index + 1}</span><h3>{service.title}</h3><p>{service.description}</p>
          <ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
          <a href="#contact">Discuss a project <ArrowUpRight size={16} /></a>
        </article>
      })}
    </div>
  )
}
