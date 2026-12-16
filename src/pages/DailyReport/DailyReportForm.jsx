import { useEffect, useRef, useState } from 'react'
import './DailyReport.css'
import { Panel } from '../../components'
import { useDailyReports } from '../../context/DailyReportsContext'
import { SEGMENTS, SUMMARY_TOTALS, SUMMARY_MANUAL, AGENT_CATEGORIES } from '../../data/dailyReportSchema'
import { AGENTS } from '../../data/hrmsRelations'
import { employeeName, employeeDesignation } from '../../data/demoUsers'
import { canEdit, emptyReport, fillableDates, daysAgo, normalise, reportTotals, validate } from '../../selectors/dailyReport'

const setIn = (obj, path, value) => {
  const [head, ...rest] = path
  return { ...obj, [head]: rest.length ? setIn(obj[head], rest, value) : value }
}
const money = v => `₹${Number(v || 0).toLocaleString('en-IN')}`
const dateLabel = (date, now) => {
  const ago = daysAgo(date, now)
  const text = new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  return `${ago === 0 ? 'Today' : ago === 1 ? 'Yesterday' : `${ago} days ago`} · ${text}`
}

function Field({ field, value, onChange, disabled }) {
  if (field.type === 'categories') {
    return (
      <fieldset className="dr-field dr-wide" disabled={disabled}>
        <legend>{field.label}</legend>
        <div className="dr-checks">
          {AGENT_CATEGORIES.map(c => (
            <label key={c} className="dr-check">
              <input
                type="checkbox"
                checked={value.includes(c)}
                onChange={() => onChange(value.includes(c) ? value.filter(v => v !== c) : [...value, c])}
              />
              {c}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }
  if (field.type === 'textarea') {
    return (
      <label className="dr-field dr-wide">{field.label}
        <textarea rows={3} value={value} disabled={disabled} maxLength={500} onChange={e => onChange(e.target.value)} />
      </label>
    )
  }
  const numeric = field.type === 'number' || field.type === 'money'
  return (
    <label className={'dr-field' + (field.type === 'agents' ? ' dr-wide' : '')}>{field.label}
      <input
        type={numeric ? 'number' : 'text'}
        min={numeric ? 0 : undefined}
        value={value}
        disabled={disabled}
        list={field.type === 'agents' ? 'dr-agent-names' : undefined}
        placeholder={field.type === 'agents' ? 'Separate names with commas' : undefined}
        onChange={e => onChange(e.target.value)}
      />
    </label>
  )
}

function YesNo({ label, value, onChange, disabled }) {
  return (
    <label className="dr-field">{label}
      <select value={value} disabled={disabled} onChange={e => onChange(e.target.value)}>
        <option value="">Select</option>
        <option>Yes</option>
        <option>No</option>
      </select>
    </label>
  )
}

function Segment({ seg, data, update, disabled }) {
  const values = [...Object.values(data.targets), ...Object.values(data.metrics)]
  const filled = values.filter(v => (Array.isArray(v) ? v.length : v !== '')).length
  return (
    <details className="dr-card" open>
      <summary><h3>{seg.title}</h3><span className="dr-progress">{filled} of {values.length} filled</span></summary>
      <div className="dr-body">
        <h4>Targets</h4>
        <div className="dr-grid">
          {seg.targets.map(f => (
            <Field key={f.key} field={f} value={data.targets[f.key]} disabled={disabled} onChange={v => update([seg.id, 'targets', f.key], v)} />
          ))}
          <YesNo label="Target achieved?" value={data.achieved} disabled={disabled} onChange={v => update([seg.id, 'achieved'], v)} />
          {data.achieved === 'No' && (
            <label className="dr-field dr-wide">If no, then explain
              <input value={data.explanation} disabled={disabled} maxLength={300} onChange={e => update([seg.id, 'explanation'], e.target.value)} />
            </label>
          )}
        </div>
        <h4>Today's activity</h4>
        <div className="dr-grid">
          {seg.metrics.map(f => (
            <Field key={f.key} field={f} value={data.metrics[f.key]} disabled={disabled} onChange={v => update([seg.id, 'metrics', f.key], v)} />
          ))}
        </div>
      </div>
    </details>
  )
}

export default function DailyReportForm({ employeeId }) {
  const { getReport, saveReport } = useDailyReports()
  const now = new Date()
  const dates = fillableDates(now)
  const [date, setDate] = useState(dates[0])
  const [draft, setDraft] = useState(() => getReport(employeeId, dates[0]) || emptyReport(employeeId, dates[0]))
  const [errors, setErrors] = useState([])
  const [notice, setNotice] = useState('')
  const dirty = useRef(false)

  const stored = getReport(employeeId, date)
  const editable = canEdit(stored, date, now)
  const submitted = draft.status === 'submitted'
  const totals = reportTotals(draft)

  // switching the date loads that day's saved report (or a blank one)
  useEffect(() => {
    dirty.current = false
    setDraft(getReport(employeeId, date) || emptyReport(employeeId, date))
    setErrors([])
    setNotice('')
  }, [date, employeeId]) // eslint-disable-line react-hooks/exhaustive-deps

  // drafts save themselves; a submitted report changes only when "Update report" is pressed
  useEffect(() => {
    if (!dirty.current || !editable || submitted) return
    const t = setTimeout(() => {
      saveReport({ ...draft, status: 'draft' })
      dirty.current = false
      setNotice('Draft saved automatically.')
    }, 700)
    return () => clearTimeout(t)
  }, [draft]) // eslint-disable-line react-hooks/exhaustive-deps

  const update = (path, value) => {
    dirty.current = true
    setNotice('')
    setDraft(d => setIn(d, path, value))
  }

  const saveDraftNow = () => {
    saveReport({ ...draft, status: 'draft' })
    dirty.current = false
    setNotice('Draft saved.')
  }

  const submit = () => {
    const problems = validate(draft)
    setErrors(problems)
    if (problems.length) return
    const final = { ...normalise(draft), status: 'submitted', submittedAt: draft.submittedAt || new Date().toISOString() }
    saveReport(final)
    setDraft(final)
    dirty.current = false
    setNotice(submitted ? 'Report updated.' : 'Report submitted. You can edit it until midnight.')
  }

  const disabled = !editable

  return (
    <Panel title="Daily Sales & Activities Report">
      <datalist id="dr-agent-names">{AGENTS.map(a => <option key={a.id} value={a.name} />)}</datalist>

      <div className="dr-head">
        <label className="dr-field">Date
          <select value={date} onChange={e => setDate(e.target.value)}>
            {dates.map(d => <option key={d} value={d}>{dateLabel(d, now)}</option>)}
          </select>
        </label>
        <label className="dr-field">Reported by
          <input value={employeeName(employeeId)} readOnly />
        </label>
        <label className="dr-field">Designation
          <input value={employeeDesignation(employeeId)} readOnly />
        </label>
        <span className={'dr-chip ' + (submitted ? (editable ? 'is-submitted' : 'is-locked') : 'is-draft')}>
          {submitted ? (editable ? 'Submitted · editable until midnight' : 'Submitted · locked') : 'Draft'}
        </span>
      </div>

      <p className="muted small dr-intro">
        This report covers both B2B and B2C activity. Missed days can be filled up to 2 days later. Totals in the summary are calculated for you.
      </p>

      {disabled && (
        <p className="dr-banner">This report is locked. A submitted report can be edited only until midnight of the day it was submitted.</p>
      )}

      {SEGMENTS.map(seg => (
        <Segment key={seg.id} seg={seg} data={draft[seg.id]} update={update} disabled={disabled} />
      ))}

      <details className="dr-card" open>
        <summary><h3>Summary</h3><span className="dr-progress">Totals are calculated</span></summary>
        <div className="dr-body">
          <div className="dr-totals">
            {SUMMARY_TOTALS.map(f => (
              <div className="dr-total" key={f.key}>
                <span>{f.label}</span>
                <strong>{f.type === 'money' ? money(totals[f.key]) : totals[f.key]}</strong>
              </div>
            ))}
          </div>
          <div className="dr-grid">
            {SUMMARY_MANUAL.map(f => (
              <Field key={f.key} field={f} value={draft.summary[f.key]} disabled={disabled} onChange={v => update(['summary', f.key], v)} />
            ))}
            <YesNo label="Tried anything new to enhance anything?" value={draft.summary.triedNew} disabled={disabled} onChange={v => update(['summary', 'triedNew'], v)} />
            {draft.summary.triedNew === 'Yes' && (
              <label className="dr-field dr-wide">If yes, explain
                <input value={draft.summary.triedNewExplanation} disabled={disabled} maxLength={300} onChange={e => update(['summary', 'triedNewExplanation'], e.target.value)} />
              </label>
            )}
          </div>
        </div>
      </details>

      {errors.length > 0 && (
        <div className="dr-errors" role="alert">
          <b>Please fix the following before submitting:</b>
          <ul>{errors.map(m => <li key={m}>{m}</li>)}</ul>
        </div>
      )}

      <div className="dr-actions">
        {notice && <span className="muted small" role="status">{notice}</span>}
        {!submitted && <button type="button" className="btn ghost" disabled={disabled} onClick={saveDraftNow}>Save draft</button>}
        <button type="button" className="btn" disabled={disabled} onClick={submit}>{submitted ? 'Update report' : 'Submit report'}</button>
      </div>
    </Panel>
  )
}