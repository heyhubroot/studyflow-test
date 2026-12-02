import { lazy, Suspense, useEffect } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { courseById } from './data.js'
import { Shell } from './ui/Shell.jsx'
import { useRoute } from './ui/route.js'

const Course = lazy(() => import('./pages/Course.jsx').then((m) => ({ default: m.Course })))
const Exam = lazy(() => import('./pages/Exam.jsx').then((m) => ({ default: m.Exam })))
const Landing = lazy(() => import('./pages/Landing.jsx').then((m) => ({ default: m.Landing })))
const Practice = lazy(() => import('./pages/Practice.jsx').then((m) => ({ default: m.Practice })))
const Progress = lazy(() => import('./pages/Progress.jsx').then((m) => ({ default: m.Progress })))
const Results = lazy(() => import('./pages/Results.jsx').then((m) => ({ default: m.Results })))
const Today = lazy(() => import('./pages/Today.jsx').then((m) => ({ default: m.Today })))

const titles = { today: 'Today', exam: 'Mock exam', results: 'Results', progress: 'Progress' }

function screen({ parts, query }) {
  const [a, b, c] = parts
  if (a === 'today') return <Today />
  if (a === 'results') return <Results />
  if (a === 'progress') return <Progress courseId={query.get('course')} />
  const course = a === 'course' && courseById(b)
  if (course && !c) return <Course key={b} id={b} />
  if (course && course.chapters.some((ch) => ch.n === Number(c))) return <Practice key={b + c} courseId={b} n={c} startAt={Number(query.get('q')) || 1} />
  return <div className="panel-empty"><EmptyState title="That page does not exist" headingLevel={1} description="The link may be old, or the course may have been renamed." actions={<Button label="Go to today" variant="primary" href="#/today" />} /></div>
}

export default function App() {
  const route = useRoute()
  const [a, b] = route.parts
  useEffect(() => {
    window.scrollTo(0, 0)
    const name = titles[a] ?? courseById(b)?.name
    document.title = name ? `${name}, StudyFlow` : 'StudyFlow'
  }, [route.path, a, b])

  if (!a) return <Suspense><Landing /></Suspense>
  if (a === 'exam') return <Suspense><Exam /></Suspense>
  return <Shell path={route.path}><Suspense>{screen(route)}</Suspense></Shell>
}
