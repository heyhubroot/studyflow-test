import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { ChevronRight, FileText, Upload } from 'lucide-react'
import { courseById } from '../data.js'
import { LastTen, Meter, PageHead } from '../ui/bits.jsx'
import { daysTo, longDay, slideCount } from '../ui/format.js'
import { Uploads } from '../ui/Uploads.jsx'

export function Course({ id }) {
  const c = courseById(id)
  const [adding, setAdding] = useState(false)
  const [open, setOpen] = useState(null)
  const total = c.chapters.reduce((s, ch) => s + ch.questions, 0)

  return (
    <>
      <PageHead title={c.name} sub={`${c.code}, ${c.lecturer}`}>
        <Button label="Add lectures" icon={<Upload size={16} />} onClick={() => setAdding((v) => !v)} aria-expanded={adding} />
        {c.id === 'pha2104' && <Button label="Sit a mock exam" variant="primary" href="#/exam" />}
      </PageHead>

      <dl className="facts">
        <div><dt>Exam</dt><dd>{longDay(c.exam)}</dd><dd className="quiet">{c.examTime}, {c.room}, in {daysTo(c.exam)} days</dd></div>
        <div><dt>Questions written</dt><dd>{total}</dd><dd className="quiet">from {c.chapters.reduce((s, ch) => s + slideCount(ch), 0)} slides</dd></div>
        <div><dt>Accuracy this week</dt><dd>{c.accuracy === null ? 'No answers yet' : `${c.accuracy}%`}</dd><dd className="quiet">{c.accuracy === null ? 'Start with any chapter' : 'across all question types'}</dd></div>
      </dl>

      {adding && <Uploads targets={c.chapters.map((ch) => ({ value: String(ch.n), label: `${ch.n}. ${ch.title}` }))} />}

      <section className="block" aria-labelledby="ch-h">
        <h2 id="ch-h" className="visually-hidden">Chapters</h2>
        <div className="chapters">
          <div className="chapters__head" aria-hidden="true"><span /><span>Chapter</span><span>Last ten</span><span>Accuracy</span><span /></div>
          {c.chapters.map((ch) => {
            const empty = ch.files.length === 0
            const isOpen = open === ch.n
            return (
              <article key={ch.n} className={`chapter ${empty ? 'is-empty' : ''}`}>
                <span className="chapter__n" aria-hidden="true">{ch.n}</span>
                <div className="chapter__main">
                  <h3>{empty ? ch.title : <a href={`#/course/${c.id}/${ch.n}`}>{ch.title}</a>}</h3>
                  {empty
                    ? <p className="quiet">No lecture here yet. Add its PDF and StudyFlow writes the questions.</p>
                    : (
                      <button type="button" className="disclose" aria-expanded={isOpen} aria-controls={`files-${ch.n}`} onClick={() => setOpen(isOpen ? null : ch.n)}>
                        <ChevronRight size={16} aria-hidden="true" />{ch.files.length} {ch.files.length === 1 ? 'lecture' : 'lectures'}, {ch.questions} questions
                      </button>
                    )}
                  {isOpen && <ul className="chapter__files" id={`files-${ch.n}`}>{ch.files.map((f) => <li key={f.name}><FileText size={16} aria-hidden="true" />{f.name}<span className="quiet">{f.slides} slides</span></li>)}</ul>}
                </div>
                {!empty && <div className="chapter__ten"><LastTen run={ch.last10} /></div>}
                {!empty && <div className="chapter__acc"><Meter value={ch.accuracy} label="Accuracy" /></div>}
                <div className="chapter__go">
                  {empty
                    ? <Button label="Add lecture" size="sm" onClick={() => { setAdding(true); window.scrollTo({ top: 0 }) }} />
                    : <Button label="Practise" size="sm" aria-label={`Practise ${ch.title}`} href={`#/course/${c.id}/${ch.n}`} />}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
