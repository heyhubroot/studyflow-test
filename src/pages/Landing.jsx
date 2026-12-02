import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { courses, exam, examMarks, matrix, questions, slides, TYPE_ORDER, TYPES } from '../data.js'
import { grade, isAnswered } from '../grade.js'
import { LastTen, Meter } from '../ui/bits.jsx'
import { MarksMatrix } from '../ui/Charts.jsx'
import { Feedback, Question, Slide } from '../ui/Question.jsx'
import { Wordmark } from '../ui/Shell.jsx'

const pha = courses[0]
const five = { mcq: 'p1', tf: 'p2', short: 'p4', theory: 'p6', calc: 'p3' }

export function Landing() {
  return (
    <div className="landing">
      <header className="lbar"><Wordmark /><Button label="Open the demo" size="md" href="#/today" /></header>
      <main>
        <section className="hero">
          <div className="hero__text">
            <h1>Your lectures,<br />set as an exam</h1>
            <p>StudyFlow writes questions from your PDFs and marks every answer.</p>
            <Button label="Open the demo" variant="primary" size="lg" href="#/today" />
          </div>
          <LiveQuestion />
        </section>

        <section className="lsec five" aria-labelledby="five-h">
          <h2 id="five-h">One lecture, five kinds of question</h2>
          <FiveTypes />
        </section>

        <section className="inks" aria-labelledby="inks-h">
          <div className="inks__in">
            <h2 id="inks-h">Read a marked page by its ink</h2>
            <ul>
              <li className="ink-print"><strong>Mint is the paper.</strong><span>Questions, margins and marks available.</span></li>
              <li className="ink-biro"><strong>Blue is you.</strong><span>Everything you pick, type or calculate.</span></li>
              <li className="ink-pen"><strong>Red is the marker.</strong><span>Why that option fails, not only that it did.</span></li>
              <li className="ink-light"><strong><mark>Yellow is your lecturer.</mark></strong><span>The exact line the question came from.</span></li>
            </ul>
          </div>
        </section>

        <section className="lsec mockband" aria-labelledby="mock-h">
          <div className="mockband__text">
            <h2 id="mock-h">Sit it before it counts</h2>
            <p>Timed papers across every chapter. No hints until you hand in.</p>
          </div>
          <div className="mockband__paper" aria-hidden="true">
            <p className="cover__course">{pha.code}<br />{pha.name}</p>
            <p className="mockband__title">{exam.title}</p>
            <dl className="cover__facts"><div><dt>Time allowed</dt><dd>{exam.minutes} minutes</dd></div><div><dt>Questions</dt><dd>{exam.questions.length}</dd></div><div><dt>Total marks</dt><dd>{examMarks}</dd></div></dl>
          </div>
        </section>

        <section className="lsec" aria-labelledby="file-h">
          <h2 id="file-h">Filed by course, then chapter</h2>
          <div className="scroll-x" tabIndex={0} role="region" aria-labelledby="file-h">
            <table className="table table--lg">
              <thead><tr><th scope="col">{pha.name}</th><th scope="col">Lectures</th><th scope="col">Last ten answers</th><th scope="col">Accuracy</th></tr></thead>
              <tbody>{pha.chapters.slice(2, 7).map((c) => <tr key={c.n}><th scope="row">{c.title}</th><td>{c.files.map((f) => f.name).join(', ')}</td><td><LastTen run={c.last10} /></td><td><Meter value={c.accuracy} label="Accuracy" /></td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="lsec" aria-labelledby="mx-h">
          <h2 id="mx-h">See which questions cost you marks</h2>
          <MarksMatrix chapters={pha.chapters.slice(2, 7)} data={matrix.pha2104.slice(2, 7)} />
        </section>

        <section className="close">
          <h2>Start with the lecture you understood least</h2>
          <Button label="Open the demo" variant="primary" size="lg" href="#/today" />
        </section>
      </main>
      <footer className="lfoot"><Wordmark /><p>A design prototype. Courses, students and results are sample data.</p></footer>
    </div>
  )
}

function LiveQuestion() {
  const q = questions.p1
  const [value, setValue] = useState()
  const [result, setResult] = useState(null)
  return (
    <div className="live" aria-label="Try a question" role="group">
      <div className="sheet">
        <p className="sheet__type">{slides[q.source].file}, slide {slides[q.source].slide}</p>
        <Question q={q} number={1} value={value} onChange={setValue} result={result} />
        {result && <div className="sheet__fb"><Feedback q={q} value={value} result={result} /></div>}
        <div className="sheet__foot">
          {result ? <Button label="Try another answer" size="lg" onClick={() => { setResult(null); setValue(undefined) }} /> : <Button label="Check answer" size="lg" isDisabled={!isAnswered(value)} onClick={() => setResult(grade(q, value))} />}
        </div>
      </div>
    </div>
  )
}

function FiveTypes() {
  const [type, setType] = useState('calc')
  const q = questions[five[type]]
  return (
    <div className="five__grid">
      <div className="five__src"><Slide id={q.source} quote={q.quote} /></div>
      <div className="five__q">
        <div className="five__tabs"><SegmentedControl label="Question type" value={type} onChange={setType}>{TYPE_ORDER.map((t) => <SegmentedControlItem key={t} value={t} label={TYPES[t]} />)}</SegmentedControl></div>
        <div className="sheet"><Question key={q.id} q={q} number={TYPE_ORDER.indexOf(type) + 1} locked /></div>
      </div>
    </div>
  )
}
