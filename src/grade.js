export function isAnswered(value) {
  return value !== undefined && value !== null && String(value).trim() !== ''
}

// Marks one answer. Written answers earn a mark per scheme point whose terms they contain.
export function grade(q, value) {
  const max = q.marks
  if (!isAnswered(value)) return { earned: 0, max, hits: q.points?.map(() => false) }
  if (q.type === 'mcq' || q.type === 'tf') return { earned: value === q.answer ? max : 0, max }
  if (q.type === 'calc') {
    const n = parseFloat(String(value).replace(',', '.'))
    return { earned: Math.abs(n - q.answer) <= Math.abs(q.answer) * 0.02 ? max : 0, max }
  }
  // shortcut: term matching stands in for the AI marker, replace when a backend exists.
  const text = String(value).toLowerCase().replace(/\s+/g, ' ')
  const hits = q.points.map((p) => p.terms.some((t) => text.includes(t)))
  return { earned: hits.filter(Boolean).length, max, hits }
}

export function gradePaper(questions, answers) {
  const rows = questions.map((q) => ({ q, value: answers[q.id], ...grade(q, answers[q.id]) }))
  return { rows, earned: rows.reduce((s, r) => s + r.earned, 0), max: rows.reduce((s, r) => s + r.max, 0) }
}

export function sumBy(rows, key) {
  const out = new Map()
  for (const r of rows) {
    const k = key(r)
    const t = out.get(k) ?? { earned: 0, max: 0 }
    out.set(k, { earned: t.earned + r.earned, max: t.max + r.max })
  }
  return out
}
