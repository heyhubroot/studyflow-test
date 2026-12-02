import { today } from '../data.js'

export const accuracyTone = (v) => (v < 60 ? 'is-low' : '')
export const parseDay = (iso) => new Date(`${iso}T12:00:00`)
export const daysTo = (iso) => Math.round((parseDay(iso) - parseDay(today)) / 864e5)
export const longDay = (iso) => parseDay(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
export const shortDay = (iso) => parseDay(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
export const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
export const spent = (s) => (s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60 ? `${s % 60} s` : ''}`.trim())
export const slideCount = (chapter) => chapter.files.reduce((n, f) => n + f.slides, 0)
