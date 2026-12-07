import { useState } from 'react'
import { Mail, Send, Github, Linkedin } from 'lucide-react'
import { profile } from '../data'

// Set VITE_FORMSPREE_ID in a .env file (get an ID free at formspree.io) so messages arrive in your inbox.
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault() // stop the browser's default page reload
    const form = e.target
    const data = Object.fromEntries(new FormData(form))
    if (!FORM_ID) { // fallback: open the visitor's email app, so the form works even before setup
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + data.name)}&body=${encodeURIComponent(data.message + '\n\n' + data.email)}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error()
      setStatus('sent'); form.reset()
    } catch { setStatus('error') }
  }

  const field = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 dark:border-white/15 dark:bg-white/5'
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <p className="text-slate-600 dark:text-slate-400">Have a project, an internship or a freelance idea? Send me a message and I'll get back to you.</p>
        <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-violet-500"><Mail size={18} /> {profile.email}</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-violet-500"><Github size={18} /> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-violet-500"><Linkedin size={18} /> LinkedIn</a>
      </div>
      <form onSubmit={handleSubmit} className="card space-y-4">
        <label className="block text-sm">Name<input name="name" required className={field + ' mt-1'} /></label>
        <label className="block text-sm">Email<input name="email" type="email" required className={field + ' mt-1'} /></label>
        <label className="block text-sm">Message<textarea name="message" rows="4" required className={field + ' mt-1'} /></label>
        <button disabled={status === 'sending'} className="btn btn-primary"><Send size={16} /> {status === 'sending' ? 'Sending...' : 'Send Message'}</button>
        {status === 'sent' && <p role="status" className="text-sm text-emerald-500">Message sent. Thank you!</p>}
        {status === 'error' && <p role="alert" className="text-sm text-red-500">Something went wrong. Please email me directly.</p>}
      </form>
    </div>
  )
}
