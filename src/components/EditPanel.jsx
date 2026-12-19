import { X, Plus, Trash2, Upload } from 'lucide-react'
import { defaultData } from '../data/defaultData'

function ListEditor({ label, items, onChange, add }) {
  const upd = (id, k, v) => onChange(items.map((i) => (i.id === id ? { ...i, [k]: v } : i)))
  return (
    <fieldset>
      <legend>{label}</legend>
      {items.map((i) => (
        <div key={i.id} className="edit-card">
          <input value={i.title} onChange={(e) => upd(i.id, 'title', e.target.value)} placeholder="Judul / posisi" />
          <input value={i.org} onChange={(e) => upd(i.id, 'org', e.target.value)} placeholder="Institusi / perusahaan" />
          <input value={i.period} onChange={(e) => upd(i.id, 'period', e.target.value)} placeholder="Periode" />
          <textarea rows={3} value={i.desc} onChange={(e) => upd(i.id, 'desc', e.target.value)} placeholder="Deskripsi" />
          <button className="btn ghost danger" onClick={() => onChange(items.filter((x) => x.id !== i.id))}><Trash2 size={14} /> Hapus</button>
        </div>
      ))}
      <button className="btn ghost" onClick={() => onChange([...items, { id: add + Date.now(), title: '', org: '', period: '', desc: '' }])}><Plus size={14} /> Tambah</button>
    </fieldset>
  )
}

export default function EditPanel({ data, setData, files, saveFile, removeFile, onClose }) {
  const set = (k, v) => setData({ ...data, [k]: v })
  const reset = async () => {
    if (!confirm('Kembalikan semua konten ke awal? Foto, CV, dan thumbnail juga akan dihapus.')) return
    for (const k of Object.keys(files)) await removeFile(k)
    setData(defaultData)
  }
  const onCV = (e) => { const f = e.target.files[0]; if (f && f.type === 'application/pdf') saveFile('cv', f); else if (f) alert('CV harus berformat PDF.') }
  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head"><h3>Edit Portfolio</h3><button className="icon-btn" onClick={onClose} aria-label="Tutup"><X size={18} /></button></div>
        <p className="note">Perubahan tersimpan otomatis di browser ini saja. Tidak ada backend, jadi data tidak ikut ke perangkat lain. Untuk project, gunakan tombol tambah/edit di bagian Projects.</p>

        <fieldset>
          <legend>Foto profil</legend>
          {files.photo && <img className="thumb-preview" src={files.photo} alt="Foto profil saat ini" />}
          <label className="btn ghost"><Upload size={14} /> {files.photo ? 'Ganti foto' : 'Upload foto'}
            <input hidden type="file" accept="image/*" onChange={(e) => e.target.files[0] && saveFile('photo', e.target.files[0])} /></label>
          {files.photo && <button className="btn ghost danger" onClick={() => removeFile('photo')}><Trash2 size={14} /> Hapus foto</button>}
        </fieldset>

        <fieldset>
          <legend>CV (PDF)</legend>
          <p className="muted">{files.cv ? 'CV sudah diunggah.' : 'Belum ada CV.'}</p>
          <label className="btn ghost"><Upload size={14} /> {files.cv ? 'Ganti CV' : 'Upload CV'}<input hidden type="file" accept="application/pdf" onChange={onCV} /></label>
          {files.cv && <button className="btn ghost danger" onClick={() => removeFile('cv')}><Trash2 size={14} /> Hapus CV</button>}
        </fieldset>

        <fieldset>
          <legend>About me</legend>
          <textarea rows={9} value={data.about} onChange={(e) => set('about', e.target.value)} />
          <p className="muted">Pisahkan paragraf dengan satu baris kosong.</p>
        </fieldset>

        <ListEditor label="Pengalaman kerja" items={data.experience} onChange={(v) => set('experience', v)} add="e" />
        <ListEditor label="Pendidikan" items={data.education} onChange={(v) => set('education', v)} add="d" />

        <fieldset>
          <legend>Kontak</legend>
          {['email', 'linkedin', 'github', 'instagram'].map((k) => (
            <label key={k}>{k}<input value={data.contact[k]} onChange={(e) => set('contact', { ...data.contact, [k]: e.target.value })}
              placeholder={k === 'email' ? 'nama@email.com' : 'https://…'} /></label>
          ))}
        </fieldset>
        <button className="btn ghost danger" onClick={reset}>Reset ke konten awal</button>
      </aside>
    </div>
  )
}
