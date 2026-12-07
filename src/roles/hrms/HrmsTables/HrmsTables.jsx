// import { useState } from 'react'
// import { Panel } from '../../../components'
// import { COMPLAINTS_REQUESTS, ANNOUNCEMENTS, EMPLOYEE_STATUS, EMPLOYEE_STATUSES } from '../../../data/hrms'

// // text -> badge colour class (see HRMSDashboard.css)
// const BADGE = {
//   High: 'high', Medium: 'medium', Low: 'low',
//   Open: 'open', Pending: 'open', 'In progress': 'progress', Resolved: 'done',
//   Published: 'done', Scheduled: 'progress', Draft: 'low',
//   'Active PIP': 'pip', Leave: 'leave', Resignated: 'resigned', 'Blocked / Suspended': 'blocked', 'Notice Period': 'notice',
// }
// const Badge = ({ text }) => <span className={'badge ' + (BADGE[text] || 'low')}>{text}</span>
// const date = iso => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
// const Actions = ({ items }) => <span className="hr-actions">{items.map(i => <button key={i} className="link">{i}</button>)}</span>

// function HrTable({ head, rows }) {
//   return (
//     <div className="tscroll"><table>
//       <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
//       <tbody>{rows.map(r => <tr key={r.id}>{r.cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
//     </table></div>
//   )
// }

// export function ComplaintsTable() {
//   const rows = COMPLAINTS_REQUESTS.map(r => ({ id: r.id, cells: [r.employee, r.type, r.subject, date(r.date), <Badge text={r.priority} />, <Badge text={r.status} />, <Actions items={['View', 'Reply']} />] }))
//   return (
//     <Panel title="Complaints & Requests" action="View all">
//       <HrTable head={['Employee Name', 'Request / Complaint Type', 'Subject', 'Submission Date', 'Priority', 'Status', 'Actions']} rows={rows} />
//     </Panel>
//   )
// }

// export function AnnouncementsTable() {
//   const rows = ANNOUNCEMENTS.map(a => ({ id: a.id, cells: [a.title, a.description, date(a.date), a.audience, <Badge text={a.status} />, <Actions items={['Edit', 'Unpublish']} />] }))
//   return (
//     <Panel title="Announcements" action="View all">
//       <HrTable head={['Announcement Title', 'Description', 'Published Date', 'Target Audience', 'Status', 'Actions']} rows={rows} />
//     </Panel>
//   )
// }

// export function EmployeeStatusTable() {
//   const [filter, setFilter] = useState('All')
//   const count = s => EMPLOYEE_STATUS.filter(e => e.status === s).length
//   const shown = EMPLOYEE_STATUS.filter(e => filter === 'All' || e.status === filter)
//   const rows = shown.map(e => ({ id: e.id, cells: [e.name, e.id, e.department, e.designation, <Badge text={e.status} />, date(e.updated), <Actions items={['View', 'Update']} />] }))
//   return (
//     <Panel title="Employee Status" action="View all">
//       <div className="hr-chips" role="group" aria-label="Filter by status">
//         {['All', ...EMPLOYEE_STATUSES].map(s => (
//           <button key={s} className={'hr-chip' + (filter === s ? ' on' : '')} onClick={() => setFilter(s)}>
//             {s} ({s === 'All' ? EMPLOYEE_STATUS.length : count(s)})
//           </button>
//         ))}
//       </div>
//       <HrTable head={['Employee Name', 'Employee ID', 'Department', 'Designation', 'Current Status', 'Last Updated', 'Actions']} rows={rows} />
//     </Panel>
    
//   )
// }

import { useState } from 'react'
import { Panel } from '../../../components'
import { COMPLAINTS_REQUESTS, ANNOUNCEMENTS, EMPLOYEE_STATUS, EMPLOYEE_STATUSES } from '../../../data/hrms'

// text -> badge colour class (see HRMSDashboard.css)
const BADGE = {
  High: 'high', Medium: 'medium', Low: 'low',
  Open: 'open', Pending: 'open', 'In progress': 'progress', Resolved: 'done',
  Published: 'done', Scheduled: 'progress', Draft: 'low',
  'Active PIP': 'pip', Leave: 'leave', Resignated: 'resigned', 'Blocked / Suspended': 'blocked', 'Notice Period': 'notice',
}
const Badge = ({ text }) => <span className={'badge ' + (BADGE[text] || 'low')}>{text}</span>
const date = iso => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
const Actions = ({ items }) => <span className="hr-actions">{items.map(i => <button key={i} className="link">{i}</button>)}</span>

function HrTable({ head, rows }) {
  return (
    <div className="tscroll"><table>
      <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map(r => <tr key={r.id}>{r.cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
    </table></div>
  )
}

export function ComplaintsTable() {
  const rows = COMPLAINTS_REQUESTS.map(r => ({ id: r.id, cells: [r.employee, r.type, r.subject, date(r.date), <Badge text={r.priority} />, <Badge text={r.status} />, <Actions items={['View', 'Reply']} />] }))
  return (
    <Panel title="Complaints & Requests" action="View all">
      <HrTable head={['Employee Name', 'Request / Complaint Type', 'Subject', 'Submission Date', 'Priority', 'Status', 'Actions']} rows={rows} />
    </Panel>
  )
}

export function AnnouncementsTable() {
  const rows = ANNOUNCEMENTS.map(a => ({ id: a.id, cells: [a.title, a.description, date(a.date), a.audience, <Badge text={a.status} />, <Actions items={['Edit', 'Unpublish']} />] }))
  return (
    <Panel title="Announcements" action="View all">
      <HrTable head={['Announcement Title', 'Description', 'Published Date', 'Target Audience', 'Status', 'Actions']} rows={rows} />
    </Panel>
  )
}

export function EmployeeStatusTable() {
  const [filter, setFilter] = useState('All')
  const count = s => EMPLOYEE_STATUS.filter(e => e.status === s).length
  const shown = EMPLOYEE_STATUS.filter(e => filter === 'All' || e.status === filter)
  const rows = shown.map(e => ({ id: e.id, cells: [e.name, e.id, e.department, e.designation, <Badge text={e.status} />, date(e.updated), <Actions items={['View', 'Update']} />] }))
  return (
    <Panel title="Employee Status" action="View all">
      <div className="hr-chips" role="group" aria-label="Filter by status">
        {['All', ...EMPLOYEE_STATUSES].map(s => (
          <button key={s} className={'hr-chip' + (filter === s ? ' on' : '')} onClick={() => setFilter(s)}>
            {s} ({s === 'All' ? EMPLOYEE_STATUS.length : count(s)})
          </button>
        ))}
      </div>
      <HrTable head={['Employee Name', 'Employee ID', 'Department', 'Designation', 'Current Status', 'Last Updated', 'Actions']} rows={rows} />
    </Panel>
  )
}

// Compact list versions for the narrow right-hand column next to the attendance table
export function ComplaintsPanel() {
  return (
    <Panel title="Grievances / Complaints" action="View all">
      <ul className="hr-list">
        {COMPLAINTS_REQUESTS.map(c => (
          <li key={c.id}><div><b>{c.subject}</b><span className="muted small">{c.employee} · {c.type}</span></div><Badge text={c.status} /></li>
        ))}
      </ul>
    </Panel>
  )
}

export function AnnouncementsPanel() {
  return (
    <Panel title="Announcements" action="View all">
      <ul className="hr-list">
        {ANNOUNCEMENTS.map(a => (
          <li key={a.id}><div><b>{a.title}</b><span className="muted small">{a.audience} · {date(a.date)}</span></div><Badge text={a.status} /></li>
        ))}
      </ul>
    </Panel>
  )
}