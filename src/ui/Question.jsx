import { useId } from 'react'
import { Check, Minus, X } from 'lucide-react'
import { slides } from '../data.js'

const LETTERS = 'ABCD'

// Option keys and roving behaviour follow 21st's Questionnaire (chatcn), rebuilt on native radios.
export function Question({ q, number, value, onChange, result, locked = false, compact = false }) {
  const id = useId()
  const done = Boolean(result)
  const off = done || locked
  const choice = q.type === 'mcq' || q.type === 'tf'

  return (
    <div className={`q ${compact ? 'q--compact' : ''}`}>
      <div className="q__num" aria-hidden="true">{number}</div>
      <div className="q__body">
        <p className="q__stem" id={`${id}-stem`}><span className="visually-hidden">Question {number}. </span>{q.stem}</p>

        {choice && (
          <div className={`opts ${q.type === 'tf' ? 'opts--tf' : ''}`} role="radiogroup" aria-labelledby={`${id}-stem`}>
            {q.options.map((label, i) => {
              const picked = value === i
              const state = !done ? '' : i === q.answer ? 'is-right' : picked ? 'is-wrong' : 'is-rest'
              return (
                <label key={label} className={`opt ${state}`}>
                  <input type="radio" name={id} checked={picked} disabled={off} onChange={() => onChange?.(i)} />
                  <span className="bubble" aria-hidden="true">
                    {state === 'is-right' ? <Check size={16} /> : state === 'is-wrong' ? <X size={16} /> : q.type === 'tf' ? label[0] : LETTERS[i]}
                  </span>
                  <span className="opt__label">{label}</span>
                  {done && i === q.answer && <span className="opt__note">{picked ? 'Your answer, correct' : 'Correct answer'}</span>}
                  {done && picked && i !== q.answer && <span className="opt__note">Your answer</span>}
                </label>
              )
            })}
          </div>
        )}

        {q.type === 'calc' && (
          <div className="calc">
            <label htmlFor={`${id}-calc`}>Answer</label>
            <span className={`calc__box ${done ? (result.earned ? 'is-right' : 'is-wrong') : ''}`}>
              <input id={`${id}-calc`} inputMode="decimal" autoComplete="off" value={value ?? ''} disabled={off} aria-describedby={`${id}-stem`} onChange={(e) => onChange?.(e.target.value)} />
              <span className="calc__unit">{q.unit}</span>
            </span>
          </div>
        )}

        {(q.type === 'short' || q.type === 'theory') && (
          <div className="written">
            <label htmlFor={`${id}-text`} className="visually-hidden">Your answer</label>
            <textarea id={`${id}-text`} className="lined" rows={q.type === 'theory' ? 6 : 3} value={value ?? ''} disabled={off} aria-describedby={`${id}-stem`} placeholder={off ? '' : 'Write your answer'} onChange={(e) => onChange?.(e.target.value)} />
          </div>
        )}
      </div>
      <Marks result={result} max={q.marks} />
    </div>
  )
}

// The right-hand margin: marks available before marking, marks earned after.
export function Marks({ result, max }) {
  if (!result) return <div className="marks"><span className="marks__max">{max} {max === 1 ? 'mark' : 'marks'}</span></div>
  const tone = result.earned === result.max ? 'is-right' : result.earned ? 'is-part' : 'is-wrong'
  return (
    <div className={`marks ${tone}`}>
      <span className="marks__got" aria-label={`${result.earned} of ${result.max} marks`}>{result.earned}<span>/{result.max}</span></span>
    </div>
  )
}

// What the marker writes back: why this answer, the scheme or working, and what to take away.
export function Feedback({ q, value, result }) {
  const full = result.earned === result.max
  const reason = !full && q.why?.[value]
  return (
    <div className={`fb ${full ? 'is-right' : result.earned ? 'is-part' : 'is-wrong'}`} role="status">
      <p className="fb__head">
        {full ? <Check size={18} aria-hidden="true" /> : result.earned ? <Minus size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}
        {full ? 'Correct' : result.earned ? `${result.earned} of ${result.max} marks` : 'Not quite'}
      </p>
      {reason && <p className="fb__why">{reason}</p>}
      {q.points && (
        <ul className="scheme" aria-label="Mark scheme">
          {q.points.map((p, i) => (
            <li key={p.text} className={result.hits[i] ? 'is-hit' : 'is-miss'}>
              {result.hits[i] ? <Check size={16} aria-label="Earned" /> : <X size={16} aria-label="Missed" />}
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
      )}
      {q.steps && <ol className="steps">{q.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
      <p className="fb__explain">{q.explain}</p>
    </div>
  )
}

// A page from the student's own lecture. The highlighter only ever marks the line a question came from.
export function Slide({ id, quote }) {
  const s = slides[id]
  return (
    <figure className="slide">
      <div className="slide__page">
        <p className="slide__title">{s.title}</p>
        <ul>{s.lines.map((line, i) => <li key={line}>{i === quote ? <mark>{line}</mark> : line}</li>)}</ul>
      </div>
      <figcaption>{s.file}, slide {s.slide}</figcaption>
    </figure>
  )
}
