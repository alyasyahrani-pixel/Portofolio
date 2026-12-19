import { useState } from 'react'
import { Moon, Sun, Pencil, Menu, X } from 'lucide-react'
const links = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects'], ['contact', 'Contact']]
export default function Navbar({ theme, toggle, onEdit, canEdit }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#home" className="logo">Alya</a>
      <nav className={open ? 'links open' : 'links'}>
        {links.map(([id, l]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>)}
      </nav>
      <div className="nav-actions">
        {canEdit && <button className="icon-btn" onClick={onEdit} aria-label="Edit Portfolio" title="Edit Portfolio"><Pencil size={18} /></button>}
        <button className="icon-btn" onClick={toggle} aria-label="Ganti tema">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
        <button className="icon-btn menu" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </header>
  )
}
