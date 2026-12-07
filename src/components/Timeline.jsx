// Reusable list used by Education, Experience and Certifications.
export default function Timeline({ items }) {
  return (
    <ol className="space-y-5 border-l border-slate-300 pl-6 dark:border-white/15">
      {items.map((it) => (
        <li key={it.title} className="relative">
          <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-500" />
          <div className="card">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold text-slate-900 dark:text-white">{it.title}</h3>
              {it.date && <span className="font-mono text-xs text-violet-500">{it.date}</span>}
            </div>
            <p className="text-sm text-slate-500">{it.place}</p>
            {it.note && <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{it.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
