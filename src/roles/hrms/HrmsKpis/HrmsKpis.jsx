// import { useHrms, HOURS } from '../../../context/HrmsContext'

// const ICONS = {
//   calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//   check: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//   half: <><circle cx="12" cy="12" r="9" /><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></>,
//   quarter: <><circle cx="12" cy="12" r="9" /><path d="M12 12V3a9 9 0 0 1 9 9z" fill="currentColor" /></>,
//   absent: <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>,
//   file: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
//   clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
// }
// const Icon = ({ name }) => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
// )

// // The seven HRMS cards. Same card look as every other dashboard (.kpis / .kpi); values come from the current month's records.
// export default function HrmsKpis() {
//   const { stats: s, now } = useHrms()
//   const month = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
//   const cards = [
//     ['Days This Month', s.days, month, 'calendar'],
//     ['My Attendance', s.attendance, `Full days (${HOURS.full}h+)`, 'check'],
//     ['My Half Days', s.half, 'Half days', 'half'],
//     ['My Quarters', s.quarter, 'Quarter days', 'quarter'],
//     ['My Absence', s.absent, 'Absent days', 'absent'],
//     ['My Applications', s.applications, 'Submitted this month', 'file'],
//     ['My Pending Applications', s.pending, 'Awaiting action', 'clock'],
//   ]
//   return (
//     <div className="kpis">
//       {cards.map(([label, value, note, icon]) => (
//         <div className="kpi" key={label}>
//           <span className="kpi-l hr-label"><Icon name={icon} />{label}</span>
//           <strong>{value}</strong>
//           <span className="muted small">{note}</span>
//         </div>
//       ))}
//     </div>
//   )
// }


import { useHrms, HOURS } from '../../../context/HrmsContext'

const ICONS = {
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
  half: <><circle cx="12" cy="12" r="9" /><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></>,
  quarter: <><circle cx="12" cy="12" r="9" /><path d="M12 12V3a9 9 0 0 1 9 9z" fill="currentColor" /></>,
  absent: <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>,
  file: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  today: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
}

const Icon = ({ name }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {ICONS[name]}
  </svg>
)

export default function HrmsKpis() {
  const {
    stats: s,
    quarterStats: q,
    todayStats: t,
    now,
  } = useHrms()

  const month = now.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  })

  const cards = [
    ['Today', t.status, 'Current attendance status', 'today'],
    ['Days This Month', s.days, month, 'calendar'],
    ['Monthly Attendance', s.attendance, `Full days (${HOURS.full}h+)`, 'check'],
    [`Quarter ${q.quarter} Attendance`, q.attendance, 'Full days this quarter', 'check'],
    ['Half Days', s.half, 'This month', 'half'],
    ['Quarter Days', s.quarter, 'This month', 'quarter'],
    ['Absences', s.absent, 'This month', 'absent'],
    ['Applications', s.applications, 'Submitted this month', 'file'],
    ['Pending Applications', s.pending, 'Awaiting action', 'clock'],
  ]

  return (
    <div className="kpis">
      {cards.map(([label, value, note, icon]) => (
        <div className="kpi" key={label}>
          <span className="kpi-l hr-label">
            <Icon name={icon} />
            {label}
          </span>

          <strong>{value}</strong>

          <span className="muted small">{note}</span>
        </div>
      ))}
    </div>
  )
}
