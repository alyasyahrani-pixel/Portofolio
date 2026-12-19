// File besar (foto, thumbnail, CV) disimpan di IndexedDB browser.
const open = () => new Promise((res, rej) => {
  const r = indexedDB.open('alya-portfolio', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('f')
  r.onsuccess = () => res(r.result)
  r.onerror = () => rej(r.error)
})
const run = async (mode, fn) => {
  const db = await open()
  return new Promise((res, rej) => {
    const t = db.transaction('f', mode)
    const q = fn(t.objectStore('f'))
    t.oncomplete = () => res(q.result)
    t.onerror = () => rej(t.error)
  })
}
export const getFile = (k) => run('readonly', (s) => s.get(k)).catch(() => undefined)
export const setFile = (k, v) => run('readwrite', (s) => s.put(v, k))
export const delFile = (k) => run('readwrite', (s) => s.delete(k))
export const toDataURL = (f) => new Promise((res, rej) => {
  const r = new FileReader()
  r.onload = () => res(r.result)
  r.onerror = rej
  r.readAsDataURL(f)
})
