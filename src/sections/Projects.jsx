import { useState } from 'react'
import { Plus, Pencil, Trash2, ExternalLink, Github, X, ImageOff } from 'lucide-react'
import Section from '../components/Section'
import ProjectForm from '../components/ProjectForm'

const Link = ({ href, icon, children }) => href
  ? <a className="btn ghost sm" href={href} target="_blank" rel="noreferrer">{icon}{children}</a>
  : <button className="btn ghost sm" disabled title="Link belum diisi">{icon}{children}</button>

export default function Projects({ data, setData, files, saveFile, removeFile, editMode }) {
  const [form, setForm] = useState(null) // null | 'new' | project
  const [detail, setDetail] = useState(null)
  const save = async (p, file) => {
    const exists = data.projects.some((x) => x.id === p.id)
    setData({ ...data, projects: exists ? data.projects.map((x) => (x.id === p.id ? p : x)) : [...data.projects, p] })
    if (file) await saveFile('thumb-' + p.id, file)
    setForm(null)
  }
  const del = async (p) => {
    if (!confirm(`Hapus project "${p.title}"?`)) return
    setData({ ...data, projects: data.projects.filter((x) => x.id !== p.id) })
    await removeFile('thumb-' + p.id)
  }
  return (
    <Section id="projects" title="Featured projects">
      <div className="proj-head">
        <p className="muted">Status tiap project ditandai: selesai, masih dikembangkan, atau baru berupa konsep.</p>
        {editMode && <button className="btn primary sm" onClick={() => setForm('new')}><Plus size={14} /> Tambah project</button>}
      </div>
      {data.projects.length === 0 && <p className="empty">Belum ada project. Klik "Tambah project" untuk memulai.</p>}
      <div className="grid">
        {data.projects.map((p) => (
          <article key={p.id} className="card">
            <div className="thumb">{files['thumb-' + p.id] ? <img src={files['thumb-' + p.id]} alt={p.title} /> : <ImageOff size={28} />}</div>
            <div className="card-body">
              <div className="meta"><span>{p.category}</span><span className={'status ' + p.status}>{p.status}</span></div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <p className="tech">{p.tech}</p>
              <div className="btns">
                <button className="btn primary sm" onClick={() => setDetail(p)}>View Details</button>
                <Link href={p.demo} icon={<ExternalLink size={14} />}>Live Demo</Link>
                <Link href={p.github} icon={<Github size={14} />}>GitHub</Link>
              </div>
              {editMode && <div className="btns manage">
                <button className="btn ghost sm" onClick={() => setForm(p)}><Pencil size={14} /> Edit</button>
                <button className="btn ghost sm danger" onClick={() => del(p)}><Trash2 size={14} /> Hapus</button>
              </div>}
            </div>
          </article>
        ))}
      </div>
      {form && <ProjectForm project={form === 'new' ? null : form} thumb={form !== 'new' ? files['thumb-' + form.id] : null} onSave={save} onClose={() => setForm(null)} />}
      {detail && (
        <div className="overlay" onClick={() => setDetail(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn close" onClick={() => setDetail(null)} aria-label="Tutup"><X size={18} /></button>
            {files['thumb-' + detail.id] && <img className="thumb-preview" src={files['thumb-' + detail.id]} alt={detail.title} />}
            <div className="meta"><span>{detail.category}</span><span className={'status ' + detail.status}>{detail.status}</span></div>
            <h3>{detail.title}</h3>
            <p>{detail.desc}</p>
            <ul className="chips">{detail.tech.split(',').map((t) => t.trim()).filter(Boolean).map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      )}
    </Section>
  )
}
