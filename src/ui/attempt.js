// Keeps a paper across reloads within one tab. Storage can be blocked, so failures read as "no paper".
export function readAttempt(kind) {
  try { return JSON.parse(sessionStorage.getItem(`studyflow:${kind}`)) } catch { return null }
}

export function saveAttempt(kind, value) {
  try {
    if (value === null) sessionStorage.removeItem(`studyflow:${kind}`)
    else sessionStorage.setItem(`studyflow:${kind}`, JSON.stringify(value))
  } catch { /* the paper still works, it just will not survive a reload */ }
}
