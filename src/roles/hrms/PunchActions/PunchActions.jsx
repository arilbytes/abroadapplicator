import { useHrms, workedHours } from '../../../context/HrmsContext'

const time = iso => new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
const dur = h => `${Math.floor(h)}h ${String(Math.round((h % 1) * 60)).padStart(2, '0')}m`
const Svg = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

// Login / break / logout. The buttons only enable when the action is valid for today's state:
// idle -> working -> break -> working -> done. Each button press stores a timestamp.
export default function PunchActions() {
  const { rec, state, act, now } = useHrms()
  const lastBreak = rec?.breaks.at(-1)
  const onBreak = state === 'break'
  const status = {
    idle: 'Not punched in today.',
    working: `Working since ${rec && time(rec.in)} · ${rec && dur(workedHours(rec, now))} worked`,
    break: `On break since ${lastBreak && time(lastBreak.start)}`,
    done: `Day ended at ${rec?.out && time(rec.out)} · ${rec && dur(workedHours(rec, now))} worked`,
  }[state]

  return (
    <section className="punch" aria-label="Attendance actions">
      <div className="punch-row">
        <button className="punch-btn in" disabled={state !== 'idle'} onClick={() => act('in')}>
          <Svg><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" /></Svg>
          <span>Punch My Attendance / Login
            <span className="sub">{rec ? `Logged in at ${time(rec.in)}` : 'Mark your login for today'}</span></span>
        </button>
        <button className="punch-btn brk" disabled={state !== 'working' && state !== 'break'} onClick={() => act(onBreak ? 'resume' : 'break')}>
          <Svg><path d="M18 8h1a3 3 0 0 1 0 6h-1M3 8h15v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM7 2v3M11 2v3" /></Svg>
          <span>{onBreak ? 'Back from Break' : 'Going for Break'}
            <span className="sub">{onBreak ? `Break started at ${time(lastBreak.start)}` : lastBreak ? `Last break ${time(lastBreak.start)} to ${time(lastBreak.end)}` : 'Record your break start'}</span></span>
        </button>
        <button className="punch-btn out" disabled={state !== 'working'} onClick={() => act('out')}>
          <Svg><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></Svg>
          <span>End the Day / Logout
            <span className="sub">{state === 'done' ? `Logged out at ${time(rec.out)}` : onBreak ? 'Come back from break first' : 'Record your logout'}</span></span>
        </button>
      </div>
      <p className="punch-status" aria-live="polite">{status}</p>
    </section>
  )
}