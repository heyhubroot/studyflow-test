import { useState } from 'react'
import { TYPE_ORDER, TYPES, weeks } from '../data.js'

const W = 760, H = 330, L = 64, R = 124, T = 16, B = 32
const x = (i) => L + (i * (W - L - R)) / (weeks.length - 1)
const y = (v) => T + ((100 - v) * (H - T - B)) / 60
const line = (s) => s.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join('')

// One course argued in biro, the others kept as context. Y runs 40 to 100 and is labelled as such.
export function TrendChart({ series, active }) {
  const [at, setAt] = useState(null)
  const focus = series.find((s) => s.id === active)
  const rest = series.filter((s) => s.id !== active)
  const last = weeks.length - 1
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - box.left) / box.width) * W
    setAt(Math.max(0, Math.min(last, Math.round(((px - L) / (W - L - R)) * last))))
  }
  const key = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      setAt((v) => Math.max(0, Math.min(last, (v ?? last) + (e.key === 'ArrowRight' ? 1 : -1))))
    }
  }
  return (
    <div className="chart" onPointerMove={move} onPointerLeave={() => setAt(null)} onKeyDown={key} onFocus={() => setAt(last)} onBlur={() => setAt(null)} tabIndex={0} role="group" aria-label={`Weekly accuracy for ${focus.code}. Use the arrow keys to read each week.`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${focus.code} accuracy went from ${focus.data[0]}% to ${focus.data[last]}% over eight weeks`}>
        {[40, 60, 80, 100].map((v) => <g key={v}><line className="chart__grid" x1={L} x2={W - R} y1={y(v)} y2={y(v)} /><text className="chart__tick" x={L - 8} y={y(v) + 4} textAnchor="end">{v}%</text></g>)}
        {weeks.map((w, i) => <text key={w} className={`chart__tick ${i % 2 ? '' : 'chart__tick--odd'}`} x={x(i)} y={H - 8} textAnchor="middle">{w}</text>)}
        {at !== null && <line className="chart__cross" x1={x(at)} x2={x(at)} y1={T} y2={H - B} />}
        {rest.map((s) => <g key={s.id}><path className="chart__rest" d={line(s.data)} /><text className="chart__end" x={x(last) + 10} y={y(s.data[last]) + 4}>{s.code}</text></g>)}
        <path className="chart__line" d={line(focus.data)} />
        <circle className="chart__dot" cx={x(at ?? last)} cy={y(focus.data[at ?? last])} r="5" />
        <text className="chart__end is-on" x={x(last) + 10} y={y(focus.data[last]) + 4}>{focus.code}</text>
      </svg>
      {at !== null && (
        <div className={`tip ${at > 4 ? 'is-left' : ''}`} style={{ left: `${(x(at) / W) * 100}%` }} role="status">
          <span>Week of {weeks[at]}</span>
          {[focus, ...rest].map((s) => <span key={s.id}><strong>{s.data[at]}%</strong> {s.code}</span>)}
        </div>
      )}
    </div>
  )
}

const step = (v) => (v === null ? '' : `s${v < 50 ? 1 : v < 62 ? 2 : v < 74 ? 3 : v < 86 ? 4 : 5}`)

export function MarksMatrix({ chapters, data }) {
  return (
    <div className="scroll-x" tabIndex={0} role="region" aria-label="Accuracy by chapter and question type">
      <table className="matrix">
        <thead><tr><th scope="col">Chapter</th>{TYPE_ORDER.map((t) => <th scope="col" key={t}>{TYPES[t]}</th>)}</tr></thead>
        <tbody>
          {chapters.map((c, i) => (
            <tr key={c.n}>
              <th scope="row">{c.title}</th>
              {data[i].map((v, k) => <td key={k} className={step(v)}>{v === null ? <span className="visually-hidden">No answers</span> : `${v}%`}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
