import { motion } from 'framer-motion'

// Wrapper used by every section: gives it an id (for nav links), a heading, and a fade-in on scroll.
export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}>
        <h2 className="heading">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-slate-500 dark:text-slate-400">{subtitle}</p>}
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  )
}
