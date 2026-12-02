import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Upload } from 'lucide-react'
import { courses, examMarks, exam, plan, practiceFor, sampleAttempt, today } from '../data.js'
import { gradePaper } from '../grade.js'
import { readAttempt } from '../ui/attempt.js'
import { LastTen, Meter, PageHead } from '../ui/bits.jsx'
import { daysTo, longDay, parseDay, shortDay } from '../ui/format.js'
import { Uploads } from '../ui/Uploads.jsx'

const days = Array.from({ length: 17 }, (_, i) => {
  const d = parseDay(today)
  d.setDate(d.getDate() + i)
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return { iso, d, weekend: d.getDay() % 6 === 0, exam: courses.find((c) => c.exam === iso), plan: plan[iso] }
})
const initialUploads = [
  { id: 'a', name: 'L13 Adverse reactions.pdf', progress: 46 },
  { id: 'b', name: 'Kidney 2.pdf', progress: 100, chapter: 'phy2301/4' },
]
const targets = courses.flatMap((c) => c.chapters.map((ch) => ({ value: `${c.id}/${ch.n}`, label: `${c.code}, ${ch.title}` })))
const weak = courses.flatMap((c) => c.chapters.filter((ch) => ch.accuracy !== null).map((ch) => ({ c, ch }))).sort((a, b) => a.ch.accuracy - b.ch.accuracy).slice(0, 5)

export function Today() {
  const [adding, setAdding] = useState(false)
  const set = practiceFor('pha2104', 6)
  const attempt = readAttempt('done') ?? sampleAttempt
  const paper = gradePaper(exam.questions, attempt.answers)

  return (
    <>
      <PageHead title={longDay(today)} sub={`Biostatistics is first, in ${daysTo('2026-12-11')} days.`}>
        <Button label="Add lectures" icon={<Upload size={16} />} onClick={() => setAdding((v) => !v)} aria-expanded={adding} />
      </PageHead>

      <section className="runway" aria-label="Plan and exams, 2 to 18 December">
        <ol>
          {days.map(({ iso, d, weekend, exam: ex, plan: p }) => (
            <li key={iso} className={`${weekend ? 'is-weekend' : ''} ${ex ? 'is-exam' : ''} ${iso === today ? 'is-today' : ''} ${!ex && !p ? 'is-empty' : ''}`} aria-current={iso === today ? 'date' : undefined}>
              <span className="runway__day"><span>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</span> <strong>{d.getDate()}</strong></span>
              {ex ? <a href={`#/course/${ex.id}`}><strong>{ex.code}</strong><span>Exam {ex.examTime}</span></a> : <span className="runway__plan">{p}</span>}
            </li>
          ))}
        </ol>
      </section>

      <div className="split">
        <div>
          <section className="resume" aria-labelledby="resume-h">
            <div>
              <h2 id="resume-h">Elimination and clearance</h2>
              <p className="resume__meta">PHA 2104, chapter 6. You stopped at question 3 of {set.length}.</p>
              <p className="resume__stem">{set[2].stem}</p>
              <Button label="Continue practice" variant="primary" size="lg" href="#/course/pha2104/6?q=3" />
            </div>
          </section>

          <section className="block" aria-labelledby="weak-h">
            <h2 id="weak-h">Weakest chapters</h2>
            <div className="scroll-x" tabIndex={0} role="region" aria-labelledby="weak-h">
              <table className="table table--weak">
                <thead><tr><th scope="col">Chapter</th><th scope="col">Last ten</th><th scope="col">Accuracy</th><th scope="col">Practised</th></tr></thead>
                <tbody>
                  {weak.map(({ c, ch }) => (
                    <tr key={c.id + ch.n}>
                      <th scope="row"><a href={`#/course/${c.id}/${ch.n}`}>{ch.title}</a><span>{c.code}, chapter {ch.n}</span></th>
                      <td><LastTen run={ch.last10} /></td>
                      <td><Meter value={ch.accuracy} label={`${ch.title} accuracy`} /></td>
                      <td className="num">{ch.seen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside className="side">
          <section aria-labelledby="up-h">
            <h2 id="up-h">Lectures</h2>
            <Uploads targets={targets} dropOpen={adding} initial={initialUploads} />
          </section>
          <section aria-labelledby="mock-h">
            <h2 id="mock-h">Last mock exam</h2>
            <a className="mocklink" href="#/results">
              <span className="script-mark" aria-label={`${paper.earned} of ${examMarks} marks`}>{paper.earned}<i />{examMarks}</span>
              <span><strong>PHA 2104, {exam.title.toLowerCase()}</strong><span>{attempt.sample ? `Sat on ${attempt.when}. Most marks were lost on chapter 6.` : 'Handed in this session. Open the marked paper.'}</span></span>
            </a>
          </section>
          <section aria-labelledby="ex-h">
            <h2 id="ex-h">Exams</h2>
            <ul className="examlist">
              {[...courses].sort((a, b) => a.exam.localeCompare(b.exam)).map((c) => (
                <li key={c.id}>
                  <a href={`#/course/${c.id}`}><strong>{c.name}</strong><span>{shortDay(c.exam)}, {c.examTime}, {c.room}</span></a>
                  <span className="num">{daysTo(c.exam)} days</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  )
}
