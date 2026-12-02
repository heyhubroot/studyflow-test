import assert from 'node:assert/strict'
import test from 'node:test'
import { exam, examMarks, questions, sampleAttempt, slides } from './data.js'
import { grade, gradePaper } from './grade.js'

test('choices, blanks and option zero', () => {
  assert.equal(grade(questions.p1, 2).earned, 1)
  assert.equal(grade(questions.p1, 0).earned, 0)
  assert.equal(grade(questions.p7, 0).earned, 1)
  assert.equal(grade(questions.p7, undefined).earned, 0)
})

test('calculations accept units, commas and 2% rounding', () => {
  for (const v of ['5.54', '5,5', '5.54 h']) assert.equal(grade(questions.p3, v).earned, 3, v)
  for (const v of ['0.18', 'abc', ' ']) assert.equal(grade(questions.p3, v).earned, 0, v)
})

test('written answers earn one mark per scheme point', () => {
  assert.equal(grade(questions.p4, 'The volume of plasma cleared per unit time').earned, 1)
  assert.equal(grade(questions.p6, 'Enzymes saturate, so kinetics become zero order and drug accumulates').earned, 3)
})

test('data is consistent and the sample paper adds up', () => {
  for (const q of Object.values(questions)) {
    assert.ok(slides[q.source].lines[q.quote], q.id)
    if (q.points) assert.equal(q.points.length, q.marks, q.id)
  }
  const paper = gradePaper(exam.questions, sampleAttempt.answers)
  assert.equal(paper.max, examMarks)
  assert.equal(Object.values(sampleAttempt.seconds).reduce((a, b) => a + b), sampleAttempt.secondsUsed)
})
