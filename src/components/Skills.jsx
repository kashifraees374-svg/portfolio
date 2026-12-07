import { skills } from '../data'

export default function Skills() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {skills.map((group) => (
        <div key={group.category} className="card card-hover">
          <h3 className="font-semibold text-slate-900 dark:text-white">{group.category}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {group.items.map((s) => <span key={s} className="badge">{s}</span>)}
          </div>
        </div>
      ))}
    </div>
  )
}
