export default function Section({ id, label, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-heading`}>
      <div className="shell">
        <div className="section-heading">
          <div>{label && <p className="eyebrow"><span /> {label}</p>}<h2 id={`${id}-heading`}>{title}</h2></div>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}
