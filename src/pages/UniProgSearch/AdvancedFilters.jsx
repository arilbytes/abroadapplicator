// import { useState } from 'react'
// import './AdvancedFilters.css'
// import {
//   PROGRAM_LEVELS, COUNTRIES, STATES_BY_COUNTRY, FIELDS_OF_STUDY, CATEGORIES, DEFAULT_CATEGORY, DURATIONS, REQUIREMENTS,
// } from '../../data/uniprog'

// const EMPTY = {
//   levels: [],
//   area: { country: '', state: '', field: '', spec: '', category: DEFAULT_CATEGORY },
//   duration: '',
//   langCert: '',
//   reqs: [],
// }

// const LANG_CERTS = ['MOI', 'EPT', 'German', 'French', 'English']

// /* Quick Filter definitions: label + inline SVG icon */
// const QUICK_FILTERS = [
//   { key: 'faster_offer_tat', label: 'Faster offer TAT', icon: <path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10.5H13l1-8.5z" /> },
//   { key: 'scholarship', label: 'Scholarship Available', icon: <path d="M22 10L12 4 2 10l10 6 10-6zM6 13v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /> },
//   { key: 'high_offer_acceptance', label: 'High Offer Acceptance Rate', icon: <path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01 9 11.01" /> },
//   { key: 'english_waiver', label: 'English Proficiency Exam Waiver', icon: <path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5" /> },
//   { key: 'affordable', label: 'Affordable University', icon: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" /> },
//   { key: 'coop', label: 'Co-op & Built-in Internships', icon: <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 108 0 4 4 0 00-8 0zM22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /> },
//   { key: 'job_demand', label: 'High Job Demand', icon: <path d="M3 17l6-6 4 4 8-8M14 7h7v7" /> },
//   { key: 'no_tuition_deposit_us', label: 'No Tuition Deposit (US)', icon: <path d="M12 2l3 7 7 .5-5.5 4.5 2 7L12 17l-6.5 4 2-7L2 9.5 9 9l3-7z" /> },
//   { key: 'major_city', label: 'Major City', icon: <path d="M3 21h18M5 21V7l5-4v18M14 21V11l5-3v13M8 9v.01M8 13v.01M8 17v.01" /> },
//   { key: 'low_tuition_deposit', label: 'Low Tuition Deposit', icon: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" /> },
//   { key: 'no_interview', label: 'No Interview Required', icon: <><circle cx="12" cy="12" r="10" /><path d="M8 12h8M12 8v8" /></> },,
//   { key: 'mba', label: 'MBA Programs', icon: <path d="M22 10L12 4 2 10l10 6 10-6zM6 13v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /> },
//   { key: 'moi', label: 'MOI Acceptable', icon: <path d="M9 11a3 3 0 106 0 3 3 0 00-6 0zM2 21a7 7 0 0114 0M17 3.13a4 4 0 010 7.75" /> },
// ]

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
//       <div className="af-col-head">
//         <h3>{title}</h3>
//         <button type="button" className="af-apply-btn" onClick={onApply} aria-label={`Apply ${title} filters`} title="Apply Filters">
//           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//             <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
//           </svg>
//         </button>
//       </div>
//       <div className="af-body">{children}</div>
//     </section>
//   )
// }

// // Four filter columns + Quick Filters. "draft" is what is ticked or picked, "applied" is what was applied.
// export default function AdvancedFilters() {
//   const [draft, setDraft] = useState(EMPTY)
//   const [applied, setApplied] = useState(EMPTY)
//   const [quick, setQuick] = useState([]) // active quick filters (toggle immediately)

//   const area = draft.area
//   const setArea = patch => setDraft(d => ({ ...d, area: { ...d.area, ...patch } }))
//   const apply = key => setApplied(a => ({ ...a, [key]: draft[key] }))
//   const clear = () => { setDraft(EMPTY); setApplied(EMPTY); setQuick([]) }

//   const toggleQuick = key =>
//     setQuick(q => q.includes(key) ? q.filter(k => k !== key) : [...q, key])

//   const states = STATES_BY_COUNTRY[area.country] || []
//   const specs = FIELDS_OF_STUDY[area.field] || []
//   const a = applied.area

//   const quickLabels = quick.map(k => QUICK_FILTERS.find(q => q.key === k)?.label).filter(Boolean)

//   const chips = [
//     ...applied.levels, a.country, a.state, a.field, a.spec,
//     a.category !== DEFAULT_CATEGORY && a.category, applied.duration, applied.langCert,
//     ...applied.reqs, ...quickLabels,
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
//         <Column title="Program Details" onApply={() => { apply('duration'); apply('langCert') }}>
//           <Pick label="Duration of program" value={draft.duration} onChange={duration => setDraft(d => ({ ...d, duration }))} options={DURATIONS} />
//           <Pick label="Language Prof Certification" value={draft.langCert} onChange={langCert => setDraft(d => ({ ...d, langCert }))} options={LANG_CERTS} />
//         </Column>
//         <Column title="Requirements" onApply={() => apply('reqs')}>
//           <Checklist label="Requirements" items={REQUIREMENTS} value={draft.reqs} onChange={reqs => setDraft(d => ({ ...d, reqs }))} />
//         </Column>
//       </div>

//       {/* ===== Quick Filters ===== */}
//       <section className="af-quick">
//         <h3>Quick Filters</h3>
//         <div className="af-quick-pills">
//           {QUICK_FILTERS.map(({ key, label, icon }) => {
//             const active = quick.includes(key)
//             return (
//               <button
//                 key={key}
//                 type="button"
//                 className={`af-pill${active ? ' is-active' : ''}`}
//                 aria-pressed={active}
//                 onClick={() => toggleQuick(key)}
//               >
//                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//                   {icon}
//                 </svg>
//                 {label}
//               </button>
//             )
//           })}
//         </div>
//       </section>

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