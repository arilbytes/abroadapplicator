import { useEffect, useRef } from 'react'
import DailyReportHistory from '../DailyReport/DailyReportHistory'
import './Employees.css'

// Large centred modal with one employee's Daily Reports (same layout as the Sales modal).
export default function EmployeeReportsModal({ employee, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()
    const onKey = event => {
      if (event.key !== 'Escape') return
      if (document.querySelector('.dr-view-backdrop')) return // the open report closes first
      onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return (
    <div className="hrms-sales-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <section className="hrms-sales-modal" role="dialog" aria-modal="true" aria-label={`Daily reports for ${employee.name}`}>
        <header className="hrms-sales-modal-header">
          <div>
            <h2>{employee.name} · Daily Reports</h2>
            <p>{employee.id}{employee.role ? ` · ${employee.role}` : ''}</p>
          </div>
          <button ref={closeRef} type="button" className="hrms-employee-icon-button" onClick={onClose} aria-label="Close daily reports">×</button>
        </header>
        <div className="hrms-sales-modal-body">
          <DailyReportHistory employeeId={employee.id} />
        </div>
      </section>
    </div>
  )
}