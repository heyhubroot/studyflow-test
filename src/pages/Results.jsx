import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { courseById, exam, sampleAttempt, TYPE_ORDER, TYPES } from '../data.js'
import { gradePaper, isAnswered, sumBy } from '../grade.js'
import { readAttempt, saveAttempt } from '../ui/attempt.js'
import { spent } from '../ui/format.js'
import { Feedback, Question, Slide } from '../ui/Question.jsx'

export function Results() {
  const attempt = readAttempt('done') ?? sampleAttempt
  const course = courseById(exam.courseId)
  const { rows, earned, max } = gradePaper(exam.questions, attempt.answers)
  const [filter, setFilter] = useState('lost')
  const lost = rows.filter((r) => r.earned < r.max)
  const shown = filter === 'lost' ? lost : rows
  const byChapter = sumBy(rows, (r) => r.q.chapter)
  const byType = sumBy(rows, (r) => r.q.type)
  const worst = [...byChapter].map(([n, t]) => ({ n, gone: t.max - t.earned })).sort((a, b) => b.gone - a.gone)[0]
  const worstTitle = course.chapters.find((c) => c.n === worst.n).title

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`#/course/${course.id}`}>{course.name}</a><span aria-hidden="true">/</span><span aria-current="page">{exam.title}</span></nav>
      <section className="verdict" aria-label="Result">
        <span className="script-mark script-mark--xl" role="img" aria-label={`${earned} of ${max} marks`}>{earned}<i />{max}</span>
        <div className="verdict__text">
          <h1>{max - earned === 0 ? 'Full marks' : `${worst.gone} of the ${max - earned} marks you lost were on chapter ${worst.n}`}</h1>
          <p>{attempt.sample ? `Sat on ${attempt.when}.` : 'Just handed in.'} You used {spent(attempt.secondsUsed)} of {exam.minutes} min.</p>
          <div className="row">
            {max !== earned && <Button label={`Practise ${worstTitle.toLowerCase()}`} variant="primary" size="lg" href={`#/course/${course.id}/${worst.n}`} />}
            <Button label="Sit it again" size="lg" variant="ghost" onClick={() => { saveAttempt('live', null); window.location.hash = '/exam' }} />
          </div>
        </div>
      </section>

      <div className="breakdown">
        <section aria-labelledby="bc-h">
          <h2 id="bc-h">Marks by chapter</h2>
          <ul className="bars">
            {[...byChapter].map(([n, t]) => <MarkBar key={n} label={course.chapters.find((c) => c.n === n).title} {...t} />)}
          </ul>
        </section>
        <section aria-labelledby="bt-h">
          <h2 id="bt-h">Marks by question type</h2>
          <ul className="bars">
            {TYPE_ORDER.filter((t) => byType.has(t)).map((t) => <MarkBar key={t} label={TYPES[t]} {...byType.get(t)} />)}
          </ul>
        </section>
      </div>

      <section className="script" aria-labelledby="script-h">
        <div className="script__head">
          <h2 id="script-h">Your marked paper</h2>
          <SegmentedControl label="Questions shown" value={filter} onChange={setFilter}><SegmentedControlItem value="lost" label={`Lost marks (${lost.length})`} /><SegmentedControlItem value="all" label={`All (${rows.length})`} /></SegmentedControl>
        </div>
        {shown.length === 0 && <div className="panel-empty"><EmptyState title="No marks lost" headingLevel={3} description="Every answer on this paper earned full marks." actions={<Button label="Read the whole paper" onClick={() => setFilter('all')} />} /></div>}
        {shown.map((r) => (
          <article className="script__q" key={r.q.id}>
            <div className="sheet">
              <p className="sheet__type">{TYPES[r.q.type]}{attempt.seconds[r.q.id] ? `, ${spent(attempt.seconds[r.q.id])}` : ''}{isAnswered(r.value) ? '' : ', left blank'}</p>
              <Question q={r.q} number={rows.indexOf(r) + 1} value={r.value} result={r} compact />
              <div className="sheet__fb"><Feedback q={r.q} value={r.value} result={r} /></div>
            </div>
            <Slide id={r.q.source} quote={r.q.quote} />
          </article>
        ))}
      </section>
    </>
  )
}

function MarkBar({ label, earned, max }) {
  return (
    <li>
      <span className="bars__label">{label}</span>
      <span className="bars__track" aria-hidden="true"><span style={{ '--v': earned / max }} className={earned / max < 0.6 ? 'is-low' : ''} /></span>
      <span className={`bars__val ${earned / max < 0.6 ? 'is-low' : ''}`}>{earned}/{max}</span>
    </li>
  )
}
