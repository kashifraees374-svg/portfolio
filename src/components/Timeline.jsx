export default function Timeline({ items }) {
  return (
    <ol className="timeline">{items.map(item => <li key={item.title}>
      <div className="timeline-top"><h3>{item.title}</h3>{item.date && <span>{item.date}</span>}</div>
      <p className="timeline-place">{item.place}</p>{item.note && <p className="timeline-note">{item.note}</p>}
      {item.link && <a href={item.link} target="_blank" rel="noreferrer" className="timeline-link">View credential ↗</a>}
    </li>)}</ol>
  )
}
