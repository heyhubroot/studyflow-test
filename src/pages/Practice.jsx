import { useEffect, useRef, useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { Skeleton } from '@astryxdesign/core/Skeleton'
import { Check, X } from 'lucide-react'
import { courseById, practiceFor, TYPE_ORDER, TYPES } from '../data.js'
import { grade, isAnswered } from '../grade.js'
import { Feedback, Question, Slide } from '../ui/Question.jsx'

export function Practice({ courseId, n, startAt }) {
  const course = courseById(courseId)
  const chapter = course.chapters.find((ch) => ch.n === Number(n))
  const all = practiceFor(courseId, n)
  const [types, setTypes] = useState(TYPE_ORDER)
  const [size, setSize] = useState(all.length)
  const set = all.filter((q) => types.includes(q.type)).slice(0, size)
  const [i, setI] = useState(Math.min(Math.max(0, startAt - 1), Math.max(0, all.length - 1)))
  const [answers, setAnswers] = useState({})
  const [results, setResults] = useState({})
  const [hints, setHints] = useState({})
  const [phase, setPhase] = useState('set')
  const [dialog, setDialog] = useState(false)
  const [draft, setDraft] = useState(TYPE_ORDER)
  const [length, setLength] = useState('8')
  const sheet = useRef(null)

  const q = set[i]
  const value = q && answers[q.id]
  const result = q && results[q.id]
  const ready = q && isAnswered(value)

  const answer = (v) => setAnswers((a) => ({ ...a, [q.id]: v }))
  const check = () => setResults((r) => ({ ...r, [q.id]: grade(q, value) }))
  const show = (next) => { setI(next); setPhase('set'); sheet.current?.focus({ preventScroll: true }) }
  const advance = () => (i + 1 < set.length ? show(i + 1) : setPhase('done'))
  const again = () => {
    const drop = (o) => Object.fromEntries(Object.entries(o).filter(([id]) => id !== q.id))
    setResults(drop)
    setAnswers(drop)
  }
  const restart = (only) => {
    const wrong = (x) => results[x.id] && results[x.id].earned < results[x.id].max
    const keep = (o) => (only ? Object.fromEntries(Object.entries(o).filter(([id]) => !wrong(set.find((x) => x.id === id)))) : {})
    const first = only ? set.findIndex(wrong) : 0
    setAnswers(keep)
    setResults(keep)
    show(Math.max(0, first))
  }
  const generate = () => {
    setDialog(false)
    setPhase('writing')
    setTimeout(() => { setTypes(draft); setSize(Number(length)); setAnswers({}); setResults({}); setHints({}); setI(0); setPhase('set') }, 1800)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (phase !== 'set' || dialog || !q || e.metaKey || e.ctrlKey || e.altKey) return
      const typing = e.target.matches('textarea, input:not([type=radio]), select')
      if (e.key === 'Enter' && !e.target.matches('button, a, textarea')) {
        if (result) advance()
        else if (ready) check()
        return
      }
      const pick = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase())
      if (!typing && !result && q.options && e.key.length === 1 && pick >= 0 && pick < q.options.length) answer(pick)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const tally = set.reduce((t, x) => ({ earned: t.earned + (results[x.id]?.earned ?? 0), max: t.max + (results[x.id]?.max ?? 0) }), { earned: 0, max: 0 })
  const missed = set.filter((x) => results[x.id] && results[x.id].earned < results[x.id].max)
  const skipped = set.filter((x) => !results[x.id]).length

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`#/course/${course.id}`}>{course.name}</a><span aria-hidden="true">/</span><span aria-current="page">Chapter {chapter.n}</span></nav>
      <header className="head head--practice">
        <div className="head__text"><h1>{chapter.title}</h1></div>
        <div className="head__actions"><Button label="New set" onClick={() => { setDraft(types); setDialog(true) }} /></div>
      </header>

      {all.length === 0 && phase === 'set' && (
        <div className="panel-empty">
          <EmptyState title={chapter.files.length ? 'No questions written yet' : 'No lecture in this chapter'} headingLevel={2}
            description={chapter.files.length ? `StudyFlow can write a set from ${chapter.files[0].name}. This prototype carries questions for PHA 2104 only.` : 'Add its PDF from the course page to write the first questions.'}
            actions={chapter.files.length ? <Button label="Open PHA 2104, chapter 6" variant="primary" href="#/course/pha2104/6" /> : <Button label="Go to the course" variant="primary" href={`#/course/${course.id}`} />} />
        </div>
      )}

      {phase === 'writing' && (
        <div className="writing" role="status" aria-label="Writing a new set">
          <p>Writing {length} questions from {chapter.files[0]?.name ?? 'this chapter'}</p>
          {[0, 1, 2].map((k) => (
            <div className="writing__q" key={k}>
              <Skeleton width="72%" height={22} radius={1} index={k} />
              <Skeleton width="46%" height={22} radius={1} index={k} />
              <Skeleton width="30%" height={16} radius={1} index={k} />
            </div>
          ))}
        </div>
      )}

      {phase === 'set' && q && (
        <div className="practice">
          <nav className="practice__nav" aria-label="Questions in this set">
            <ol>
              {set.map((x, k) => {
                const r = results[x.id]
                const state = r ? (r.earned === r.max ? 'is-right' : r.earned ? 'is-part' : 'is-wrong') : ''
                return (
                  <li key={x.id}>
                    <button type="button" className={state} aria-current={k === i ? 'step' : undefined} aria-label={`Question ${k + 1}, ${TYPES[x.type]}${r ? `, ${r.earned} of ${r.max} marks` : ''}`} onClick={() => show(k)}>
                      {k + 1}{r && (r.earned === r.max ? <Check size={14} aria-hidden="true" /> : <X size={14} aria-hidden="true" />)}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>

          <div className="sheet" ref={sheet} tabIndex={-1} aria-label={`Question ${i + 1} of ${set.length}`} role="group">
            <p className="sheet__type">{TYPES[q.type]}</p>
            <Question key={q.id + Boolean(result)} q={q} number={i + 1} value={value} onChange={answer} result={result} />
            {result && <div className="sheet__fb"><Feedback q={q} value={value} result={result} /></div>}
            <div className="sheet__foot">
              {result
                ? <><Button label={i + 1 < set.length ? 'Next question' : 'Finish set'} variant="primary" size="lg" onClick={advance} />{result.earned < result.max && <Button label="Try it again" size="lg" variant="ghost" onClick={again} />}</>
                : <><Button label="Check answer" variant="primary" size="lg" isDisabled={!ready} onClick={check} /><Button label="Skip" size="lg" variant="ghost" onClick={advance} /></>}
              {q.options && !result && <span className="keys"><kbd>A</kbd> to <kbd>{'ABCD'[q.options.length - 1]}</kbd> picks, <kbd>Enter</kbd> checks</span>}
            </div>
          </div>

          <aside className="source" aria-labelledby="src-h">
            <h2 id="src-h">From your lecture</h2>
            {result || hints[q.id]
              ? <Slide id={q.source} quote={q.quote} />
              : <div className="source__shut"><p>The slide behind this question opens when you check your answer.</p><Button label="Show it as a hint" size="sm" onClick={() => setHints((h) => ({ ...h, [q.id]: true }))} /></div>}
          </aside>
        </div>
      )}

      {phase === 'set' && all.length > 0 && !q && (
        <div className="panel-empty"><EmptyState title="Nothing of that type in this chapter" headingLevel={2} description="The lecture did not give enough material for these question types." actions={<Button label="Show every type" variant="primary" onClick={() => setTypes(TYPE_ORDER)} />} /></div>
      )}

      {phase === 'done' && (
        <section className="done" aria-labelledby="done-h">
          <div className="done__score"><span className="script-mark script-mark--lg" aria-hidden="true">{tally.earned}<i />{tally.max}</span></div>
          <div className="done__body">
            <h2 id="done-h">{tally.max ? `${tally.earned} of ${tally.max} marks` : 'Nothing answered yet'}</h2>
            <p>{missed.length ? `${missed.length} ${missed.length === 1 ? 'answer' : 'answers'} lost marks.` : tally.max ? 'Full marks on everything you answered.' : 'Every question was skipped.'}{skipped ? ` ${skipped} skipped.` : ''}</p>
            {missed.length > 0 && (
              <ul className="missed">
                {missed.map((x) => <li key={x.id}><button type="button" onClick={() => show(set.indexOf(x))}><span>{x.stem}</span><span className="num">{results[x.id].earned}/{results[x.id].max}</span></button></li>)}
              </ul>
            )}
            <div className="row">
              {missed.length > 0 ? <Button label="Retry the ones you missed" variant="primary" size="lg" onClick={() => restart(true)} /> : <Button label="Start again" variant="primary" size="lg" onClick={() => restart(false)} />}
              <Button label="Back to the course" size="lg" variant="ghost" href={`#/course/${course.id}`} />
            </div>
          </div>
        </section>
      )}

      <Dialog isOpen={dialog} onOpenChange={setDialog} width={460} purpose="form">
        <DialogHeader title="New practice set" onOpenChange={setDialog} />
        <div className="newset">
          <fieldset>
            <legend>Question types</legend>
            {TYPE_ORDER.map((t) => (
              <label key={t} className="check"><input type="checkbox" checked={draft.includes(t)} onChange={(e) => setDraft((d) => (e.target.checked ? [...d, t] : d.filter((x) => x !== t)))} /><span>{TYPES[t]}</span></label>
            ))}
          </fieldset>
          <div className="newset__len"><span id="len">Questions</span>
            <SegmentedControl label="Questions" value={length} onChange={setLength}><SegmentedControlItem value="3" label="3" /><SegmentedControlItem value="5" label="5" /><SegmentedControlItem value="8" label="8" /></SegmentedControl>
          </div>
          <div className="row row--end">
            <Button label="Cancel" variant="ghost" onClick={() => setDialog(false)} />
            <Button label="Write the set" variant="primary" isDisabled={!draft.length || !chapter.files.length} onClick={generate} />
          </div>
        </div>
      </Dialog>
    </>
  )
}
