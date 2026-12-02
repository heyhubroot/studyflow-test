import { accuracyTone } from './format.js'

export function Meter({ value, label }) {
  if (value === null) return <span className="quiet">Not started</span>
  return (
    <span className="meter" role="img" aria-label={`${label}: ${value}%`}>
      <span className="meter__track"><span className={accuracyTone(value)} style={{ '--v': value / 100 }} /></span>
      <span className="meter__val">{value}%</span>
    </span>
  )
}

// The last ten answers, oldest first: filled for right, open for wrong.
export function LastTen({ run }) {
  if (!run) return <span className="quiet">None yet</span>
  const right = [...run].filter((c) => c === '1').length
  return (
    <span className="ten" role="img" aria-label={`${right} of the last ${run.length} answers right`}>
      {[...run].map((c, i) => <i key={i} className={c === '1' ? 'is-hit' : ''} />)}
    </span>
  )
}

export function PageHead({ title, sub, children }) {
  return (
    <header className="head">
      <div className="head__text"><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
      {children && <div className="head__actions">{children}</div>}
    </header>
  )
}
