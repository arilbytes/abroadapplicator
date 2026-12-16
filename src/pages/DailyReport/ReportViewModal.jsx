import { useEffect, useRef } from 'react'
import './DailyReport.css'
import { SEGMENTS, SUMMARY_TOTALS, SUMMARY_MANUAL } from '../../data/dailyReportSchema'
import { employeeName, employeeDesignation } from '../../data/demoUsers'
import { reportTotals } from '../../selectors/dailyReport'

const show = (field, value) => {
  if (Array.isArray(value)) return value.length ? value.join(', ') : '—'
  if (value === '' || value == null) return '—'
  if (field.type === 'money') return `₹${Number(value).toLocaleString('en-IN')}`
  return String(value)
}

function Row({ label, children }) {
  return <div className="dr-view-row"><span>{label}</span><b>{children}</b></div>
}

// Read-only full report in the order of the paper form.
export default function ReportViewModal({ report, onClose }) {
  const bodyRef = useRef(null)
  const totals = reportTotals(report)
  const longDate = new Date(`${report.date}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); onClose() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const print = () => {
    const w = window.open('', '_blank', 'width=900,height=1000')
    if (!w) return
    w.document.write(`<title>Daily Sales & Activities Report ${report.date}</title><style>
      body{font-family:Arial,sans-serif;padding:32px;color:#111}h2,h3{margin:18px 0 8px}h4{margin:12px 0 6px;font-size:13px}
      .dr-view-row{display:flex;justify-content:space-between;gap:16px;padding:5px 0;border-bottom:1px solid #ddd;font-size:13px}
      .dr-view-head{display:none}</style>${bodyRef.current.innerHTML}`)
    w.document.close()
    w.focus()
    w.print()
  }

  return (
    <div className="dr-view-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <section className="dr-view" role="dialog" aria-modal="true" aria-label="Daily Sales & Activities Report">
        <header className="dr-view-head">
          <h2>Daily Sales &amp; Activities Report</h2>
          <div className="dr-view-tools">
            <button type="button" className="btn ghost" onClick={print}>Print</button>
            <button type="button" className="dr-icon-btn" onClick={onClose} aria-label="Close report">×</button>
          </div>
        </header>
        <div className="dr-view-body" ref={bodyRef}>
          <h2 style={{ display: 'none' }}>Daily Sales &amp; Activities Report</h2>
          <Row label="Date">{longDate}</Row>
          <Row label="Reported by">{employeeName(report.employeeId)} ({report.employeeId})</Row>
          <Row label="Designation">{employeeDesignation(report.employeeId) || '—'}</Row>

          {SEGMENTS.map(seg => (
            <section key={seg.id}>
              <h3>{seg.title}</h3>
              <h4>Targets</h4>
              {seg.targets.map(f => <Row key={f.key} label={f.label}>{show(f, report[seg.id].targets[f.key])}</Row>)}
              <Row label="Target achieved?">{report[seg.id].achieved || '—'}</Row>
              {report[seg.id].achieved === 'No' && <Row label="Explanation">{report[seg.id].explanation || '—'}</Row>}
              <h4>Activity</h4>
              {seg.metrics.map(f => <Row key={f.key} label={f.label}>{show(f, report[seg.id].metrics[f.key])}</Row>)}
            </section>
          ))}

          <section>
            <h3>Summary</h3>
            {SUMMARY_TOTALS.map(f => <Row key={f.key} label={f.label}>{show(f, totals[f.key])}</Row>)}
            {SUMMARY_MANUAL.map(f => <Row key={f.key} label={f.label}>{show(f, report.summary[f.key])}</Row>)}
            <Row label="Tried anything new to enhance anything?">{report.summary.triedNew || '—'}</Row>
            {report.summary.triedNew === 'Yes' && <Row label="Explanation">{report.summary.triedNewExplanation || '—'}</Row>}
          </section>
        </div>
      </section>
    </div>
  )
}