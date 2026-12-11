// import { useMemo, useState } from 'react'
// import './SalesPanel.css'
// import { Kpis, Panel, LineChart } from '../../components'
// import { SALES, SALES_ENTRIES, ATTENTION, COUNTRIES, AREAS_BY_COUNTRY } from '../../data/sales'

// const PANELS = [['b2b', 'B2B Sales Panel'], ['b2c', 'B2C Sales Panel']]
// const PERIODS = [['today', 'Today'], ['week', 'Week'], ['month', 'Month'], ['year', 'Year']]
// const day = iso => iso
//   ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
//   : '—'

// const csv = (name, rows) => {
//   const content = rows.map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
//   const blobUrl = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8;' }))
//   const a = document.createElement('a')
//   a.href = blobUrl
//   a.download = name
//   a.click()
//   URL.revokeObjectURL(blobUrl)
// }

// function CallHistory({ calls = [] }) {
//   if (!calls.length) return <span className="sp-muted">No calls logged</span>

//   return (
//     <div className="sp-call-list">
//       {calls.map(call => (
//         <div className="sp-call-item" key={call.id || call.callNumber}>
//           <div className="sp-call-heading">
//             <span className={`sp-call-status ${call.status === 'Completed' ? 'is-complete' : 'is-pending'}`}>
//               Call {call.callNumber}
//             </span>
//             <span className="sp-call-date">{day(call.date)}</span>
//           </div>
//           <p className="sp-call-comment">{call.comments || 'No comments added.'}</p>
//           {call.recordingUrl ? (
//             <audio className="sp-audio" controls preload="none" src={call.recordingUrl}>
//               Your browser does not support audio playback.
//             </audio>
//           ) : (
//             <span className="sp-recording-empty">No recording attached</span>
//           )}
//         </div>
//       ))}
//     </div>
//   )
// }

// function EntriesTable({ panel, entries, onEscalate, escalatedIds }) {
//   const isB2B = panel === 'b2b'

//   return (
//     <Panel title={`${isB2B ? 'B2B' : 'B2C'} Entries`}>
//       <div className="sp-table-summary">
//         <span>{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</span>
//         <span className="sp-muted">Call notes and recordings are shown in each row.</span>
//       </div>

//       <div className="sp-table-wrap">
//         <table className="sp-entries-table">
//           <thead>
//             <tr>
//               <th>Sr. No.</th>
//               <th>{isB2B ? 'Company Name' : 'Student Name'}</th>
//               <th>{isB2B ? 'Concern Person' : 'Inquiry'}</th>
//               <th>Mobile</th>
//               <th>Email</th>
//               <th>Address</th>
//               <th>State</th>
//               <th>Country</th>
//               <th>Status / Call History</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {entries.length ? entries.map((entry, index) => {
//               const escalated = escalatedIds.includes(entry.id)
//               return (
//                 <tr key={entry.id}>
//                   <td className="sp-sr">{index + 1}</td>
//                   <td className="sp-primary-cell">
//                     <strong>{isB2B ? entry.companyName : entry.studentName}</strong>
//                     <small>{entry.id}</small>
//                   </td>
//                   <td>{isB2B ? entry.concernPerson : entry.inquiry}</td>
//                   <td><a href={`tel:${entry.mobile}`}>{entry.mobile || '—'}</a></td>
//                   <td><a href={`mailto:${entry.email}`}>{entry.email || '—'}</a></td>
//                   <td>{entry.address || '—'}</td>
//                   <td>{entry.state || '—'}</td>
//                   <td>{entry.country || '—'}</td>
//                   <td className="sp-history-cell"><CallHistory calls={entry.calls} /></td>
//                   <td>
//                     <button
//                       type="button"
//                       className={`sp-escalate-btn ${escalated ? 'is-escalated' : ''}`}
//                       disabled={escalated}
//                       onClick={() => onEscalate(entry)}
//                     >
//                       {escalated ? 'Request Sent' : 'Escalate to Manager'}
//                     </button>
//                   </td>
//                 </tr>
//               )
//             }) : (
//               <tr>
//                 <td className="sp-empty" colSpan="10">No entries match the selected filters.</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </Panel>
//   )
// }

// // Sales page: B2B/B2C switch, filters, KPIs, performance, attention and entries.
// export default function SalesPanel() {
//   const [panel, setPanel] = useState('b2b')
//   const [period, setPeriod] = useState('today')
//   const [f, setF] = useState({ country: '', state: '', date: '' })
//   const [escalatedIds, setEscalatedIds] = useState([])
//   const set = patch => setF(prev => ({ ...prev, ...patch }))
//   const name = PANELS.find(p => p[0] === panel)[1]
//   const { kpis: k, performance } = SALES[panel]
//   const areas = AREAS_BY_COUNTRY[f.country] || []

//   const cards = [
//     ['Call Made Today', k.calls, 'Calls'],
//     ['Follow Up Today', k.followUp, 'Agents'],
//     { label: 'Pending Calls', value: k.pending, note: 'Still to call', tone: 'alert' },
//     ['Potential Agents', k.potential, 'Agents'],
//     ['Interested Agents', k.interested, 'Agents'],
//     ['Not Interested Agents', k.notInterested, 'Agents'],
//     ['Data Shared', k.shared, 'Shared today'],
//   ]

//   const attentionRows = ATTENTION
//     .filter(a => a.panel === panel && (!f.country || a.country === f.country) && (!f.state || a.state === f.state) && (!f.date || a.due <= f.date))
//     .map(a => ({ ...a, dueLabel: `${a.state}, ${a.country} · due ${day(a.due)}` }))

//   const entries = useMemo(() => (SALES_ENTRIES[panel] || []).filter(entry =>
//     (!f.country || entry.country === f.country) &&
//     (!f.state || entry.state === f.state) &&
//     (!f.date || entry.createdAt === f.date)
//   ), [panel, f.country, f.state, f.date])

//   const handleEscalate = entry => {
//     // UI-only placeholder. Replace with POST /api/sales/:id/escalations.
//     // Send entry.id and the current authenticated user's ID to the backend.
//     setEscalatedIds(current => current.includes(entry.id) ? current : [...current, entry.id])
//   }

//   const exportCsv = () => {
//     const entryRows = entries.map((entry, index) => [
//       index + 1,
//       panel === 'b2b' ? entry.companyName : entry.studentName,
//       panel === 'b2b' ? entry.concernPerson : entry.inquiry,
//       entry.mobile, entry.email, entry.address, entry.state, entry.country,
//       (entry.calls || []).map(call => `Call ${call.callNumber}: ${call.comments || ''}`).join(' | '),
//       escalatedIds.includes(entry.id) ? 'Request Sent' : (entry.escalation?.status || 'Not escalated'),
//     ])

//     csv(`sales-${panel}-entries-${new Date().toLocaleDateString('en-CA')}.csv`, [
//       ['Sr. No.', panel === 'b2b' ? 'Company Name' : 'Student Name', panel === 'b2b' ? 'Concern Person' : 'Inquiry', 'Mobile', 'Email', 'Address', 'State', 'Country', 'Call History', 'Escalation'],
//       ...entryRows,
//     ])
//   }

//   return (
//     <>
//       <div className="sp-bar">
//         <div className="sp-tabs" role="tablist">
//           {PANELS.map(([key, label]) => (
//             <button key={key} role="tab" aria-selected={panel === key} className={panel === key ? 'on' : ''} onClick={() => setPanel(key)}>{label}</button>
//           ))}
//         </div>
//         <div className="sp-filters">
//           <label>Country
//             <select value={f.country} onChange={e => set({ country: e.target.value, state: '' })}>
//               <option value="">All countries</option>
//               {COUNTRIES.map(country => <option key={country}>{country}</option>)}
//             </select>
//           </label>
//           <label>State / Area
//             <select value={f.state} onChange={e => set({ state: e.target.value })} disabled={!areas.length}>
//               <option value="">All states / areas</option>
//               {areas.map(area => <option key={area}>{area}</option>)}
//             </select>
//           </label>
//           <label>Date &amp; Year
//             <input type="date" value={f.date} onChange={e => set({ date: e.target.value })} />
//           </label>
//           <button className="btn ghost" onClick={exportCsv}>Export entries</button>
//         </div>
//       </div>

//       <div className="sales-kpis"><Kpis items={cards} /></div>

//       <div className="grid2">
//         <Panel title={`Performance · ${name}`}>
//           <div className="sp-periods" role="group" aria-label="Period">
//             {PERIODS.map(([key, label]) => (
//               <button key={key} className={period === key ? 'on' : ''} aria-pressed={period === key} onClick={() => setPeriod(key)}>{label}</button>
//             ))}
//             <span className="muted small sp-unit">Calls made</span>
//           </div>
//           <LineChart data={performance[period]} format={value => String(value)} label={`Calls made, ${period}`} />
//         </Panel>
//         <Panel title="Needs attention" action="View all">
//           {attentionRows.length ? (
//             <div className="sp-attention-list">
//               {attentionRows.map((item, index) => (
//                 <div className="sp-attention-item" key={`${item.panel}-${item.priority}-${item.due}-${index}`}>
//                   <div className="sp-attention-copy">
//                     <p>{item.text}</p>
//                     <small>{item.dueLabel}</small>
//                   </div>
//                   <span className={`sp-priority is-${item.priority.toLowerCase()}`}>{item.priority}</span>
//                 </div>
//               ))}
//             </div>
//           ) : <p className="muted small">Nothing needs attention for these filters.</p>}
//         </Panel>
//       </div>

//       <div className="sp-entries-section">
//         <EntriesTable
//           panel={panel}
//           entries={entries}
//           onEscalate={handleEscalate}
//           escalatedIds={escalatedIds}
//         />
//       </div>
//     </> 
//   )
// }

import { useMemo, useState } from 'react'
import './SalesPanel.css'
import { Kpis, Panel, LineChart } from '../../components'
import { SALES, SALES_ENTRIES, ATTENTION, COUNTRIES, AREAS_BY_COUNTRY } from '../../data/sales'

/* ================================================================== */
/*  Constants                                                          */
/* ================================================================== */

const PANELS = [['b2b', 'B2B Sales Panel'], ['b2c', 'B2C Sales Panel']]
const PERIODS = [['today', 'Today'], ['week', 'Week'], ['month', 'Month'], ['year', 'Year']]

/* ================================================================== */
/*  Helpers                                                            */
/* ================================================================== */

const day = iso => iso
  ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  : '—'

const csv = (name, rows) => {
  const content = rows.map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
  const blobUrl = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8;' }))
  const a = document.createElement('a')
  a.href = blobUrl
  a.download = name
  a.click()
  URL.revokeObjectURL(blobUrl)
}

/* ================================================================== */
/*  CallHistory — one card per logged call                             */
/* ================================================================== */

function CallHistory({ calls = [] }) {
  if (!calls.length) return <span className="sp-muted">No calls logged</span>

  return (
    <div className="sp-call-list">
      {calls.map(call => (
        <div className="sp-call-item" key={call.id || call.callNumber}>
          <div className="sp-call-heading">
            <span className={`sp-call-status ${call.status === 'Completed' ? 'is-complete' : 'is-pending'}`}>
              Call {call.callNumber}
            </span>
            <span className="sp-call-date">{day(call.date)}</span>
          </div>
          <p className="sp-call-comment">{call.comments || 'No comments added.'}</p>
          {call.recordingUrl ? (
            <audio className="sp-audio" controls preload="none" src={call.recordingUrl}>
              Your browser does not support audio playback.
            </audio>
          ) : (
            <span className="sp-recording-empty">No recording attached</span>
          )}
        </div>
      ))}
    </div>
  )
}

/* ================================================================== */
/*  EntriesTable — plain text cells + one emphasized primary column    */
/* ================================================================== */

const COLUMN_COUNT = 10

function EntriesTable({ panel, entries, onEscalate, escalatedIds }) {
  const isB2B = panel === 'b2b'

  return (
    <Panel title={`${isB2B ? 'B2B' : 'B2C'} Entries`}>
      <div className="sp-table-summary">
        <span>{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</span>
        <span className="sp-muted">Call notes and recordings are shown in each row.</span>
      </div>

      <div className="sp-table-wrap">
        <table className="sp-entries-table">
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>{isB2B ? 'Company Name' : 'Student Name'}</th>
              <th>{isB2B ? 'Concern Person' : 'Inquiry'}</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Address</th>
              <th>State</th>
              <th>Country</th>
              <th>Status / Call History</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {entries.length ? entries.map((entry, index) => {
              const escalated = escalatedIds.includes(entry.id)
              return (
                <tr key={entry.id}>
                  <td className="sp-cell sp-cell-sr">{index + 1}</td>

                  {/* Primary column — the only emphasized cell in the row */}
                  <td className="sp-cell sp-cell-primary">
                    <strong className="sp-primary-name">
                      {isB2B ? entry.companyName : entry.studentName}
                    </strong>
                    <small className="sp-primary-meta">{entry.id}</small>
                  </td>

                  <td className="sp-cell">{isB2B ? entry.concernPerson : entry.inquiry}</td>
                  <td className="sp-cell"><a href={`tel:${entry.mobile}`}>{entry.mobile || '—'}</a></td>
                  <td className="sp-cell"><a href={`mailto:${entry.email}`}>{entry.email || '—'}</a></td>
                  <td className="sp-cell">{entry.address || '—'}</td>
                  <td className="sp-cell">{entry.state || '—'}</td>
                  <td className="sp-cell">{entry.country || '—'}</td>

                  <td className="sp-cell sp-cell-history"><CallHistory calls={entry.calls} /></td>

                  <td className="sp-cell sp-cell-action">
                    <button
                      type="button"
                      className={`sp-escalate-btn ${escalated ? 'is-escalated' : ''}`}
                      disabled={escalated}
                      onClick={() => onEscalate(entry)}
                    >
                      {escalated ? 'Request Sent' : 'Escalate to Manager'}
                    </button>
                  </td>
                </tr>
              )
            }) : (
              <tr>
                <td className="sp-cell sp-cell-empty" colSpan={COLUMN_COUNT}>
                  No entries match the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

/* ================================================================== */
/*  SalesPanel — B2B/B2C switch, filters, KPIs, performance, entries   */
/* ================================================================== */

export default function SalesPanel() {
  const [panel, setPanel] = useState('b2b')
  const [period, setPeriod] = useState('today')
  const [f, setF] = useState({ country: '', state: '', date: '' })
  const [escalatedIds, setEscalatedIds] = useState([])
  const set = patch => setF(prev => ({ ...prev, ...patch }))
  const name = PANELS.find(p => p[0] === panel)[1]
  const { kpis: k, performance } = SALES[panel]
  const areas = AREAS_BY_COUNTRY[f.country] || []

  const cards = [
    ['Call Made Today', k.calls, 'Calls'],
    ['Follow Up Today', k.followUp, 'Agents'],
    { label: 'Pending Calls', value: k.pending, note: 'Still to call', tone: 'alert' },
    ['Potential Agents', k.potential, 'Agents'],
    ['Interested Agents', k.interested, 'Agents'],
    ['Not Interested Agents', k.notInterested, 'Agents'],
    ['Data Shared', k.shared, 'Shared today'],
  ]

  const attentionRows = ATTENTION
    .filter(a => a.panel === panel && (!f.country || a.country === f.country) && (!f.state || a.state === f.state) && (!f.date || a.due <= f.date))
    .map(a => ({ ...a, dueLabel: `${a.state}, ${a.country} · due ${day(a.due)}` }))

  const entries = useMemo(() => (SALES_ENTRIES[panel] || []).filter(entry =>
    (!f.country || entry.country === f.country) &&
    (!f.state || entry.state === f.state) &&
    (!f.date || entry.createdAt === f.date)
  ), [panel, f.country, f.state, f.date])

  const handleEscalate = entry => {
    // UI-only placeholder. Replace with POST /api/sales/:id/escalations.
    // Send entry.id and the current authenticated user's ID to the backend.
    setEscalatedIds(current => current.includes(entry.id) ? current : [...current, entry.id])
  }

  const exportCsv = () => {
    const entryRows = entries.map((entry, index) => [
      index + 1,
      panel === 'b2b' ? entry.companyName : entry.studentName,
      panel === 'b2b' ? entry.concernPerson : entry.inquiry,
      entry.mobile, entry.email, entry.address, entry.state, entry.country,
      (entry.calls || []).map(call => `Call ${call.callNumber}: ${call.comments || ''}`).join(' | '),
      escalatedIds.includes(entry.id) ? 'Request Sent' : (entry.escalation?.status || 'Not escalated'),
    ])

    csv(`sales-${panel}-entries-${new Date().toLocaleDateString('en-CA')}.csv`, [
      ['Sr. No.', panel === 'b2b' ? 'Company Name' : 'Student Name', panel === 'b2b' ? 'Concern Person' : 'Inquiry', 'Mobile', 'Email', 'Address', 'State', 'Country', 'Call History', 'Escalation'],
      ...entryRows,
    ])
  }

  return (
    <>
      <div className="sp-bar">
        <div className="sp-tabs" role="tablist">
          {PANELS.map(([key, label]) => (
            <button key={key} role="tab" aria-selected={panel === key} className={panel === key ? 'on' : ''} onClick={() => setPanel(key)}>{label}</button>
          ))}
        </div>
        <div className="sp-filters">
          <label>Country
            <select value={f.country} onChange={e => set({ country: e.target.value, state: '' })}>
              <option value="">All countries</option>
              {COUNTRIES.map(country => <option key={country}>{country}</option>)}
            </select>
          </label>
          <label>State / Area
            <select value={f.state} onChange={e => set({ state: e.target.value })} disabled={!areas.length}>
              <option value="">All states / areas</option>
              {areas.map(area => <option key={area}>{area}</option>)}
            </select>
          </label>
          <label>Date &amp; Year
            <input type="date" value={f.date} onChange={e => set({ date: e.target.value })} />
          </label>
          <button className="btn ghost" onClick={exportCsv}>Export entries</button>
        </div>
      </div>

      <div className="sales-kpis"><Kpis items={cards} /></div>

      <div className="grid2">
        <Panel title={`Performance · ${name}`}>
          <div className="sp-periods" role="group" aria-label="Period">
            {PERIODS.map(([key, label]) => (
              <button key={key} className={period === key ? 'on' : ''} aria-pressed={period === key} onClick={() => setPeriod(key)}>{label}</button>
            ))}
            <span className="muted small sp-unit">Calls made</span>
          </div>
          <LineChart data={performance[period]} format={value => String(value)} label={`Calls made, ${period}`} />
        </Panel>
        <Panel title="Needs attention" action="View all">
          {attentionRows.length ? (
            <div className="sp-attention-list">
              {attentionRows.map((item, index) => (
                <div className="sp-attention-item" key={`${item.panel}-${item.priority}-${item.due}-${index}`}>
                  <div className="sp-attention-copy">
                    <p>{item.text}</p>
                    <small>{item.dueLabel}</small>
                  </div>
                  <span className={`sp-priority is-${item.priority.toLowerCase()}`}>{item.priority}</span>
                </div>
              ))}
            </div>
          ) : <p className="muted small">Nothing needs attention for these filters.</p>}
        </Panel>
      </div>

      <div className="sp-entries-section">
        <EntriesTable
          panel={panel}
          entries={entries}
          onEscalate={handleEscalate}
          escalatedIds={escalatedIds}
        />
      </div>
    </>
  )
}