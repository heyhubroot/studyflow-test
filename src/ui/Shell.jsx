import { useEffect, useRef } from 'react'
import { courses, student } from '../data.js'

export function Wordmark({ href = '#/' }) {
  return (
    <a className="wordmark" href={href} aria-label="StudyFlow home">
      <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="1" width="24" height="16" rx="8" /><path d="M8.5 9.2l3 3 6-6.2" /></svg>
      StudyFlow
    </a>
  )
}

export function Shell({ path, children }) {
  const nav = useRef(null)
  const items = [
    { href: '#/today', label: 'Today', on: path === 'today' },
    ...courses.map((c) => ({ href: `#/course/${c.id}`, label: c.code, title: c.name, on: path.startsWith(`course/${c.id}`) })),
    { href: '#/progress', label: 'Progress', on: path.startsWith('progress') },
  ]
  useEffect(() => {
    const el = nav.current?.querySelector('[aria-current]')
    if (el) nav.current.scrollLeft = el.offsetLeft - 24
  }, [path])

  return (
    <div className="app">
      <button type="button" className="skip" onClick={() => document.getElementById('main')?.focus()}>Skip to content</button>
      <header className="bar">
        <div className="bar__in">
          <Wordmark href="#/today" />
          <nav className="bar__nav" aria-label="Main" ref={nav}>
            {items.map((i) => <a key={i.href} href={i.href} title={i.title} aria-current={i.on ? 'page' : undefined}>{i.label}</a>)}
          </nav>
          <span className="bar__who" title={student.name} role="img" aria-label={`Signed in as ${student.name}`}>{student.initials}</span>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="page">{children}</main>
    </div>
  )
}
