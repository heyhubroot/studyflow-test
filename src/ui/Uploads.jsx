import { useEffect, useRef, useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { ProgressBar } from '@astryxdesign/core/ProgressBar'
import { FileText, RotateCcw, Upload, X } from 'lucide-react'

const MAX = 40 * 1024 * 1024
const problem = (f) => (!/\.pdf$/i.test(f.name) ? 'Only PDF files can be read. Export the slides as a PDF and try again.' : f.size > MAX ? 'Larger than 40 MB. Split it or compress it, then try again.' : null)
let nextId = 1

// Queue states follow 21st's Upload Queue. Progress is simulated: nothing leaves the browser.
export function Uploads({ targets, initial = [], dropOpen = true }) {
  const [files, setFiles] = useState(initial)
  const [over, setOver] = useState(false)
  const input = useRef(null)
  const busy = files.some((f) => !f.error && f.progress < 100)

  useEffect(() => {
    if (!busy) return
    const t = setInterval(() => setFiles((all) => all.map((f) => (f.error || f.progress >= 100 ? f : { ...f, progress: Math.min(100, f.progress + 4) }))), 180)
    return () => clearInterval(t)
  }, [busy])

  const add = (list) => setFiles((all) => [...[...list].map((f) => ({ id: `u${nextId++}`, name: f.name, progress: 0, error: problem(f) })), ...all])
  const patch = (id, next) => setFiles((all) => all.map((f) => (f.id === id ? { ...f, ...next } : f)))
  const status = (f) => (f.progress < 35 ? 'Uploading' : f.progress < 100 ? 'Reading slides' : f.chapter ? `Filed under ${targets.find((t) => t.value === f.chapter).label}` : 'Read. Choose a chapter to file it.')

  return (
    <div className="uploads">
      <input ref={input} type="file" accept="application/pdf,.pdf" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      {dropOpen && (
        <div className={`drop ${over ? 'is-over' : ''}`} onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files) }}>
          <p><strong>Drop lecture PDFs here</strong><span>Up to 40 MB each. In this prototype files stay in your browser.</span></p>
          <Button label="Choose files" size="sm" icon={<Upload size={16} />} onClick={() => input.current.click()} />
        </div>
      )}
      {files.length > 0 && (
        <ul className="files" aria-label="Uploads">
          {files.map((f) => (
            <li key={f.id} className={f.error ? 'is-error' : ''}>
              <FileText size={18} aria-hidden="true" />
              <div className="files__main">
                <span className="files__name">{f.name}</span>
                <span className="files__note">{f.error ?? status(f)}</span>
                {!f.error && f.progress < 100 && <ProgressBar label={`${f.name} progress`} isLabelHidden value={f.progress} />}
              </div>
              {f.error && <Button label="Choose another" size="sm" variant="ghost" icon={<RotateCcw size={16} />} onClick={() => { setFiles((all) => all.filter((x) => x.id !== f.id)); input.current.click() }} />}
              {!f.error && f.progress >= 100 && (
                <select className="select" aria-label={`Chapter for ${f.name}`} value={f.chapter ?? ''} onChange={(e) => patch(f.id, { chapter: e.target.value })}>
                  <option value="">Choose chapter</option>
                  {targets.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              )}
              <Button label={`Remove ${f.name}`} isIconOnly size="sm" variant="ghost" icon={<X size={16} />} onClick={() => setFiles((all) => all.filter((x) => x.id !== f.id))} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
