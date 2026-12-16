import { useMemo, useState } from 'react'
import './DailyReport.css'
import { Kpis } from '../../components'
import { useDailyReports } from '../../context/DailyReportsContext'
import { employeeName } from '../../data/demoUsers'
import { addDays, rangeStats, reportTotals, targetStatus, workingDaysDesc, ymd } from '../../selectors/dailyReport'
import ReportViewModal from './ReportViewModal'

const PRESETS = [['30', 'Last 30 days'], ['60', 'Last 60 days'], ['90', 'Last 3 months'], ['custom', 'Custom range']]
const rupees = v => `₹${Number(v).toLocaleString('en-IN')}`
const shortDate = d => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

const csv = (name, rows) => {
  const content = rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8;' }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}

// Reused three ways: an employee's own history, the team table (employee filter), and one employee's modal on the Employees page.
export default function DailyReportHistory({ employeeId, showEmployeeFilter = false, canExport = false }) {
  const { reports } = useDailyReports()
  const [preset, setPreset] = useState('90') // default: past 3 months
  const [custom, setCustom] = useState({ from: '', to: '' })
  const [emp, setEmp] = useState('')
  const [limit, setLimit] = useState(25)
  const [open, setOpen] = useState(null)

  const today = ymd(new Date())
  const submittedAll = useMemo(() => Object.values(reports).filter(r => r.status === 'submitted'), [reports])
  const employeeIds = useMemo(() => [...new Set(submittedAll.map(r => r.employeeId))], [submittedAll])

  const from = preset === 'custom' ? (custom.from || addDays(today, -89)) : addDays(today, -(Number(preset) - 1))
  const to = preset === 'custom' ? (custom.to || today) : today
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
          <select value={preset} onChange={e => { setPreset(e.target.value); setLimit(25) }}>
            {PRESETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        {preset === 'custom' && (
          <>
            <label className="dr-field">From<input type="date" value={custom.from} max={today} onChange={e => setCustom(c => ({ ...c, from: e.target.value }))} /></label>
            <label className="dr-field">To<input type="date" value={custom.to} max={today} onChange={e => setCustom(c => ({ ...c, to: e.target.value }))} /></label>
          </>
        )}
        {showEmployeeFilter && !employeeId && (
          <label className="dr-field">Employee
            <select value={emp} onChange={e => { setEmp(e.target.value); setLimit(25) }}>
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
            {rows.slice(0, limit).map(({ date, employeeId: id, report }) => {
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
      {rows.length > limit && (
        <button type="button" className="btn ghost dr-more" onClick={() => setLimit(l => l + 25)}>Show more ({rows.length - limit} left)</button>
      )}

      {open && <ReportViewModal report={open} onClose={() => setOpen(null)} />}
    </div>
  )
}