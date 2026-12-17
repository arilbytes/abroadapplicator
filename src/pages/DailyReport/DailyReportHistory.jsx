import { useMemo, useState } from 'react'
import './DailyReport.css'
import { Kpis } from '../../components'
import { useDailyReports } from '../../context/DailyReportsContext'
import { employeeName } from '../../data/demoUsers'
import { addDays, rangeStats, reportTotals, targetStatus, workingDaysDesc, ymd } from '../../selectors/dailyReport'
import ReportViewModal from './ReportViewModal'

// Period lists. A number = days counted back from today, including today (1 = today only).
const MANAGER_PRESETS = [
  ['1', 'Today'],
  ['7', 'Last 7 days'],
  ['30', 'Last 30 days'],
  ['thisMonth', 'This month'],
  ['lastMonth', 'Last month'],
  ['custom', 'Custom range'],
]
const OWN_PRESETS = [['1', 'Today'], ['15', 'Last 15 days'], ['30', 'Last 1 month'], ['90', 'Last 3 months'], ['custom', 'Custom range']]
const PAGE_SIZE = 20

const rupees = v => `₹${Number(v).toLocaleString('en-IN')}`
const shortDate = d => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

// Turns the chosen period into a { from, to } date pair.
function presetRange(preset, today, custom) {
  if (preset === 'custom') return { from: custom.from || addDays(today, -89), to: custom.to || today }
  if (preset === 'thisMonth') return { from: `${today.slice(0, 7)}-01`, to: today }
  if (preset === 'lastMonth') {
    const year = Number(today.slice(0, 4))
    const month = Number(today.slice(5, 7))
    return { from: ymd(new Date(year, month - 2, 1)), to: ymd(new Date(year, month - 1, 0)) }
  }
  return { from: addDays(today, -(Number(preset) - 1)), to: today }
}

const csv = (name, rows) => {
  const content = rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8;' }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}

// Reused three ways: an employee's own history (ownView), the team table (employee filter), and one employee's modal on the Employees page.
export default function DailyReportHistory({ employeeId, showEmployeeFilter = false, canExport = false, ownView = false }) {
  const { reports } = useDailyReports()
  const presets = ownView ? OWN_PRESETS : MANAGER_PRESETS
  const [preset, setPreset] = useState(ownView ? '15' : '30') // employee: last 15 days, others: last 30 days
  const [custom, setCustom] = useState({ from: '', to: '' })
  const [emp, setEmp] = useState('')
  const [page, setPage] = useState(1)
  const [open, setOpen] = useState(null)

  const today = ymd(new Date())
  const submittedAll = useMemo(() => Object.values(reports).filter(r => r.status === 'submitted'), [reports])
  const employeeIds = useMemo(() => [...new Set(submittedAll.map(r => r.employeeId))], [submittedAll])

  const { from, to } = presetRange(preset, today, custom)
  const selected = employeeId || emp

  const inRange = useMemo(
    () => submittedAll.filter(r => r.date >= from && r.date <= to && (!selected || r.employeeId === selected)),
    [submittedAll, from, to, selected],
  )
  const stats = rangeStats(inRange, from, to, selected ? 1 : Math.max(1, employeeIds.length))

  const rows = useMemo(() => {
    if (selected) {
      const byDate = Object.fromEntries(inRange.map(r => [r.date, r]))
      const end = to > today ? today : to
      return workingDaysDesc(from, end).map(date => ({ date, employeeId: selected, report: byDate[date] || null }))
    }
    return [...inRange]
      .sort((a, b) => b.date.localeCompare(a.date) || a.employeeId.localeCompare(b.employeeId))
      .map(r => ({ date: r.date, employeeId: r.employeeId, report: r }))
  }, [inRange, selected, from, to, today])

  // paging: 20 entries per page
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * PAGE_SIZE
  const pageRows = rows.slice(start, start + PAGE_SIZE)
  const firstNumber = Math.max(1, Math.min(safePage - 2, totalPages - 4))
  const pageNumbers = Array.from({ length: Math.min(5, totalPages) }, (_, i) => firstNumber + i)

  const cards = [
    ['Calls made', stats.totalCalls, 'In period'],
    ['Calls connected', stats.connected, 'In period'],
    ['New agents joined', stats.newAgents, 'In period'],
    ['Students referred', stats.referred, 'In period'],
    ['Applications', stats.applications, 'In period'],
    ['Revenue', rupees(stats.revenue), 'In period'],
    ['Targets met', `${stats.targetHit}%`, 'Both segments hit'],
    ['Reports submitted', `${stats.submitted} / ${stats.expected}`, `${stats.rate}% of working days`],
  ]

  const showEmployee = !selected
  const columns = showEmployee ? 10 : 9
  const exportCsv = () => csv(`daily-reports-${from}-to-${to}.csv`, [
    ['Date', 'Employee', 'Calls made', 'Calls connected', 'New agents', 'Students referred', 'Applications', 'Revenue', 'Targets'],
    ...rows.filter(r => r.report).map(({ report }) => {
      const t = reportTotals(report)
      return [report.date, employeeName(report.employeeId), t.totalCalls, t.totalConnected, t.totalNewAgents, t.totalReferred, t.totalApplications, t.totalRevenue, targetStatus(report)]
    }),
  ])

  return (
    <div className="dr-history">
      <div className="dr-filters">
        <label className="dr-field">Period
          <select value={preset} onChange={e => { setPreset(e.target.value); setPage(1) }}>
            {presets.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        {preset === 'custom' && (
          <>
            <label className="dr-field">From<input type="date" value={custom.from} max={today} onChange={e => { setCustom(c => ({ ...c, from: e.target.value })); setPage(1) }} /></label>
            <label className="dr-field">To<input type="date" value={custom.to} max={today} onChange={e => { setCustom(c => ({ ...c, to: e.target.value })); setPage(1) }} /></label>
          </>
        )}
        {showEmployeeFilter && !employeeId && (
          <label className="dr-field">Employee
            <select value={emp} onChange={e => { setEmp(e.target.value); setPage(1) }}>
              <option value="">All employees</option>
              {employeeIds.map(id => <option key={id} value={id}>{employeeName(id)}</option>)}
            </select>
          </label>
        )}
        {canExport && <button type="button" className="btn ghost dr-export" onClick={exportCsv}>Export CSV</button>}
      </div>

      <Kpis items={cards} />

      <div className="dr-table-wrap">
        <table className="dr-table">
          <thead>
            <tr>
              <th>Date</th>
              {showEmployee && <th>Employee</th>}
              <th>Calls made</th><th>Connected</th><th>New agents</th><th>Referred</th><th>Applications</th><th>Revenue</th><th>Targets</th><th>Report</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map(({ date, employeeId: id, report }) => {
              if (!report) {
                return (
                  <tr key={`${id}|${date}`} className="is-missing">
                    <td>{shortDate(date)}</td>
                    <td colSpan={columns - 1}>Not submitted</td>
                  </tr>
                )
              }
              const t = reportTotals(report)
              const status = targetStatus(report)
              return (
                <tr key={report.id}>
                  <td>{shortDate(date)}</td>
                  {showEmployee && <td><b>{employeeName(id)}</b><small>{id}</small></td>}
                  <td>{t.totalCalls}</td><td>{t.totalConnected}</td><td>{t.totalNewAgents}</td><td>{t.totalReferred}</td>
                  <td>{t.totalApplications}</td><td>{rupees(t.totalRevenue)}</td>
                  <td><span className={`dr-badge is-${status.toLowerCase()}`}>{status}</span></td>
                  <td><button type="button" className="dr-btn-sm" onClick={() => setOpen(report)}>View</button></td>
                </tr>
              )
            })}
            {!rows.length && <tr><td colSpan={columns} className="dr-empty">No reports in this period.</td></tr>}
          </tbody>
        </table>
      </div>

      {rows.length > PAGE_SIZE && (
        <div className="dr-pager">
          <span className="muted small">Showing {start + 1}–{Math.min(start + PAGE_SIZE, rows.length)} of {rows.length}</span>
          <div className="dr-pager-controls">
            <button type="button" className="dr-page-btn" disabled={safePage === 1} onClick={() => setPage(safePage - 1)} aria-label="Previous page">‹</button>
            {pageNumbers.map(n => (
              <button
                key={n}
                type="button"
                className={`dr-page-btn${n === safePage ? ' is-active' : ''}`}
                onClick={() => setPage(n)}
                aria-current={n === safePage ? 'page' : undefined}
              >
                {n}
              </button>
            ))}
            <button type="button" className="dr-page-btn" disabled={safePage === totalPages} onClick={() => setPage(safePage + 1)} aria-label="Next page">›</button>
          </div>
        </div>
      )}

      {open && <ReportViewModal report={open} onClose={() => setOpen(null)} />}
    </div>
  )
}