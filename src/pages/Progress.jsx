import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { courseById, courses, matrix, questions, repeats, stats, trend, weeks } from '../data.js'
import { PageHead } from '../ui/bits.jsx'
import { MarksMatrix, TrendChart } from '../ui/Charts.jsx'
import { go } from '../ui/route.js'

const change = (a, b, unit) => (a === b ? 'Same as last week' : `${Math.abs(a - b)}${unit} ${a > b ? 'more' : 'fewer'} than last week`)
const hours = (m) => `${Math.floor(m / 60)} h ${m % 60} min`

export function Progress({ courseId }) {
  const c = courseById(courseId) ?? courses[0]
  const [view, setView] = useState('chart')
  const s = stats[c.id]
  const series = courses.filter((x) => trend[x.id]).map((x) => ({ id: x.id, code: x.code, data: trend[x.id] }))
  const t = trend[c.id]
  const rep = repeats[c.id] ?? []

  return (
    <>
      <PageHead title="Progress" sub={c.name}>
        <SegmentedControl label="Course" value={c.id} onChange={(id) => go(`/progress?course=${id}`)}>
          {courses.map((x) => <SegmentedControlItem key={x.id} value={x.id} label={x.code} />)}
        </SegmentedControl>
      </PageHead>

      {!s ? (
        <div className="panel-empty">
          <EmptyState title={`No answers in ${c.code} yet`} headingLevel={2} description={`${c.chapters[0].questions + c.chapters[1].questions} questions are ready from your lectures. Progress starts with the first one you answer.`} actions={<Button label="Choose a chapter" variant="primary" href={`#/course/${c.id}`} />} />
        </div>
      ) : (
        <>
          <section className="block block--first" aria-labelledby="tr-h">
            <div className="block__head">
              <h2 id="tr-h">Accuracy rose {t.at(-1) - t[0]} points in eight weeks</h2>
              <SegmentedControl label="View" size="sm" value={view} onChange={setView}><SegmentedControlItem value="chart" label="Chart" /><SegmentedControlItem value="table" label="Table" /></SegmentedControl>
            </div>
            <div className="trend">
              {view === 'chart' ? <TrendChart series={series} active={c.id} /> : (
                <div className="scroll-x" tabIndex={0} role="region" aria-label="Weekly accuracy table">
                  <table className="table"><thead><tr><th scope="col">Week of</th>{series.map((x) => <th scope="col" key={x.id}>{x.code}</th>)}</tr></thead><tbody>{weeks.map((w, i) => <tr key={w}><th scope="row">{w}</th>{series.map((x) => <td className="num" key={x.id}>{x.data[i]}%</td>)}</tr>)}</tbody></table>
                </div>
              )}
              <dl className="statcol">
                <div><dt>This week</dt><dd>{t.at(-1)}%</dd><dd className="quiet">{t.at(-1) - t.at(-2)} points on last week</dd></div>
                <div><dt>Questions answered</dt><dd>{s.week}</dd><dd className="quiet">{change(s.week, s.weekBefore, '')}</dd></div>
                <div><dt>Time practising</dt><dd>{hours(s.minutes)}</dd><dd className="quiet">{change(s.minutes, s.minutesBefore, ' min')}</dd></div>
              </dl>
            </div>
          </section>

          <section className="block" aria-labelledby="mx-h">
            <div className="block__head"><h2 id="mx-h">Where the marks go</h2><Legend /></div>
            <MarksMatrix chapters={c.chapters} data={matrix[c.id]} />
          </section>

          <section className="block" aria-labelledby="rp-h">
            <h2 id="rp-h">Missed more than once</h2>
            {rep.length === 0
              ? <p className="quiet">No question in {c.code} has caught you out twice.</p>
              : (
                <ul className="missed missed--links">
                  {rep.map((r) => <li key={r.q}><a href={`#/course/${c.id}/${questions[r.q].chapter}?q=${Number(r.q.slice(1))}`}><span>{questions[r.q].stem}</span><span className="num">wrong {r.wrong} of {r.of}</span></a></li>)}
                </ul>
              )}
          </section>
        </>
      )}
    </>
  )
}

function Legend() {
  return <p className="legend" aria-hidden="true"><span>under 50%</span><i className="s1" /><i className="s2" /><i className="s3" /><i className="s4" /><i className="s5" /><span>86% and over</span></p>
}
