import { useState } from 'react'
import './MiniCalendar.css'

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] // weeks start on Monday
const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

// Compact month calendar: today is outlined, the clicked day is filled.
export default function MiniCalendar() {
  const now = new Date()
  const [view, setView] = useState(new Date(now.getFullYear(), now.getMonth(), 1))
  const [picked, setPicked] = useState(now)
  const blanks = (view.getDay() + 6) % 7 // empty cells before the 1st
  const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
  const cells = [...Array(blanks).fill(null), ...Array.from({ length: count }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))]
  const go = n => setView(new Date(view.getFullYear(), view.getMonth() + n, 1))
  return (
    <section className="mini-cal" aria-label="Calendar">
      <header>
        <button onClick={() => go(-1)} aria-label="Previous month">‹</button>
        <b>{view.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</b>
        <button onClick={() => go(1)} aria-label="Next month">›</button>
      </header>
      <div className="cal-grid">
        {DAYS.map((d, i) => <span key={i} className="cal-dow">{d}</span>)}
        {cells.map((d, i) => d ? (
          <button key={i} className={'cal-day' + (same(d, now) ? ' today' : '') + (same(d, picked) ? ' picked' : '')}
            onClick={() => setPicked(d)} aria-label={d.toDateString()}>{d.getDate()}</button>
        ) : <span key={i} />)}
      </div>
    </section>
  )
}