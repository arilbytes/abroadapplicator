// import { useState } from 'react'
// import './AdvancedFilters.css'
// import {
//   PROGRAM_LEVELS, COUNTRIES, STATES_BY_COUNTRY, FIELDS_OF_STUDY, CATEGORIES, DEFAULT_CATEGORY, DURATIONS, REQUIREMENTS,
// } from '../../data/uniprog'

// const EMPTY = {
//   levels: [],
//   area: { country: '', state: '', field: '', spec: '', category: DEFAULT_CATEGORY },
//   duration: '',
//   reqs: [],
// }

// function Checklist({ items, value, onChange, label }) {
//   const toggle = item => onChange(value.includes(item) ? value.filter(v => v !== item) : [...value, item])
//   return (
//     <div className="af-checks" role="group" aria-label={label}>
//       {items.map(item => (
//         <label key={item} className="af-check">
//           <input type="checkbox" checked={value.includes(item)} onChange={() => toggle(item)} />
//           {item}
//         </label>
//       ))}
//     </div>
//   )
// }

// function Pick({ label, value, onChange, options, disabled, noEmpty }) {
//   return (
//     <label>{label}
//       <select value={value} onChange={e => onChange(e.target.value)} disabled={disabled}>
//         {!noEmpty && <option value="">Select {label.toLowerCase()}</option>}
//         {options.map(o => <option key={o} value={o}>{o}</option>)}
//       </select>
//     </label>
//   )
// }

// function Column({ title, onApply, children }) {
//   return (
//     <section className="af-col">
//       <h3>{title}</h3>
//       <div className="af-body">{children}</div>
//       <button type="button" className="btn" onClick={onApply}>Apply Filters</button>
//     </section>
//   )
// }

// // Four filter columns, each with its own Apply Filters button. "draft" is what is ticked or picked, "applied" is what was applied.
// export default function AdvancedFilters() {
//   const [draft, setDraft] = useState(EMPTY)
//   const [applied, setApplied] = useState(EMPTY)
//   const area = draft.area
//   const setArea = patch => setDraft(d => ({ ...d, area: { ...d.area, ...patch } }))
//   const apply = key => setApplied(a => ({ ...a, [key]: draft[key] }))
//   const clear = () => { setDraft(EMPTY); setApplied(EMPTY) }
//   const states = STATES_BY_COUNTRY[area.country] || []
//   const specs = FIELDS_OF_STUDY[area.field] || []
//   const a = applied.area
//   const chips = [
//     ...applied.levels, a.country, a.state, a.field, a.spec,
//     a.category !== DEFAULT_CATEGORY && a.category, applied.duration, ...applied.reqs,
//   ].filter(Boolean)

//   return (
//     <div className="af">
//       <div className="af-grid">
//         <Column title="Program Level" onApply={() => apply('levels')}>
//           <Checklist label="Program Level" items={PROGRAM_LEVELS} value={draft.levels} onChange={levels => setDraft(d => ({ ...d, levels }))} />
//         </Column>
//         <Column title="Other Areas" onApply={() => apply('area')}>
//           <Pick label="Country" value={area.country} onChange={country => setArea({ country, state: '' })} options={COUNTRIES} />
//           <Pick label="Province | State" value={area.state} onChange={state => setArea({ state })} options={states} disabled={!states.length} />
//           <Pick label="Field of Study" value={area.field} onChange={field => setArea({ field, spec: '' })} options={Object.keys(FIELDS_OF_STUDY)} />
//           <Pick label="Specialization" value={area.spec} onChange={spec => setArea({ spec })} options={specs} disabled={!specs.length} />
//           <Pick label="Category" value={area.category} onChange={category => setArea({ category })} options={CATEGORIES} noEmpty />
//         </Column>
//         <Column title="Program Details" onApply={() => apply('duration')}>
//           <Pick label="Duration of program" value={draft.duration} onChange={duration => setDraft(d => ({ ...d, duration }))} options={DURATIONS} />
//         </Column>
//         <Column title="Requirements" onApply={() => apply('reqs')}>
//           <Checklist label="Requirements" items={REQUIREMENTS} value={draft.reqs} onChange={reqs => setDraft(d => ({ ...d, reqs }))} />
//         </Column>
//       </div>
//       {chips.length > 0 && (
//         <div className="af-applied">
//           <span className="muted small">Applied:</span>
//           {chips.map((c, i) => <span key={c + i} className="pill">{c}</span>)}
//           <button type="button" className="link" onClick={clear}>Clear all</button>
//         </div>
//       )}
//     </div>
//   )
// }


import { useState } from 'react'
import './AdvancedFilters.css'
import {
  PROGRAM_LEVELS, COUNTRIES, STATES_BY_COUNTRY, FIELDS_OF_STUDY, CATEGORIES, DEFAULT_CATEGORY, DURATIONS, REQUIREMENTS,
} from '../../data/uniprog'

const EMPTY = {
  levels: [],
  area: { country: '', state: '', field: '', spec: '', category: DEFAULT_CATEGORY },
  duration: '',
  langCert: '',
  reqs: [],
}

const LANG_CERTS = ['MOI', 'EPT', 'German', 'French', 'English']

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

function Column({ title, onApply, children }) {
  return (
    <section className="af-col">
      <div className="af-col-head">
        <h3>{title}</h3>
        <button type="button" className="af-apply-btn" onClick={onApply} aria-label={`Apply ${title} filters`} title="Apply Filters">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
          </svg>
        </button>
      </div>
      <div className="af-body">{children}</div>
    </section>
  )
}

// Four filter columns, each with its own funnel Apply button. "draft" is what is ticked or picked, "applied" is what was applied.
export default function AdvancedFilters() {
  const [draft, setDraft] = useState(EMPTY)
  const [applied, setApplied] = useState(EMPTY)
  const area = draft.area
  const setArea = patch => setDraft(d => ({ ...d, area: { ...d.area, ...patch } }))
  const apply = key => setApplied(a => ({ ...a, [key]: draft[key] }))
  const clear = () => { setDraft(EMPTY); setApplied(EMPTY) }
  const states = STATES_BY_COUNTRY[area.country] || []
  const specs = FIELDS_OF_STUDY[area.field] || []
  const a = applied.area
  const chips = [
    ...applied.levels, a.country, a.state, a.field, a.spec,
    a.category !== DEFAULT_CATEGORY && a.category, applied.duration, applied.langCert, ...applied.reqs,
  ].filter(Boolean)

  return (
    <div className="af">
      <div className="af-grid">
        <Column title="Program Level" onApply={() => apply('levels')}>
          <Checklist label="Program Level" items={PROGRAM_LEVELS} value={draft.levels} onChange={levels => setDraft(d => ({ ...d, levels }))} />
        </Column>
        <Column title="Other Areas" onApply={() => apply('area')}>
          <Pick label="Country" value={area.country} onChange={country => setArea({ country, state: '' })} options={COUNTRIES} />
          <Pick label="Province | State" value={area.state} onChange={state => setArea({ state })} options={states} disabled={!states.length} />
          <Pick label="Field of Study" value={area.field} onChange={field => setArea({ field, spec: '' })} options={Object.keys(FIELDS_OF_STUDY)} />
          <Pick label="Specialization" value={area.spec} onChange={spec => setArea({ spec })} options={specs} disabled={!specs.length} />
          <Pick label="Category" value={area.category} onChange={category => setArea({ category })} options={CATEGORIES} noEmpty />
        </Column>
        <Column title="Program Details" onApply={() => { apply('duration'); apply('langCert') }}>
          <Pick label="Duration of program" value={draft.duration} onChange={duration => setDraft(d => ({ ...d, duration }))} options={DURATIONS} />
          <Pick label="Language Prof Certification" value={draft.langCert} onChange={langCert => setDraft(d => ({ ...d, langCert }))} options={LANG_CERTS} />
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