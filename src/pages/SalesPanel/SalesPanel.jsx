import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './SalesPanel.css'
import { Kpis, Panel, LineChart } from '../../components'
import { SALES, CLIENT_PERFORMANCE, SALES_ENTRIES, ATTENTION, COUNTRIES, AREAS_BY_COUNTRY } from '../../data/sales'
import { salesKpis } from '../../selectors/employeePerformance'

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

// CLIENT_PERFORMANCE rows are [short, clientsGained, workingHours, long].
// LineChart expects [short, value, long], so pick the clients-gained column.
const toChartData = (rows = [], valueIndex) => rows.map(row => [row[0], row[valueIndex], row[3]])

/* ================================================================== */
/*  StatusBadge — overall client / lead status (entry.status)          */
/* ================================================================== */

function StatusBadge({ status }) {
  if (!status) return <span className="sp-muted">—</span>
  const tone = status.toLowerCase().replace(/\s+/g, '-')
  return <span className={`sp-status-badge is-${tone}`}>{status}</span>
}

/* ================================================================== */
/*  CallHistoryModal — all calls for one entry                         */
/* ================================================================== */

const FOCUSABLE = 'button, [href], audio[controls], select, input, textarea, [tabindex]:not([tabindex="-1"])'

const POPOVER_WIDTH = 380
const POPOVER_GAP = 8
const VIEWPORT_MARGIN = 12

// Places the popover next to the clicked button, flipping above when there is more room there.
const popoverStyle = anchor => {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const width = Math.min(POPOVER_WIDTH, vw - VIEWPORT_MARGIN * 2)
  const left = Math.max(VIEWPORT_MARGIN, Math.min(anchor.left, vw - width - VIEWPORT_MARGIN))
  const below = vh - anchor.bottom - POPOVER_GAP - VIEWPORT_MARGIN
  const above = anchor.top - POPOVER_GAP - VIEWPORT_MARGIN
  return below >= above
    ? { width, left, top: anchor.bottom + POPOVER_GAP, maxHeight: below }
    : { width, left, bottom: vh - anchor.top + POPOVER_GAP, maxHeight: above }
}

function CallHistoryModal({ title, subtitle, calls = [], anchor, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }
      // Keep keyboard focus inside the dialog.
      if (event.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll(FOCUSABLE)
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    // The popover is anchored to a button, so close it if the page moves underneath it.
    const onScroll = event => {
      if (dialogRef.current && dialogRef.current.contains(event.target)) return
      onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onClose)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onClose)
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  // Close only when the backdrop itself is pressed, never for clicks inside the dialog.
  const handleBackdropMouseDown = event => {
    if (event.target === event.currentTarget) onClose()
  }

  return createPortal(
    <div className="sp-modal-backdrop" onMouseDown={handleBackdropMouseDown}>
      <div
        className="sp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
        style={popoverStyle(anchor)}
      >
        <div className="sp-modal-head">
          <div className="sp-modal-titles">
            <h3 id={titleId} className="sp-modal-title">{title}</h3>
            <span className="sp-modal-sub">{subtitle}</span>
          </div>
          <button
            type="button"
            className="sp-modal-close"
            onClick={onClose}
            aria-label="Close call history"
            ref={closeRef}
          >
            ×
          </button>
        </div>

        <div className="sp-modal-body">
          {calls.length ? calls.map(call => (
            <section className="sp-call-item" key={call.id || call.callNumber}>
              <div className="sp-call-heading">
                <h4 className="sp-call-title">Call {call.callNumber}</h4>
                {call.status && (
                  <span className={`sp-call-status ${call.status === 'Completed' ? 'is-complete' : 'is-pending'}`}>
                    {call.status}
                  </span>
                )}
              </div>
              <dl className="sp-call-fields">
                <dt>Date</dt>
                <dd>{call.date ? day(call.date) : 'Not available'}</dd>
                <dt>Description</dt>
                <dd>{call.comments || 'No comments added.'}</dd>
                <dt>Recording</dt>
                <dd>
                  {call.recordingUrl ? (
                    <audio className="sp-audio" controls preload="none" src={call.recordingUrl}>
                      Your browser does not support audio playback.
                    </audio>
                  ) : (
                    <span className="sp-recording-empty">No recording attached</span>
                  )}
                </dd>
              </dl>
            </section>
          )) : <p className="sp-muted">No calls logged for this entry.</p>}
        </div>
      </div>
    </div>,
    document.body,
  )
}

/* ================================================================== */
/*  EntriesTable — plain text cells + one emphasized primary column    */
/* ================================================================== */

const COLUMN_COUNT = 11

function EntriesTable({ panel, entries, onEscalate, escalatedIds }) {
  const isB2B = panel === 'b2b'
  const [history, setHistory] = useState(null) // { entry, anchor } | null
  const closeHistory = useCallback(() => setHistory(null), [])
  const openHistory = (entry, button) => {
    const { top, bottom, left } = button.getBoundingClientRect()
    setHistory({ entry, anchor: { top, bottom, left } })
  }

  return (
    <Panel title={`${isB2B ? 'B2B' : 'B2C'} Entries`}>
      <div className="sp-table-summary">
        <span>{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</span>
        <span className="sp-muted">Open Call History to see notes and recordings.</span>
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
              <th>Call History</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {entries.length ? entries.map((entry, index) => {
              const escalated = escalatedIds.includes(entry.id)
              const callCount = (entry.calls || []).length
              const entryName = isB2B ? entry.companyName : entry.studentName
              return (
                <tr key={entry.id}>
                  <td className="sp-cell sp-cell-sr">{index + 1}</td>

                  {/* Primary column — the only emphasized cell in the row */}
                  <td className="sp-cell sp-cell-primary">
                    <strong className="sp-primary-name">{entryName}</strong>
                    <small className="sp-primary-meta">{entry.id}</small>
                  </td>

                  <td className="sp-cell">{isB2B ? entry.concernPerson : entry.inquiry}</td>
                  <td className="sp-cell"><a href={`tel:${entry.mobile}`}>{entry.mobile || '—'}</a></td>
                  <td className="sp-cell">
                    {entry.email ? <a className="sp-email-pill" href={`mailto:${entry.email}`}>{entry.email}</a> : '—'}
                  </td>
                  <td className="sp-cell">{entry.address || '—'}</td>
                  <td className="sp-cell">{entry.state || '—'}</td>
                  <td className="sp-cell">{entry.country || '—'}</td>

                  <td className="sp-cell sp-cell-calls">
                    <button
                      type="button"
                      className="sp-history-btn"
                      disabled={!callCount}
                      aria-haspopup="dialog"
                      aria-label={`View call history for ${entryName}, ${callCount} ${callCount === 1 ? 'call' : 'calls'}`}
                      onClick={event => openHistory(entry, event.currentTarget)}
                    >
                      {callCount ? `${callCount} ${callCount === 1 ? 'call' : 'calls'}` : 'No calls'}
                    </button>
                  </td>

                  <td className="sp-cell sp-cell-status"><StatusBadge status={entry.status} /></td>

                  <td className="sp-cell sp-cell-action">
                    <button
                      type="button"
                      className={`sp-escalate-btn ${escalated ? 'is-escalated' : ''}`}
                      disabled={escalated}
                      onClick={() => onEscalate(entry)}
                    >
                      {escalated ? 'Request Sent' : 'Ask Manager'}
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

      {history && (
        <CallHistoryModal
          title="Call History"
          subtitle={`${isB2B ? history.entry.companyName : history.entry.studentName} · ${history.entry.id}`}
          calls={history.entry.calls}
          anchor={history.anchor}
          onClose={closeHistory}
        />
      )}
    </Panel>
  )
}

/* ================================================================== */
/*  SalesPanel — B2B/B2C switch, filters, KPIs, performance, entries   */
/* ================================================================== */

// ownerId (optional): show only this employee's entries (used by the Employees page modal).
export default function SalesPanel({ ownerId }) {
  const [panel, setPanel] = useState('b2b')
  const [period, setPeriod] = useState('today')
  const [f, setF] = useState({ country: '', state: '', date: '' })
  const [escalatedIds, setEscalatedIds] = useState([])
  const set = patch => setF(prev => ({ ...prev, ...patch }))
  const name = PANELS.find(p => p[0] === panel)[1]
  const areas = AREAS_BY_COUNTRY[f.country] || []

  // Performance: potential clients gained vs working hours (same x-axis, two charts).
  const performanceRows = CLIENT_PERFORMANCE[panel]?.[period] || []
  const clientsData = useMemo(() => toChartData(performanceRows, 1), [performanceRows])

  const entries = useMemo(() => (SALES_ENTRIES[panel] || []).filter(entry =>
    (!ownerId || entry.ownerId === ownerId) &&
    (!f.country || entry.country === f.country) &&
    (!f.state || entry.state === f.state) &&
    (!f.date || entry.createdAt === f.date)
  ), [panel, ownerId, f.country, f.state, f.date])

  // KPI cards are derived from the filtered entries with the SAME function the
  // Employees page uses (selectors/employeePerformance.js), so the numbers always agree.
  const k = useMemo(() => salesKpis(entries), [entries])
  const shared = SALES[panel].kpis.shared // no source field for this yet; stays static until the backend provides it

  const cards = [
    ['Call Made Today', k.callsToday, 'Calls'],
    ['Follow Up Today', k.followUp, 'Agents'],
    { label: 'Pending Calls', value: k.pendingCalls, note: 'Still to call', tone: 'alert' },
    ['Potential Agents', k.potential, 'Agents'],
    ['Interested Agents', k.interested, 'Agents'],
    ['Not Interested Agents', k.notInterested, 'Agents'],
    ['Data Shared', shared, 'Shared today'],
  ]

  const attentionRows = ATTENTION
    .filter(a => a.panel === panel && (!f.country || a.country === f.country) && (!f.state || a.state === f.state) && (!f.date || a.due <= f.date))
    .map(a => ({ ...a, dueLabel: `${a.state}, ${a.country} · due ${day(a.due)}` }))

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
      entry.status || '',
      escalatedIds.includes(entry.id) ? 'Request Sent' : (entry.escalation?.status || 'Not escalated'),
    ])

    csv(`sales-${panel}-entries-${new Date().toLocaleDateString('en-CA')}.csv`, [
      ['Sr. No.', panel === 'b2b' ? 'Company Name' : 'Student Name', panel === 'b2b' ? 'Concern Person' : 'Inquiry', 'Mobile', 'Email', 'Address', 'State', 'Country', 'Call History', 'Status', 'Escalation'],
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

      <div className="grid2" style={ownerId ? { gridTemplateColumns: '1fr' } : undefined}>
        <Panel title={`Performance · ${name}`}>
          <div className="sp-periods" role="group" aria-label="Period">
            {PERIODS.map(([key, label]) => (
              <button key={key} className={period === key ? 'on' : ''} aria-pressed={period === key} onClick={() => setPeriod(key)}>{label}</button>
            ))}
            <span className="muted small sp-unit">{ownerId ? 'Team-wide: ' : ''}Potential clients gained vs working hours</span>
          </div>

          <div className="sp-chart-wrap">
            <div className="sp-chart-main">
              <LineChart data={clientsData} format={value => String(value)} label={`Potential clients gained, ${period}`} />
            </div>
          </div>
        </Panel>
        {!ownerId && (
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
        )}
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