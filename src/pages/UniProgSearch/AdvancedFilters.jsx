import { useState } from 'react'
import './AdvancedFilters.css'
import {
  PROGRAM_LEVELS, COUNTRIES, STATES_BY_COUNTRY, FIELDS_OF_STUDY, CATEGORIES, DEFAULT_CATEGORY,
  DURATIONS, LANGUAGE_CERTS, REQUIREMENTS,
} from '../../data/uniprog'

const EMPTY = {
  levels: [],
  area: { country: '', state: '', field: '', spec: '', category: DEFAULT_CATEGORY },
  details: { duration: '', language: '' },
  reqs: [],
}

const Funnel = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z" />
  </svg>
)

function Checklist({ items, value, onChange, label }) {
  const toggle = item => onChange(value.includes(item) ? value.filter(v => v !== item) : [...value, item])
  return (
    <div className="af-checks" role="group" aria-label={label}>
      {items.map(item => (
        <label key={item} className="af-check">
          <input type="checkbox" checked={value.includes(item)} onChange={() => toggle(item)} />
          {item}
        </label>
      ))}
    </div>
  )
}

function Pick({ label, value, onChange, options, disabled, noEmpty }) {
  return (
    <label>{label}
      <select value={value} onChange={e => onChange(e.target.value)} disabled={disabled}>
        {!noEmpty && <option value="">Select {label.toLowerCase()}</option>}
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  )
}

// Title on the left, small funnel button (Apply Filters) on the right, above the column's content
function Column({ title, onApply, wide, children }) {
  return (
    <section className={'af-col' + (wide ? ' wide' : '')}>
      <div className="af-head">
        <h3>{title}</h3>
        <button type="button" className="af-apply" onClick={onApply} aria-label={`Apply ${title} filters`} title="Apply Filters"><Funnel /></button>
      </div>
      <div className="af-body">{children}</div>
    </section>
  )
}

// Three columns inside the search card. "draft" is what is ticked or picked, "applied" is what the funnel button of that column applied.
export default function AdvancedFilters() {
  const [draft, setDraft] = useState(EMPTY)
  const [applied, setApplied] = useState(EMPTY)
  const area = draft.area
  const details = draft.details
  const setArea = patch => setDraft(d => ({ ...d, area: { ...d.area, ...patch } }))
  const setDetails = patch => setDraft(d => ({ ...d, details: { ...d.details, ...patch } }))
  const apply = (...keys) => setApplied(a => ({ ...a, ...Object.fromEntries(keys.map(k => [k, draft[k]])) }))
  const clear = () => { setDraft(EMPTY); setApplied(EMPTY) }
  const states = STATES_BY_COUNTRY[area.country] || []
  const specs = FIELDS_OF_STUDY[area.field] || []
  const a = applied.area
  const chips = [
    ...applied.levels, a.country, a.state, a.field, a.spec,
    a.category !== DEFAULT_CATEGORY && a.category,
    applied.details.duration, applied.details.language, ...applied.reqs,
  ].filter(Boolean)

  return (
    <div className="af">
      <div className="af-grid">
        <Column title="Program Level" onApply={() => apply('levels')}>
          <Checklist label="Program Level" items={PROGRAM_LEVELS} value={draft.levels} onChange={levels => setDraft(d => ({ ...d, levels }))} />
        </Column>
        <Column title="Other Areas" wide onApply={() => apply('area', 'details')}>
          <div className="af-pairs">
            <Pick label="Country" value={area.country} onChange={country => setArea({ country, state: '' })} options={COUNTRIES} />
            <Pick label="Province | State" value={area.state} onChange={state => setArea({ state })} options={states} disabled={!states.length} />
            <Pick label="Field of Study" value={area.field} onChange={field => setArea({ field, spec: '' })} options={Object.keys(FIELDS_OF_STUDY)} />
            <Pick label="Specialization" value={area.spec} onChange={spec => setArea({ spec })} options={specs} disabled={!specs.length} />
            <Pick label="Category" value={area.category} onChange={category => setArea({ category })} options={CATEGORIES} noEmpty />
            <Pick label="Duration of program" value={details.duration} onChange={duration => setDetails({ duration })} options={DURATIONS} />
            <Pick label="Language Prof Certification" value={details.language} onChange={language => setDetails({ language })} options={LANGUAGE_CERTS} />
          </div>
        </Column>
        <Column title="Requirements" onApply={() => apply('reqs')}>
          <Checklist label="Requirements" items={REQUIREMENTS} value={draft.reqs} onChange={reqs => setDraft(d => ({ ...d, reqs }))} />
        </Column>
      </div>
      {chips.length > 0 && (
        <div className="af-applied">
          <span className="muted small">Applied:</span>
          {chips.map((c, i) => <span key={c + i} className="pill">{c}</span>)}
          <button type="button" className="link" onClick={clear}>Clear all</button>
        </div>
      )}
    </div>
  )
}