import { useEffect, useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import { defaultData } from './data/defaultData'
import { getFile, setFile, delFile, toDataURL } from './utils/files'
import Navbar from './components/Navbar'
import EditPanel from './components/EditPanel'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Values from './sections/Values'
import Contact from './sections/Contact'

export default function App() {
  const canEdit = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)
  const [data, setData] = useLocalStorage('alya-data', defaultData)
  const [theme, setTheme] = useLocalStorage('alya-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const [files, setFiles] = useState({})
  const [ready, setReady] = useState(false)
  const [panel, setPanel] = useState(false)

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => {
    (async () => {
      const keys = ['photo', 'cv', ...data.projects.map((p) => 'thumb-' + p.id)]
      const out = {}
      for (const k of keys) { const v = await getFile(k); if (v) out[k] = v }
      setFiles(out); setReady(true)
    })()
  }, [])

  const saveFile = async (key, file) => {
    const url = await toDataURL(file)
    await setFile(key, url)
    setFiles((s) => ({ ...s, [key]: url }))
  }
  const removeFile = async (key) => {
    await delFile(key)
    setFiles((s) => { const n = { ...s }; delete n[key]; return n })
  }
  const ctx = { data, setData, files, saveFile, removeFile, editMode: canEdit }

  if (!ready) return <div className="splash">Memuat portfolio…</div>
  return (
    <>
      <Navbar
        theme={theme}
        toggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        canEdit={canEdit}
        onEdit={() => canEdit && setPanel(true)}
      />
      <main>
        <Hero {...ctx} />
        <About {...ctx} />
        <Skills />
        <Experience {...ctx} />
        <Projects {...ctx} />
        <Values />
        <Contact {...ctx} />
      </main>
      <footer className="footer">© {new Date().getFullYear()} Nur Alya Syahrani</footer>
      {canEdit && panel && <EditPanel {...ctx} onClose={() => setPanel(false)} />}
    </>
  )
}
