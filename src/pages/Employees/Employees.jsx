import { useEffect, useMemo, useRef, useState } from 'react'
import './Employees.css'
import {
  EMPLOYEE_STATUS as DEFAULT_EMPLOYEES,
  EMPLOYEE_STATUSES,
  BRANCHES,
  MANAGER_DESIGNATION,
} from '../../data/hrms'
import { getAccess } from '../../rbac/permissions'
import { agentsHandledBy, enrolmentsThisMonth } from '../../selectors/employeePerformance'
import EmployeeSalesModal from './EmployeeSalesModal'
import EmployeeReportsModal from './EmployeeReportsModal'

const PAGE_SIZE = 7
const DASH = '—'

const ICON_PATHS = {
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  leave: (
    <>
      <path d="M12 21v-8" />
      <path d="M12 14c-1-5-5-7-9-7 1 5 4 8 9 8" />
      <path d="M12 11c1-5 5-7 9-7-1 5-4 8-9 8" />
      <path d="M8 21h8" />
    </>
  ),
  wind: (
    <>
      <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
      <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
      <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
    </>
  ),
  inactive: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M7 12h10" />
    </>
  ),
  pip: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </>
  ),
  suspension: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
      <path d="M12 8v5M12 17h.01" />
    </>
  ),
  calendarClock: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="M12 14v3l2 1" />
    </>
  ),
  warning: (
    <>
      <path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  userX: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="m17 8 5 5m0-5-5 5" />
    </>
  ),
  idCard: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <circle cx="8" cy="11" r="2" />
      <path d="M5 16c.8-1.5 1.8-2 3-2s2.2.5 3 2M14 10h5M14 14h5" />
    </>
  ),
  userPlus: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </>
  ),
  fileSearch: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7" />
      <path d="M14 2v6h6M8 13h5" />
      <circle cx="17" cy="17" r="3" />
      <path d="m19.2 19.2 2 2" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  chat: (
    <>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M8 12h.01" />
      <path d="M12 12h.01" />
      <path d="M16 12h.01" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4z" />
      <path d="M22 2 11 13" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-4-2-2 2a14 14 0 0 1-6-6l2-2-2-4z" />
  ),
  close: <path d="m18 6-12 12M6 6l12 12" />,
  paperclip: (
    <path d="M21.44 11.05 12.25 20.24a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </>
  ),
}

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name] || ICON_PATHS.users}
    </svg>
  )
}

function normaliseEmployee(employee, index) {
  return {
    id: String(employee.id || employee.employeeId || `EMP-${index + 1}`),
    name: employee.name || employee.fullName || 'Unnamed employee',
    role: employee.role || employee.designation || employee.position || '',
    department: employee.department || '',
    office: employee.office || employee.location || '',
    managerId: employee.managerId || '',
    reportingTo: employee.reportingTo || employee.reportingManager || employee.manager || '',
    email: employee.email || employee.workEmail || '',
    phone: employee.phone || employee.mobile || employee.contactNumber || '',
    personalEmail: employee.personalEmail || employee.privateEmail || '',
    personalPhone: employee.personalPhone || employee.personalMobile || employee.alternatePhone || '',
    address: employee.address || employee.currentAddress || '',
    joiningDate: employee.joiningDate || employee.joinedAt || '',
    status: employee.status || employee.employmentStatus || 'Active',
    updated: employee.updated || employee.updatedAt || '',
    avatar: employee.avatar || employee.photoUrl || employee.profileImage || '',
    kycStatus: employee.kycStatus || employee.kyc?.status || '',
    pccStatus: employee.pccStatus || employee.pcc?.status || '',
    warningStatus: employee.warningStatus || '',
    raw: employee,
  }
}

function cleanLabel(value) {
  return String(value || '').trim().toLowerCase()
}

function isOneOf(value, list) {
  return list.includes(cleanLabel(value))
}

function isInactive(employee) {
  return isOneOf(employee.status, [
    'inactive',
    'resignated',
    'resigned',
    'blocked / suspended',
    'suspended',
    'terminated',
    'termination',
  ])
}

function isOnLeave(employee) {
  return isOneOf(employee.status, ['leave', 'on leave', 'leave of absence'])
}

function isOnboarding(employee) {
  return cleanLabel(employee.status).includes('onboard')
}

function isPending(value) {
  return isOneOf(value, ['pending', 'not submitted'])
}

function percentage(part, total) {
  if (!total) return '0.0%'
  return `${((part / total) * 100).toFixed(1)}%`
}

function formatDate(value) {
  if (!value) return DASH
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes)) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function initials(name) {
  return String(name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0] || '')
    .join('')
    .toUpperCase()
}

function statusClass(status) {
  const value = cleanLabel(status)
  if (value.includes('pip')) return 'pip'
  if (value.includes('suspend') || value.includes('blocked')) return 'suspended'
  if (value.includes('leave')) return 'leave'
  if (value.includes('notice')) return 'notice'
  if (value.includes('warning')) return 'warning'
  if (value.includes('terminat') || value.includes('resign')) return 'inactive'
  if (value === 'active') return 'active'
  return 'neutral'
}

/* ------------------------------------------------------------------ */
/*  Chat status helper – maps the employee's existing status to the    */
/*  three chat-availability capsules (Active / On Break / Logged Out). */
/* ------------------------------------------------------------------ */
function chatStatusInfo(status) {
  const value = cleanLabel(status)
  if (value === 'active' || value.includes('active')) {
    return { key: 'active', label: 'Active' }
  }
  if (value.includes('break') || value.includes('on break')) {
    return { key: 'on-break', label: 'On Break' }
  }
  if (
    value.includes('logged out') ||
    value.includes('offline') ||
    value.includes('inactive') ||
    value.includes('leave') ||
    value.includes('suspended') ||
    value.includes('terminated')
  ) {
    return { key: 'logged-out', label: 'Logged Out' }
  }
  return { key: 'neutral', label: status || 'Unknown' }
}

function Avatar({ employee }) {
  return employee.avatar ? (
    <img className="hrms-employee-avatar" src={employee.avatar} alt="" />
  ) : (
    <span className="hrms-employee-avatar hrms-employee-avatar--initials" aria-hidden="true">
      {initials(employee.name)}
    </span>
  )
}

function KpiCard({ item }) {
  return (
    <article className={`hrms-employee-kpi hrms-employee-kpi--${item.tone}`}>
      <span className="hrms-employee-kpi-icon">
        <Icon name={item.icon} size={25} />
      </span>
      <span className="hrms-employee-kpi-content">
        <span className="hrms-employee-kpi-label">{item.label}</span>
        <span className="hrms-employee-kpi-value-row">
          <strong>{item.value}</strong>
          {item.percentage && (
            <span className="hrms-employee-kpi-percentage">{item.percentage}</span>
          )}
        </span>
        {item.note && <span className="hrms-employee-kpi-note">{item.note}</span>}
      </span>
    </article>
  )
}

/**
 * Chat modal – uses the same modal shell, dimensions, and backdrop as the
 * Sales and Reports modals. The message area carries a subtle blue corporate
 * wallpaper (abstract shapes, very low opacity). The header shows
 * "Name, Designation" with a compact status capsule. In the composer the
 * attach button now sits beside the send button.
 */
function ChatBox({ employee, messages, onSend, onClose }) {
  const [draft, setDraft] = useState('')
  const [pendingFiles, setPendingFiles] = useState([])
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const fileInputRef = useRef(null)
  const pendingRef = useRef([])

  pendingRef.current = pendingFiles

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages.length, employee.id])

  useEffect(() => {
    inputRef.current?.focus()
    setDraft('')
    pendingRef.current.forEach(file => {
      if (file.url) URL.revokeObjectURL(file.url)
    })
    setPendingFiles([])
  }, [employee.id])

  useEffect(() => {
    const onKey = event => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleFiles(event) {
    const files = Array.from(event.target.files || [])
    if (!files.length) return
    const mapped = files.map(file => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
      url: URL.createObjectURL(file),
      file,
    }))
    setPendingFiles(previous => {
      const merged = [...previous, ...mapped]
      const kept = merged.slice(0, 5)
      merged.slice(5).forEach(file => {
        if (file.url) URL.revokeObjectURL(file.url)
      })
      return kept
    })
    event.target.value = ''
  }

  function removePending(id) {
    setPendingFiles(previous => {
      const target = previous.find(file => file.id === id)
      if (target?.url) URL.revokeObjectURL(target.url)
      return previous.filter(file => file.id !== id)
    })
  }

  function submit(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text && pendingFiles.length === 0) return
    onSend(employee, text, pendingFiles)
    setPendingFiles([])
    setDraft('')
  }

  const { key: statusKey, label: statusLabel } = chatStatusInfo(employee.status)

  return (
    <div className="hrms-chat-backdrop" onClick={onClose}>
      <aside
        className="hrms-chat"
        role="dialog"
        aria-modal="true"
        aria-label={`Chat with ${employee.name}`}
        onClick={event => event.stopPropagation()}
      >
        <header className="hrms-chat-header">
          <Avatar employee={employee} />
          <div className="hrms-chat-identity">
            <strong className="hrms-chat-name">{employee.name}</strong>
            {(employee.role || employee.department) && (
              <span className="hrms-chat-designation">
                , {employee.role || employee.department}
              </span>
            )}
            <span className={`hrms-chat-status hrms-chat-status--${statusKey}`}>
              {statusLabel}
            </span>
          </div>
          <button
            className="hrms-employee-icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close chat"
          >
            <Icon name="close" size={16} />
          </button>
        </header>

        <div className="hrms-chat-messages" ref={listRef} aria-live="polite">
          {messages.length ? (
            messages.map(message => (
              <div key={message.id} className={`hrms-chat-message hrms-chat-message--${message.from}`}>
                {message.attachments?.length > 0 && (
                  <div className="hrms-chat-message-attachments">
                    {message.attachments.map(file =>
                      file.type?.startsWith('image/') ? (
                        <a
                          key={file.id}
                          className="hrms-chat-attachment-image"
                          href={file.url}
                          target="_blank"
                          rel="noreferrer"
                          title={file.name}
                        >
                          <img src={file.url} alt={file.name} />
                        </a>
                      ) : (
                        <a
                          key={file.id}
                          className="hrms-chat-attachment-file"
                          href={file.url}
                          download={file.name}
                          title={file.name}
                        >
                          <Icon name="file" size={15} />
                          <span>
                            <strong>{file.name}</strong>
                            <small>{formatFileSize(file.size)}</small>
                          </span>
                        </a>
                      )
                    )}
                  </div>
                )}
                {message.text ? <p>{message.text}</p> : null}
                <time>{message.time}</time>
              </div>
            ))
          ) : (
            <p className="hrms-chat-empty">No messages yet. Start the conversation with {employee.name}.</p>
          )}
        </div>

        {pendingFiles.length > 0 && (
          <div className="hrms-chat-pending" aria-label="Attachments ready to send">
            {pendingFiles.map(file => (
              <span key={file.id} className="hrms-chat-pending-item">
                {file.type.startsWith('image/') ? (
                  <img className="hrms-chat-pending-thumb" src={file.url} alt="" />
                ) : (
                  <Icon name="file" size={14} />
                )}
                <span className="hrms-chat-pending-name" title={file.name}>{file.name}</span>
                <button
                  type="button"
                  onClick={() => removePending(file.id)}
                  aria-label={`Remove ${file.name}`}
                >
                  <Icon name="close" size={12} />
                </button>
              </span>
            ))}
          </div>
        )}

        <form className="hrms-chat-form" onSubmit={submit}>
          <input
            ref={fileInputRef}
            className="hrms-chat-file-input"
            type="file"
            multiple
            onChange={handleFiles}
            tabIndex={-1}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={event => setDraft(event.target.value)}
            placeholder="Type a message..."
            aria-label="Message"
            maxLength={500}
          />
          <button
            className="hrms-chat-attach"
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Attach files"
            title="Attach files"
          >
            <Icon name="paperclip" size={18} />
          </button>
          <button
            className="hrms-chat-send"
            type="submit"
            disabled={!draft.trim() && pendingFiles.length === 0}
            aria-label="Send message"
          >
            <Icon name="send" size={17} />
          </button>
        </form>
      </aside>
    </div>
  )
}

function FilterSelect({ label, allLabel, value, options, onChange }) {
  return (
    <label className="hrms-employee-select-wrap">
      <span className="hrms-employee-sr-only">{label}</span>
      <select value={value} onChange={event => onChange(event.target.value)}>
        <option>{allLabel}</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

function EmployeeDetails({ employee, showPersonal, onClose }) {
  if (!employee) return null

  const fields = [
    ['Employee ID', employee.id],
    ['Role', employee.role],
    ['Department', employee.department],
    ['Office', employee.office],
    ['Reporting To', employee.reportingTo],
    ['Work Email', employee.email],
    ['Work Phone', employee.phone],
    ['Personal Email', employee.personalEmail],
    ['Personal Phone', employee.personalPhone],
    ['Address', employee.address],
    ['Joining Date', formatDate(employee.joiningDate)],
    ['Current Status', employee.status],
    ['KYC Status', employee.kycStatus],
    ['PCC Status', employee.pccStatus],
  ].filter(([label]) => showPersonal || !label.startsWith('Personal'))

  return (
    <div className="hrms-employee-modal-backdrop" onClick={onClose}>
      <section
        className="hrms-employee-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hrms-employee-modal-title"
        onClick={event => event.stopPropagation()}
      >
        <header className="hrms-employee-modal-header">
          <div className="hrms-employee-modal-person">
            <Avatar employee={employee} />
            <div>
              <h2 id="hrms-employee-modal-title">{employee.name}</h2>
              <p>{employee.role || 'Role not provided'}</p>
            </div>
          </div>
          <button className="hrms-employee-icon-button" type="button" onClick={onClose} aria-label="Close employee details">
            <Icon name="close" />
          </button>
        </header>
        <div className="hrms-employee-detail-grid">
          {fields.map(([label, value]) => (
            <div className="hrms-employee-detail-item" key={label}>
              <span>{label}</span>
              <strong>{value || DASH}</strong>
            </div>
          ))}
        </div>
        <footer className="hrms-employee-modal-footer">
          <button className="hrms-employee-button hrms-employee-button--secondary" type="button" onClick={onClose}>
            Close
          </button>
        </footer>
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Shared employee table: used by the flat list and by every manager  */
/*  team in the HRMS Admin branch stack, so the design stays identical.*/
/* ------------------------------------------------------------------ */
function EmployeeTable({ cols, rows, startIndex = 0, emptyText = 'No employees match the selected filters.' }) {
  const usesPercent = cols.some(c => typeof c.w === 'string')
  const minWidth = usesPercent ? 900 : cols.reduce((sum, c) => sum + c.w, 0)

  return (
    <section className="hrms-employee-table-card" aria-label="Employee directory">
      <div className="hrms-employee-table-scroll">
        <table className="hrms-employee-table" style={{ minWidth }}>
          <thead>
            <tr>
              {cols.map(c => (
                <th key={c.id} className={`col-${c.id}`} style={{ width: c.w }}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((employee, index) => (
              <tr key={employee.id}>
                {cols.map(c => {
                  const extra = typeof c.tdClass === 'function' ? c.tdClass(employee) : c.tdClass
                  return (
                    <td key={c.id} className={[`col-${c.id}`, c.center && 'col-center', extra].filter(Boolean).join(' ')}>
                      {c.cell(employee, startIndex + index)}
                    </td>
                  )
                })}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={cols.length || 1} className="hrms-employee-empty">{emptyText}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  HRMS Admin: one card per manager, "View Team" opens their table.   */
/* ------------------------------------------------------------------ */
function ManagerCard({ manager, team, cols, canView, canChat, chatActive, onView, onChat }) {
  const [open, setOpen] = useState(false)
  const panelId = `hrms-team-${manager.id}`

  return (
    <article className="hrms-manager-block">
      <div className="hrms-manager-card">
        <div className="hrms-manager-person">
          <Avatar employee={manager} />
          <span className="hrms-manager-identity">
            <strong>{manager.name}, <span className="hrms-manager-role">{manager.role || 'Manager'}</span></strong>
            <small>{manager.id}</small>
          </span>
        </div>

        <div className="hrms-manager-contact">
          {manager.email ? (
            <a className="hrms-employee-contact-item" href={`mailto:${manager.email}`} title={manager.email}>
              <Icon name="mail" size={14} />
              <span>{manager.email}</span>
            </a>
          ) : null}
          {manager.phone ? (
            <a className="hrms-employee-contact-item" href={`tel:${manager.phone}`} title={manager.phone}>
              <Icon name="phone" size={14} />
              <span>{manager.phone}</span>
            </a>
          ) : null}
        </div>

        <span className={`hrms-employee-status hrms-employee-status--${statusClass(manager.status)}`}>
          {manager.status}
        </span>

        <div className="hrms-manager-actions">
          {canChat && (
            <button
              className={`hrms-employee-icon-button${chatActive ? ' is-active' : ''}`}
              type="button"
              onClick={() => onChat(manager)}
              aria-label={`Chat with ${manager.name}`}
              title="Chat"
            >
              <Icon name="chat" size={16} />
            </button>
          )}
          {canView && (
            <button
              className="hrms-employee-icon-button"
              type="button"
              onClick={() => onView(manager)}
              aria-label={`View ${manager.name}`}
              title="View manager"
            >
              <Icon name="eye" size={16} />
            </button>
          )}
        </div>

        <button
          type="button"
          className={`hrms-manager-toggle${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(value => !value)}
        >
          <span>View Team ({team.length})</span>
          <span className="hrms-manager-toggle-icon"><Icon name="chevronDown" size={16} /></span>
        </button>
      </div>

      {open && (
        <div className="hrms-manager-team" id={panelId}>
          <EmployeeTable cols={cols} rows={team} emptyText="No employees match the selected filters." />
        </div>
      )}
    </article>
  )
}

function BranchStack({ managers, teamsByManager, cols, canView, canChat, chatEmployeeId, onView, onChat }) {
  return (
    <section className="hrms-branch-stack" aria-label="Branches and managers">
      {BRANCHES.map(branch => {
        const branchManagers = managers.filter(manager => manager.office === branch)
        return (
          <div className="hrms-branch-section" key={branch}>
            <h2 className="hrms-branch-heading">{branch}</h2>
            {branchManagers.map(manager => (
              <ManagerCard
                key={manager.id}
                manager={manager}
                team={teamsByManager[manager.id] || []}
                cols={cols}
                canView={canView}
                canChat={canChat}
                chatActive={chatEmployeeId === manager.id}
                onView={onView}
                onChat={onChat}
              />
            ))}
            {branchManagers.length === 0 && (
              <p className="hrms-branch-empty">No managers in this branch yet.</p>
            )}
          </div>
        )
      })}
    </section>
  )
}

export default function Employees({
  role: viewerRole,
  employees: employeeRecords,
  onAddEmployee,
  onEditEmployee,
  onSendMessage,
}) {
  const access = useMemo(() => getAccess('employees', viewerRole), [viewerRole])

  const [filters, setFilters] = useState({
    department: 'All Departments',
    office: 'All Offices',
    role: 'All Roles',
    status: 'All Status',
  })
  const [viewMode, setViewMode] = useState('list')
  const [currentPage, setCurrentPage] = useState(1)
  const [activeEmployee, setActiveEmployee] = useState(null)
  const [openMenuId, setOpenMenuId] = useState(null)
  const [notice, setNotice] = useState('')
  const [chatEmployee, setChatEmployee] = useState(null)
  const [chats, setChats] = useState({})
  const [salesEmployee, setSalesEmployee] = useState(null)
  const [reportsEmployee, setReportsEmployee] = useState(null)

  const sourceRecords = Array.isArray(employeeRecords)
    ? employeeRecords
    : DEFAULT_EMPLOYEES

  const employees = useMemo(
    () => sourceRecords.map(normaliseEmployee),
    [sourceRecords]
  )

  const stats = useMemo(() => {
    const total = employees.length
    const onLeave = employees.filter(isOnLeave).length
    const inactive = employees.filter(isInactive).length
    const active = Math.max(0, total - onLeave - inactive)

    return {
      total,
      active,
      onLeave,
      inactive,
      pip: employees.filter(employee =>
        cleanLabel(employee.status) === 'active pip' ||
        cleanLabel(employee.status) === 'on pip'
      ).length,
      suspension: employees.filter(employee =>
        isOneOf(employee.status, ['blocked / suspended', 'suspended'])
      ).length,
      notice: employees.filter(employee =>
        cleanLabel(employee.status) === 'notice period'
      ).length,
      warning: employees.filter(employee =>
        cleanLabel(employee.status) === 'warning period' ||
        Boolean(employee.warningStatus)
      ).length,
      termination: employees.filter(employee =>
        isOneOf(employee.status, ['terminated', 'termination'])
      ).length,
      onboarding: employees.filter(isOnboarding).length,
      kycPending: employees.filter(employee => isPending(employee.kycStatus)).length,
      pccPending: employees.filter(employee => isPending(employee.pccStatus)).length,
    }
  }, [employees])

  const primaryCards = [
    {
      id: 'total', label: 'Total Staff',
      value: stats.total,
      icon: 'users',
      tone: 'blue',
    },
    {
      id: 'active', label: 'Active',
      value: stats.active,
      percentage: percentage(stats.active, stats.total),
      icon: 'check',
      tone: 'green',
    },
    {
      id: 'onLeave', label: 'On Leave',
      value: stats.onLeave,
      percentage: percentage(stats.onLeave, stats.total),
      icon: 'wind',
      tone: 'orange',
    },
    {
      id: 'inactive', label: 'Inactive',
      value: stats.inactive,
      percentage: percentage(stats.inactive, stats.total),
      icon: 'inactive',
      tone: 'red',
    },
  ]

  const secondaryCards = [
    { id: 'pip', label: 'On PIP', value: stats.pip, icon: 'pip', tone: 'purple' },
    { id: 'suspension', label: 'Suspension', value: stats.suspension, icon: 'suspension', tone: 'red' },
    { id: 'notice', label: 'Notice Period', value: stats.notice, icon: 'calendarClock', tone: 'blue' },
    { id: 'warning', label: 'Warning Period', value: stats.warning, icon: 'warning', tone: 'orange' },
    { id: 'termination', label: 'Termination', value: stats.termination, icon: 'userX', tone: 'red' },
    { id: 'kycPending', label: 'KYC Pending', value: stats.kycPending, icon: 'idCard', tone: 'amber' },
    { id: 'pccPending', label: 'PCC Pending', value: stats.pccPending, icon: 'fileSearch', tone: 'teal' },
    { id: 'onboarding', label: 'Onboarding Employee', value: stats.onboarding, icon: 'userPlus', tone: 'indigo' },
  ]

  const cardById = Object.fromEntries([...primaryCards, ...secondaryCards].map(card => [card.id, card]))
  const visibleCards = access.kpis
    .map(id => cardById[id] && { ...cardById[id], label: access.kpiLabels[id] ?? cardById[id].label })
    .filter(Boolean)
  const kpiCols = visibleCards.length > 6 ? Math.ceil(visibleCards.length / 2) : Math.max(1, visibleCards.length)

  const departments = useMemo(
    () => [...new Set(employees.map(employee => employee.department).filter(Boolean))].sort(),
    [employees]
  )
  const offices = useMemo(
    () => [...new Set(employees.map(employee => employee.office).filter(Boolean))].sort(),
    [employees]
  )
  const roles = useMemo(
    () => [...new Set(employees.map(employee => employee.role).filter(Boolean))].sort(),
    [employees]
  )
  const statuses = useMemo(
    () => [
      ...new Set([
        ...EMPLOYEE_STATUSES,
        'Active',
        'Warning Period',
        'Terminated',
        ...employees.map(employee => employee.status).filter(Boolean),
      ]),
    ],
    [employees]
  )

  const filteredEmployees = useMemo(() => {
    return employees.filter(employee => {
      const matchesDepartment =
        filters.department === 'All Departments' ||
        employee.department === filters.department
      const matchesOffice =
        filters.office === 'All Offices' ||
        employee.office === filters.office
      const matchesRole =
        filters.role === 'All Roles' || employee.role === filters.role
      const matchesStatus =
        filters.status === 'All Status' || employee.status === filters.status

      return (
        matchesDepartment &&
        matchesOffice &&
        matchesRole &&
        matchesStatus
      )
    })
  }, [employees, filters])

  // HRMS Admin: managers and their (filtered) teams
  const managers = useMemo(
    () => employees.filter(employee => employee.role === MANAGER_DESIGNATION),
    [employees]
  )
  const teamsByManager = useMemo(() => {
    const map = {}
    filteredEmployees.forEach(employee => {
      if (employee.role === MANAGER_DESIGNATION || !employee.managerId) return
      ;(map[employee.managerId] ||= []).push(employee)
    })
    return map
  }, [filteredEmployees])

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const pageStart = (safePage - 1) * PAGE_SIZE
  const pageEmployees = filteredEmployees.slice(pageStart, pageStart + PAGE_SIZE)
  const firstVisible = filteredEmployees.length ? pageStart + 1 : 0
  const lastVisible = Math.min(pageStart + PAGE_SIZE, filteredEmployees.length)
  function updateFilter(key, value) {
    setFilters(previous => ({ ...previous, [key]: value }))
    setCurrentPage(1)
  }

  function openChat(employee) {
    if (!access.can('chat')) return
    setOpenMenuId(null)
    setChatEmployee(current => (current?.id === employee.id ? null : employee))
  }

  function sendMessage(employee, text, attachments = []) {
    if (!access.can('chat')) return
    const message = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      from: 'me',
      text,
      attachments,
      time: new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }),
    }
    setChats(previous => ({
      ...previous,
      [employee.id]: [...(previous[employee.id] || []), message],
    }))
    if (onSendMessage) onSendMessage(employee.raw, text, attachments)
  }

  function handleAddEmployee() {
    if (!access.can('add')) return
    if (onAddEmployee) {
      onAddEmployee()
    } else {
      setNotice('Connect the Add Employee button to your employee creation form.')
    }
  }

  async function copyEmployeeId(employee) {
    if (!access.can('copyId')) return
    try {
      if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable')
      }
      await navigator.clipboard.writeText(employee.id)
      setNotice(`Copied ${employee.id}`)
    } catch {
      setNotice('Copy is unavailable in this browser. Employee ID: ' + employee.id)
    }
    setOpenMenuId(null)
  }

  function handleEditEmployee(employee) {
    if (!access.can('edit')) return
    if (onEditEmployee) onEditEmployee(employee.raw)
    else setNotice('Connect this action to your employee editing form.')
    setOpenMenuId(null)
  }

  const pageNumbers = (() => {
    const start = Math.max(1, Math.min(safePage - 2, totalPages - 4))
    return Array.from(
      { length: Math.min(5, totalPages) },
      (_, index) => start + index
    )
  })()

  const COLUMNS = {
    sr: { label: 'Sr. No.', w: 56, center: true, tdClass: 'hrms-employee-sr-cell', cell: (e, i) => i + 1 },
    employee: {
      label: 'Employee', w: 164,
      cell: e => (
        <div className="hrms-employee-person">
          <Avatar employee={e} />
          <span><strong>{e.name}</strong><small>{e.id}</small></span>
        </div>
      ),
    },
    email: {
      label: 'Email', w: 140,
      cell: e => e.email ? (
        <a className="hrms-employee-contact-item" href={`mailto:${e.email}`} title={e.email}>
          <Icon name="mail" size={14} />
          <span>{e.email}</span>
        </a>
      ) : DASH,
    },
    phone: {
      label: 'Phone Number', w: 124,
      cell: e => e.phone ? (
        <a className="hrms-employee-contact-item hrms-employee-contact-phone" href={`tel:${e.phone}`} title={e.phone}>
          <Icon name="phone" size={14} />
          <span>{e.phone}</span>
        </a>
      ) : DASH,
    },
    designation: { label: 'Designation', w: 110, center: true, cell: e => e.role || DASH },
    department: { label: 'Department', w: 104, center: true, cell: e => e.department || DASH },
    joining: { label: 'Joining Date', w: 104, center: true, cell: e => formatDate(e.joiningDate) },
    agents: { label: 'No. of Agents Handling', w: 118, center: true, cell: e => agentsHandledBy(e.id) },
    enrolments: { label: 'Enrollments This Month', w: 136, center: true, cell: e => enrolmentsThisMonth(e.id) },
    status: {
      label: 'Status', w: 116, center: true, tdClass: 'hrms-employee-status-cell',
      cell: e => (
        <span className={`hrms-employee-status hrms-employee-status--${statusClass(e.status)}`}>{e.status}</span>
      ),
    },
    performance: {
      label: 'Performance', w: 116, center: true,
      cell: e => (
        <div className="hrms-employee-perf-actions">
          {access.can('viewPerformance') && (
            <button
              type="button"
              className="hrms-employee-perf-btn"
              onClick={() => setSalesEmployee(e)}
              aria-haspopup="dialog"
              aria-label={`View sales panel for ${e.name}`}
            >
              Sales
            </button>
          )}
          {access.can('viewReports') && (
            <button
              type="button"
              className="hrms-employee-perf-btn"
              onClick={() => setReportsEmployee(e)}
              aria-haspopup="dialog"
              aria-label={`View daily reports for ${e.name}`}
            >
              Reports
            </button>
          )}
        </div>
      ),
    },
    chat: {
      label: 'Chat', w: 52, center: true, tdClass: 'hrms-employee-chat-cell',
      cell: e => (
        <button
          className={`hrms-employee-icon-button${chatEmployee?.id === e.id ? ' is-active' : ''}`}
          type="button"
          onClick={() => openChat(e)}
          aria-label={`Chat with ${e.name}`}
          aria-pressed={chatEmployee?.id === e.id}
          title="Chat"
        >
          <Icon name="chat" size={16} />
        </button>
      ),
    },
    actions: {
      label: 'Actions', w: 82, center: true, tdClass: 'hrms-employee-actions-cell',
      cell: e => (
        <>
          {access.can('view') && (
            <button
              className="hrms-employee-icon-button"
              type="button"
              onClick={() => setActiveEmployee(e)}
              aria-label={`View ${e.name}`}
              title="View employee"
            >
              <Icon name="eye" size={16} />
            </button>
          )}
          {(access.can('view') || access.can('edit') || access.can('copyId')) && (
            <div className="hrms-employee-menu-wrap">
              <button
                className="hrms-employee-icon-button"
                type="button"
                onClick={() => setOpenMenuId(openMenuId === e.id ? null : e.id)}
                aria-label={`More actions for ${e.name}`}
                aria-expanded={openMenuId === e.id}
              >
                <Icon name="more" size={16} />
              </button>
              {openMenuId === e.id && (
                <div className="hrms-employee-row-menu">
                  {access.can('view') && (
                    <button type="button" onClick={() => { setActiveEmployee(e); setOpenMenuId(null) }}>View details</button>
                  )}
                  {access.can('edit') && (
                    <button type="button" onClick={() => handleEditEmployee(e)}>Edit employee</button>
                  )}
                  {access.can('copyId') && (
                    <button type="button" onClick={() => copyEmployeeId(e)}>Copy employee ID</button>
                  )}
                </div>
              )}
            </div>
          )}
        </>
      ),
    },
  }
  const cols = access.columns
    .map(id => COLUMNS[id] && ({
      id,
      ...COLUMNS[id],
      label: access.columnLabels[id] ?? COLUMNS[id].label,
      w: access.columnWidths[id] ?? COLUMNS[id].w,
    }))
    .filter(Boolean)

  return (
    <main className="hrms-employees-page">
      <header className="hrms-employees-heading">
        <div>
          <h1>Employees</h1>
          <p>Manage and view all employees across the organization.</p>
        </div>
        {access.can('add') && (
          <button
            className="hrms-employee-button hrms-employee-button--primary"
            type="button"
            onClick={handleAddEmployee}
          >
            <Icon name="plus" size={19} />
            <span>Add Employee</span>
          </button>
        )}
      </header>

      {visibleCards.length > 0 && (
        <section
          className="hrms-employee-kpi-section"
          style={{ '--emp-kpi-desktop': kpiCols }}
          aria-label="Employee statistics"
        >
          <div className="hrms-employee-kpi-grid">
            {visibleCards.map(item => <KpiCard key={item.id} item={item} />)}
          </div>
        </section>
      )}

      <section className="hrms-employee-toolbar" aria-label="Employee filters">
        <div
          className="hrms-employee-select-filters"
          style={access.branchNav ? { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } : undefined}
        >
          <FilterSelect
            label="Filter by department"
            allLabel="All Departments"
            value={filters.department}
            options={departments}
            onChange={value => updateFilter('department', value)}
          />
          {!access.branchNav && (
            <FilterSelect
              label="Filter by office"
              allLabel="All Offices"
              value={filters.office}
              options={offices}
              onChange={value => updateFilter('office', value)}
            />
          )}
          {!access.branchNav && (
            <FilterSelect
              label="Filter by role"
              allLabel="All Roles"
              value={filters.role}
              options={roles}
              onChange={value => updateFilter('role', value)}
            />
          )}
          <FilterSelect
            label="Filter by status"
            allLabel="All Status"
            value={filters.status}
            options={statuses}
            onChange={value => updateFilter('status', value)}
          />
        </div>

        {!access.branchNav && (
          <div className="hrms-employee-view-toggle" role="group" aria-label="Choose employee view">
            <button
              type="button"
              className={viewMode === 'list' ? 'is-active' : ''}
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
            >
              <Icon name="list" size={20} />
            </button>
            <button
              type="button"
              className={viewMode === 'grid' ? 'is-active' : ''}
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
            >
              <Icon name="grid" size={19} />
            </button>
          </div>
        )}
      </section>

      {notice && (
        <div className="hrms-employee-notice" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} aria-label="Dismiss message">
            <Icon name="close" size={15} />
          </button>
        </div>
      )}

      {access.branchNav ? (
        <BranchStack
          managers={managers}
          teamsByManager={teamsByManager}
          cols={cols}
          canView={access.can('view')}
          canChat={access.can('chat')}
          chatEmployeeId={chatEmployee?.id}
          onView={setActiveEmployee}
          onChat={openChat}
        />
      ) : viewMode === 'list' ? (
        <EmployeeTable cols={cols} rows={pageEmployees} startIndex={pageStart} />
      ) : (
        <section className="hrms-employee-grid-view" aria-label="Employee cards">
          {pageEmployees.map(employee => (
            <article className="hrms-employee-grid-card" key={employee.id}>
              <div className="hrms-employee-grid-card-top">
                <Avatar employee={employee} />
                <span className={`hrms-employee-status hrms-employee-status--${statusClass(employee.status)}`}>
                  {employee.status}
                </span>
              </div>
              <h3>{employee.name}</h3>
              <p>{employee.role || DASH}</p>
              <div className="hrms-employee-grid-meta">
                <span>{employee.id}</span>
                <span>{employee.department || DASH}</span>
                <span>{employee.office || DASH}</span>
              </div>
              {access.can('view') && (
                <button
                  className="hrms-employee-button hrms-employee-button--secondary"
                  type="button"
                  onClick={() => setActiveEmployee(employee)}
                >
                  <Icon name="eye" size={16} />
                  View details
                </button>
              )}
            </article>
          ))}
          {pageEmployees.length === 0 && (
            <div className="hrms-employee-empty-card">
              No employees match the selected filters.
            </div>
          )}
        </section>
      )}

      {!access.branchNav && (
        <footer className="hrms-employee-pagination">
          <span className="hrms-employee-pagination-summary">
            Showing {firstVisible}–{lastVisible} of {filteredEmployees.length} employees
          </span>
          <div className="hrms-employee-pagination-controls">
            <button
              type="button"
              className="hrms-employee-page-button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage(1)}
              aria-label="First page"
            >
              «
            </button>
            {pageNumbers.map(page => (
              <button
                type="button"
                key={page}
                className={`hrms-employee-page-button${safePage === page ? ' is-active' : ''}`}
                onClick={() => setCurrentPage(page)}
                aria-current={safePage === page ? 'page' : undefined}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="hrms-employee-page-button"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage(page => Math.min(page + 1, totalPages))}
              aria-label="Next page"
            >
              <Icon name="chevron" size={17} />
            </button>
          </div>
          <label className="hrms-employee-go-to">
            <span>Go to:</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={safePage}
              onChange={event => {
                const nextPage = Number(event.target.value)
                if (nextPage >= 1 && nextPage <= totalPages) setCurrentPage(nextPage)
              }}
              aria-label="Go to page number"
            />
          </label>
        </footer>
      )}

      {access.can('view') && (
        <EmployeeDetails
          employee={activeEmployee}
          showPersonal={access.can('viewPersonal')}
          onClose={() => setActiveEmployee(null)}
        />
      )}

      {access.can('viewPerformance') && salesEmployee && (
        <EmployeeSalesModal employee={salesEmployee} onClose={() => setSalesEmployee(null)} />
      )}

      {access.can('viewReports') && reportsEmployee && (
        <EmployeeReportsModal employee={reportsEmployee} onClose={() => setReportsEmployee(null)} />
      )}

      {access.can('chat') && chatEmployee && (
        <ChatBox
          employee={chatEmployee}
          messages={chats[chatEmployee.id] || []}
          onSend={sendMessage}
          onClose={() => setChatEmployee(null)}
        />
      )}
    </main>
  )
}