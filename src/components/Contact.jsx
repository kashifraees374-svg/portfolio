import { useState } from 'react'
import { Mail, Send, Github, Linkedin, ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data'

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID

export default function Contact() {
  const [status,setStatus] = useState('idle')
  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const subject = `Portfolio enquiry: ${data.subject}`
    if (!FORM_ID) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.message + '\n\nFrom: ' + data.name + '\nEmail: ' + data.email)}`
      setStatus('draft')
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(`https://formspree.io/f/${FORM_ID}`, { method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data) })
      if (!response.ok) throw new Error('Message not sent')
      setStatus('sent');form.reset()
    } catch { setStatus('error') }
  }
  return (
    <div className="contact-grid">
      <div className="contact-info">
        <h3>Have a role or a project in mind?</h3>
        <p>I'm interested in early-career opportunities in data, Python, AI/ML and web development, as well as practical software projects. I'd love to hear about the problem you're working on.</p>
        <a className="contact-link" href={`mailto:${profile.email}`}><Mail size={20} /><span><small>Email</small><strong>{profile.email}</strong></span><ArrowUpRight size={18}/></a>
        <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={20} /><span><small>GitHub</small><strong>Explore repositories</strong></span><ArrowUpRight size={18}/></a>
        <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /><span><small>LinkedIn</small><strong>Connect professionally</strong></span><ArrowUpRight size={18}/></a>
        <a href={profile.cv} download className="button button-outline"><Download size={18} /> Download CV</a>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <h3>Start a conversation</h3><p>Tell me a little about your opportunity or project.</p>
        <div className="form-row">
          <label>Your name<input autoComplete="name" name="name" placeholder="Jane Smith" required /></label>
          <label>Email address<input autoComplete="email" name="email" type="email" placeholder="jane@company.com" required /></label>
        </div>
        <label>What are you interested in?<select name="subject" defaultValue="Hiring opportunity"><option>Hiring opportunity</option><option>Data & analysis</option><option>Web development</option><option>AI & automation</option><option>Other enquiry</option></select></label>
        <label>Tell me about it<textarea name="message" rows="5" placeholder="Share the role, project or question..." required /></label>
        <button className="button button-primary" type="submit" disabled={status === 'sending'}><Send size={17} /> {status === 'sending' ? 'Sending...' : FORM_ID ? 'Send message' : 'Open email draft'}</button>
        {!FORM_ID && <p className="form-note">This opens your email application with the message filled in.</p>}
        {status === 'sent' && <p className="form-feedback" role="status">Message sent. Thank you!</p>}
        {status === 'draft' && <p className="form-feedback" role="status">Your email draft is ready to send.</p>}
        {status === 'error' && <p className="form-error" role="alert">The message could not be sent. Please use my email link.</p>}
      </form>
    </div>
  )
}
