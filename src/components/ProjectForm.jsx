import { useState } from 'react'
import { X } from 'lucide-react'
const statuses = ['Selesai', 'Dikembangkan', 'Konsep']
export default function ProjectForm({ project, thumb, onSave, onClose }) {
  const [p, setP] = useState(project || { id: 'p' + Date.now(), title: '', category: '', status: 'Konsep', desc: '', tech: '', demo: '', github: '' })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(thumb)
  const set = (k) => (e) => setP({ ...p, [k]: e.target.value })
  const pick = (e) => { const f = e.target.files[0]; if (f) { setFile(f); setPreview(URL.createObjectURL(f)) } }
  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={(e) => { e.preventDefault(); onSave(p, file) }}>
        <button type="button" className="icon-btn close" onClick={onClose} aria-label="Tutup"><X size={18} /></button>
        <h3>{project ? 'Edit project' : 'Tambah project'}</h3>
        <label>Nama project<input required value={p.title} onChange={set('title')} /></label>
        <div className="row2">
          <label>Kategori<input value={p.category} onChange={set('category')} placeholder="Web App, IoT, …" /></label>
          <label>Status<select value={p.status} onChange={set('status')}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></label>
        </div>
        <label>Deskripsi<textarea rows={3} value={p.desc} onChange={set('desc')} /></label>
        <label>Teknologi (pisahkan dengan koma)<input value={p.tech} onChange={set('tech')} /></label>
        <label>Link Live Demo (kosongkan jika belum ada)<input value={p.demo} onChange={set('demo')} placeholder="https://…" /></label>
        <label>Link GitHub (kosongkan jika belum ada)<input value={p.github} onChange={set('github')} placeholder="https://github.com/…" /></label>
        <label>Thumbnail<input type="file" accept="image/*" onChange={pick} /></label>
        {preview && <img className="thumb-preview" src={preview} alt="Preview thumbnail" />}
        <button className="btn primary" type="submit">Simpan project</button>
      </form>
    </div>
  )
}
