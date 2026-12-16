import { useEffect, useRef } from 'react'
import SalesPanel from '../SalesPanel/SalesPanel'
import './Employees.css'

// Large centred modal showing the Sales Panel filtered to one employee (by EMP id).
export default function EmployeeSalesModal({ employee, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()
    const onKey = event => {
      if (event.key !== 'Escape') return
      // If the call-history popup inside the Sales Panel is open, let it close first.
      if (document.querySelector('.sp-modal-backdrop')) return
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
    <div
      className="hrms-sales-modal-backdrop"
      onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}
    >
      <section className="hrms-sales-modal" role="dialog" aria-modal="true" aria-label={`Sales panel for ${employee.name}`}>
        <header className="hrms-sales-modal-header">
          <div>
            <h2>{employee.name} · Sales Panel</h2>
            <p>{employee.id}{employee.role ? ` · ${employee.role}` : ''}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="hrms-employee-icon-button"
            onClick={onClose}
            aria-label="Close sales panel"
          >
            ×
          </button>
        </header>
        <div className="hrms-sales-modal-body">
          <SalesPanel ownerId={employee.id} />
        </div>
      </section>
    </div>
  )
}