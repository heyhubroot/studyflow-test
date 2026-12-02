import { useEffect, useRef, useState } from 'react'
import { AlertDialog } from '@astryxdesign/core/AlertDialog'
import { Button } from '@astryxdesign/core/Button'
import { Eye, EyeOff, Flag } from 'lucide-react'
import { courseById, exam, examMarks, TYPES } from '../data.js'
import { isAnswered } from '../grade.js'
import { clock } from '../ui/format.js'
import { Question } from '../ui/Question.jsx'
import { go } from '../ui/route.js'
import { readAttempt, saveAttempt } from '../ui/attempt.js'
import { Wordmark } from '../ui/Shell.jsx'

const FULL = exam.minutes * 60

export function Exam() {
  const course = courseById(exam.courseId)
  const [live, setLive] = useState(() => readAttempt('live'))
  const [left, setLeft] = useState(() => (live ? Math.max(0, Math.ceil((live.endsAt - Date.now()) / 1000)) : FULL))
  const [i, setI] = useState(0)
  const [hide, setHide] = useState(false)
  const [asking, setAsking] = useState(false)
  const sheet = useRef(null)
  const finished = useRef(false)

  const start = () => setLive({ endsAt: Date.now() + FULL * 1000, answers: {}, seconds: {}, flags: {} })
  const finish = (state) => {
    if (finished.current) return
    finished.current = true
    const used = Math.min(FULL, FULL - Math.ceil((state.endsAt - Date.now()) / 1000))
    saveAttempt('done', { answers: state.answers, seconds: state.seconds, secondsUsed: Math.max(0, used) })
    saveAttempt('live', null)
    go('/results')
  }

  const latest = useRef(live)
  useEffect(() => {
    latest.current = live
    if (live && !finished.current) saveAttempt('live', live)
  }, [live])

  // Keyed on the deadline and the question, so typing never restarts the clock.
  const endsAt = live?.endsAt

  useEffect(() => {
    if (!endsAt) return
    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
      setLeft(s)
      if (s === 0) return finish(latest.current)
      const id = exam.questions[i].id
      setLive((x) => ({ ...x, seconds: { ...x.seconds, [id]: (x.seconds[id] ?? 0) + 1 } }))
    }, 1000)
    return () => clearInterval(t)
  }, [endsAt, i])

  if (!live) {
    return (
      <div className="hall">
        <header className="hall__bar"><Wordmark href="#/today" /><a className="hall__leave" href={`#/course/${course.id}`}>Leave</a></header>
        <main className="cover">
          <div className="cover__page">
            <p className="cover__course">{course.code}<br />{course.name}</p>
            <h1>{exam.title}</h1>
            <dl className="cover__facts"><div><dt>Time allowed</dt><dd>{exam.minutes} minutes</dd></div><div><dt>Questions</dt><dd>{exam.questions.length}</dd></div><div><dt>Total marks</dt><dd>{examMarks}</dd></div></dl>
            <ul className="cover__rules">
              <li>Answer all questions, in any order.</li>
              <li>The clock keeps running if you leave the page. Answers are kept.</li>
              <li>Explanations and slides stay closed until you hand in.</li>
            </ul>
            <Button label="Begin" variant="primary" size="lg" onClick={start} />
          </div>
        </main>
      </div>
    )
  }

  const q = exam.questions[i]
  const blank = exam.questions.filter((x) => !isAnswered(live.answers[x.id]))
  const flagged = exam.questions.filter((x) => live.flags[x.id])
  const show = (k) => { setI(k); sheet.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }) }
  const set = (key, v) => setLive((x) => ({ ...x, [key]: { ...x[key], [q.id]: v } }))
  const low = left <= 300

  return (
    <div className="hall">
      <header className="hall__bar">
        <p className="hall__paper"><strong>{exam.title}</strong><span>{course.code}</span></p>
        <div className="hall__clock">
          <span className={low ? 'is-low' : ''} role="timer" aria-label="Time left">{hide && !low ? 'Clock hidden' : clock(left)}</span>
          <Button label={hide ? 'Show clock' : 'Hide clock'} isIconOnly size="sm" variant="ghost" icon={hide ? <Eye size={16} /> : <EyeOff size={16} />} onClick={() => setHide((v) => !v)} />
        </div>
        <button type="button" className="hall__submit" onClick={() => setAsking(true)}>Hand in</button>
      </header>
      <p className="visually-hidden" role="status">{left === 300 ? 'Five minutes left' : ''}</p>

      <main className="hall__main">
        <nav className="answergrid" aria-label="Questions">
          <p><strong>{exam.questions.length - blank.length}</strong> of {exam.questions.length} answered</p>
          <ol>
            {exam.questions.map((x, k) => {
              const ok = isAnswered(live.answers[x.id])
              return (
                <li key={x.id}>
                  <button type="button" className={`${ok ? 'is-done' : ''} ${live.flags[x.id] ? 'is-flag' : ''}`} aria-current={k === i ? 'step' : undefined} aria-label={`Question ${k + 1}, ${ok ? 'answered' : 'not answered'}${live.flags[x.id] ? ', flagged' : ''}`} onClick={() => show(k)}>
                    <span className="bubble">{k + 1}</span>{live.flags[x.id] && <Flag size={14} aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="sheet sheet--exam" ref={sheet} tabIndex={-1} role="group" aria-label={`Question ${i + 1} of ${exam.questions.length}`}>
          <p className="sheet__type">{TYPES[q.type]}</p>
          <Question key={q.id} q={q} number={i + 1} value={live.answers[q.id]} onChange={(v) => set('answers', v)} />
          <div className="sheet__foot">
            <Button label={live.flags[q.id] ? 'Remove flag' : 'Flag'} icon={<Flag size={16} />} variant="ghost" aria-pressed={Boolean(live.flags[q.id])} onClick={() => set('flags', !live.flags[q.id])} />
            <span className="spacer" />
            <Button label="Previous" isDisabled={i === 0} onClick={() => show(i - 1)} />
            {i + 1 < exam.questions.length ? <Button label="Next" variant="primary" onClick={() => show(i + 1)} /> : <Button label="Hand in" variant="primary" onClick={() => setAsking(true)} />}
          </div>
        </div>
      </main>

      <AlertDialog isOpen={asking} onOpenChange={setAsking} title="Hand in this paper?"
        description={`${blank.length ? `${blank.length} ${blank.length === 1 ? 'question is' : 'questions are'} blank. ` : 'Every question is answered. '}${flagged.length ? `${flagged.length} flagged. ` : ''}You cannot change answers afterwards.`}
        cancelLabel="Keep working" actionLabel="Hand in" actionVariant="primary" onAction={() => finish(live)} />
    </div>
  )
}
