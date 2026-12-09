
// import { HrmsProvider } from '../../context/HrmsContext'
// import HrmsKpis from '../HrmsKpis/HrmsKpis'
// import PunchActions from '../PunchActions/PunchActions'
// import Attendance from '../../admin/Attendance/Attendance'
// import './MyAttendance.css'

// function MyAttendanceContent() {
//   return (
//     <div className="my-attendance-page">

//       <div className="my-attendance-header">
//         <div>
//           <h2>My Attendance</h2>
//           <p>
//             Track your daily attendance, working hours
//             and attendance history.
//           </p>
//         </div>
//       </div>

//       {/* Existing attendance KPI cards */}
//       <section className="my-attendance-kpis">
//         <HrmsKpis />
//       </section>

//       {/* Existing login, break and logout functionality */}
//       <section className="my-attendance-punch">
//         <div className="my-attendance-section-heading">
//           <div>
//             <h3>Attendance Punch</h3>
//             <p>Record your daily login, breaks and logout.</p>
//           </div>
//         </div>

//         <PunchActions />
//       </section>

//       {/* Existing attendance records */}
//       <section className="my-attendance-history">
//         <div className="my-attendance-section-heading">
//           <div>
//             <h3>Attendance History</h3>
//             <p>View and track your attendance records.</p>
//           </div>
//         </div>

//         <Attendance />
//       </section>

//     </div>
//   )
// }

// export default function MyAttendance() {
//   return (
//     <HrmsProvider>
//       <MyAttendanceContent />
//     </HrmsProvider>
//   )
// }


// import { HrmsProvider, useHrms, workedHours, attendanceStatus, ymd } from '../../../context/HrmsContext'
// import HrmsKpis from '../HrmsKpis/HrmsKpis'
// import PunchActions from '../PunchActions/PunchActions'
// import './MyAttendance.css'

// const formatTime = iso => {
//   if (!iso) return '—'

//   return new Date(iso).toLocaleTimeString('en-IN', {
//     hour: 'numeric',
//     minute: '2-digit',
//   })
// }

// const formatDate = key => {
//   return new Date(`${key}T00:00:00`).toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// const duration = hours => {
//   const h = Math.floor(hours)
//   const m = Math.round((hours % 1) * 60)

//   return `${h}h ${String(m).padStart(2, '0')}m`
// }

// function MyAttendanceContent() {
//   const {
//     records,
//     now,
//     todayStats,
//     state,
//   } = useHrms()

//   const entries = Object.entries(records)
//     .sort(([a], [b]) => b.localeCompare(a))

//   const todayKey = ymd(now)

//   const statusClass = status => {
//     if (status === 'Present') return 'present'
//     if (status === 'Half Day') return 'half'
//     if (status === 'Quarter Day') return 'quarter'
//     if (status === 'In Progress') return 'progress'
//     return 'absent'
//   }

//   return (
//     <div className="my-attendance-page">

//       {/* Today's attendance summary */}
//       <section className="attendance-today">
//         <div className="attendance-today-heading">
//           <div>
//             <span className="attendance-eyebrow">TODAY'S OVERVIEW</span>
//             <h3>Daily Attendance</h3>
//             <p>
//               {now.toLocaleDateString('en-IN', {
//                 weekday: 'long',
//                 day: 'numeric',
//                 month: 'long',
//                 year: 'numeric',
//               })}
//             </p>
//           </div>

//           <div className="attendance-hours">
//             <span>Working hours</span>
//             <strong>{duration(todayStats.hours)}</strong>
//           </div>
//         </div>

//         <div className="attendance-today-details">
//           <div>
//             <span>Login time</span>
//             <strong>{formatTime(todayStats.login)}</strong>
//           </div>

//           <div>
//             <span>Logout time</span>
//             <strong>{formatTime(todayStats.logout)}</strong>
//           </div>

//           <div>
//             <span>Attendance status</span>
//             <strong>{todayStats.status}</strong>
//           </div>
//         </div>
//       </section>


//       {/* Punch actions */}
//       <section className="my-attendance-punch">
//         <div className="attendance-section-heading">
//           <div>
//             <h3>Attendance Punch</h3>
//             <p>Record your login, breaks and end-of-day logout.</p>
//           </div>
//         </div>

//         <PunchActions />
//       </section>

//       {/* Personal attendance history */}
//       <section className="my-attendance-history">
//         <div className="attendance-section-heading">
//           <div>
//             <h3>Attendance History</h3>
//             <p>Your recorded attendance by date.</p>
//           </div>

//           <span className="attendance-record-count">
//             {entries.length} records
//           </span>
//         </div>

//         <div className="attendance-history-table-wrap">
//           <table className="attendance-history-table">
//             <thead>
//               <tr>
//                 <th>Date</th>
//                 <th>Login</th>
//                 <th>Logout</th>
//                 <th>Working Hours</th>
//                 <th>Status</th>
//               </tr>
//             </thead>

//             <tbody>
//               {entries.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="attendance-empty">
//                     No attendance records available.
//                   </td>
//                 </tr>
//               ) : (
//                 entries.map(([key, rec]) => {
//                   const hours = workedHours(rec, now)

//                   const status = key === todayKey
//                     ? todayStats.status
//                     : attendanceStatus(rec, now)

//                   return (
//                     <tr key={key}>
//                       <td>{formatDate(key)}</td>
//                       <td>{formatTime(rec.in)}</td>
//                       <td>{formatTime(rec.out)}</td>
//                       <td>{duration(hours)}</td>
//                       <td>
//                         <span className={`attendance-status ${statusClass(status)}`}>
//                           {status}
//                         </span>
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </section>

//     </div>
//   )
// }

// export default function MyAttendance() {
//   return (
//     <HrmsProvider>
//       <MyAttendanceContent />
//     </HrmsProvider>
//   )
// }


import {
  HrmsProvider,
  useHrms,
  workedHours,
  attendanceStatus,
  ymd
} from '../../../context/HrmsContext'

import {
  Wallet,
  FileText,
  CloudLightning
} from 'lucide-react'

import PunchActions from '../PunchActions/PunchActions'
import './MyAttendance.css'

const formatTime = iso => {
  if (!iso) return '—'

  return new Date(iso).toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

const formatDate = key => {
  return new Date(`${key}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const duration = hours => {
  const h = Math.floor(hours)
  const m = Math.round((hours % 1) * 60)

  return `${h}h ${String(m).padStart(2, '0')}m`
}

function MyAttendanceContent() {
  const {
    records,
    now,
    todayStats,
  } = useHrms()

  const entries = Object.entries(records)
    .sort(([a], [b]) => b.localeCompare(a))

  const todayKey = ymd(now)

  const statusClass = status => {
    if (status === 'Present') return 'present'
    if (status === 'Half Day') return 'half'
    if (status === 'Quarter Day') return 'quarter'
    if (status === 'In Progress') return 'progress'
    return 'absent'
  }

  const salaryActions = [
    {
      title: 'Salary of the Month',
      description: 'View your current monthly salary details.',
      icon: Wallet,
      action: 'view-salary',
    },
    {
      title: 'Request Previous Salary Slip',
      description: 'Request a copy of your previous salary slip.',
      icon: FileText,
      action: 'previous-slip',
    },
    {
      title: 'Request Advance Salary',
      description: 'Submit a request for an advance salary.',
      icon: CloudLightning,
      action: 'advance-salary',
    },
  ]

  const handleSalaryAction = action => {
    // Connect these actions to the backend or modal workflows later.
    console.log('Salary action:', action)
  }

  return (
    <div className="my-attendance-page">

      {/* Today's attendance summary */}
      <section className="attendance-today">
        <div className="attendance-today-heading">
          <div>
            <span className="attendance-eyebrow">
              TODAY'S OVERVIEW
            </span>

            <h3>Daily Attendance</h3>

            <p>
              {now.toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>

          <div className="attendance-hours">
            <span>Working hours</span>
            <strong>{duration(todayStats.hours)}</strong>
          </div>
        </div>

        <div className="attendance-today-details">
          <div>
            <span>Login time</span>
            <strong>{formatTime(todayStats.login)}</strong>
          </div>

          <div>
            <span>Logout time</span>
            <strong>{formatTime(todayStats.logout)}</strong>
          </div>

          <div>
            <span>Attendance status</span>
            <strong>{todayStats.status}</strong>
          </div>
        </div>
      </section>

      {/* Attendance punch actions */}
      <section className="my-attendance-punch">
        <div className="attendance-section-heading">
          <div>
            <h3>Attendance Punch</h3>
            <p>
              Record your login, breaks and end-of-day logout.
            </p>
          </div>
        </div>

        <PunchActions />
      </section>

      {/* Attendance history */}
      <section className="my-attendance-history">
        <div className="attendance-section-heading">
          <div>
            <h3>Attendance History</h3>
            <p>Your recorded attendance by date.</p>
          </div>

          <span className="attendance-record-count">
            {entries.length} records
          </span>
        </div>

        <div className="attendance-history-table-wrap">
          <table className="attendance-history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Login</th>
                <th>Logout</th>
                <th>Working Hours</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {entries.length === 0 ? (
                <tr>
                  <td colSpan="5" className="attendance-empty">
                    No attendance records available.
                  </td>
                </tr>
              ) : (
                entries.map(([key, rec]) => {
                  const hours = workedHours(rec, now)

                  const status = key === todayKey
                    ? todayStats.status
                    : attendanceStatus(rec, now)

                  return (
                    <tr key={key}>
                      <td>{formatDate(key)}</td>
                      <td>{formatTime(rec.in)}</td>
                      <td>{formatTime(rec.out)}</td>
                      <td>{duration(hours)}</td>
                      <td>
                        <span className={`attendance-status ${statusClass(status)}`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Salary and requests */}
      <section className="my-attendance-salary">

        <div className="attendance-section-heading">
          <div>
            <h3>Salary & Requests</h3>
            <p>Manage your salary information and requests.</p>
          </div>
        </div>

        <div className="attendance-salary-grid">
          {salaryActions.map(item => {
            const Icon = item.icon

            return (
              <button
                type="button"
                className="attendance-salary-card"
                key={item.action}
                onClick={() => handleSalaryAction(item.action)}
              >
                <span className="attendance-salary-icon">
                  <Icon size={20} strokeWidth={1.8} />
                </span>

                <span className="attendance-salary-content">
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </span>

                <span className="attendance-salary-arrow">
                  →
                </span>
              </button>
            )
          })}
        </div>

      </section>

    </div>
  )
}

export default function MyAttendance() {
  return (
    <HrmsProvider>
      <MyAttendanceContent />
    </HrmsProvider>
  )
}
