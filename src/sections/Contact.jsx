import { Mail, Linkedin, Github, Instagram } from 'lucide-react'
import Section from '../components/Section'
export default function Contact({ data }) {
  const c = data.contact
  const items = [
    [Mail, 'Email', c.email, c.email && 'mailto:' + c.email],
    [Linkedin, 'LinkedIn', c.linkedin, c.linkedin],
    [Github, 'GitHub', c.github, c.github],
    [Instagram, 'Instagram', c.instagram, c.instagram]
  ]
  return (
    <Section id="contact" title="Contact">
      <p className="prose">Terbuka untuk peluang magang, kolaborasi, dan diskusi seputar teknologi.</p>
      <div className="grid contact">
        {items.map(([Icon, name, val, href]) => (
          <a key={name} className={'card contact-card' + (href ? '' : ' off')} href={href || undefined} target="_blank" rel="noreferrer">
            <Icon size={20} /><strong>{name}</strong><span>{val || 'Belum diisi. Isi lewat Edit Portfolio.'}</span>
          </a>
        ))}
      </div>
    </Section>
  )
}
