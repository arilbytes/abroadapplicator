import { useState } from 'react'
import './UniProgSearch.css'
import { Panel } from '../../components'
import AdvancedFilters from './AdvancedFilters'
import { INTAKES, NATIONALITIES, STATES_BY_NATIONALITY } from '../../data/uniprog'

const ICONS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  intake: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  year: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  nationality: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  state: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
}
const Icon = ({ name }) => (
  <svg className="us-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
)

const YEAR = new Date().getFullYear()
const YEARS = [YEAR, YEAR + 1, YEAR + 2].map(String)

function Select({ icon, label, value, onChange, options, disabled }) {
  return (
    <div className="us-field">
      <Icon name={icon} />
      <select aria-label={label} value={value} onChange={e => onChange(e.target.value)} disabled={disabled}>
        <option value="">{label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}

export default function UniProgSearch() {
  const [f, setF] = useState({ program: '', intake: '', year: '', nationality: '', state: '' })
  const [searched, setSearched] = useState(null)
  const set = (key, value) => setF(prev => ({ ...prev, [key]: value, ...(key === 'nationality' ? { state: '' } : {}) }))
  const states = STATES_BY_NATIONALITY[f.nationality] || []
  const submit = e => { e.preventDefault(); setSearched({ ...f }) }
  const chips = searched ? Object.values(searched).filter(Boolean) : []

  return (
    <>
      <h2 className="us-welcome"><span className="us-hi">Welcome!</span> To the most trusted &amp; Advance Global Institution Application System</h2>

      <div className="us-actions">
        <button className="btn">Register the student</button>
        <div className="us-actions-right">
          <button className="btn ghost">Request for shortlisting</button>
          <button className="btn ghost">Request for application</button>
        </div>
      </div>

      <div className="us-card">
        <form className="us-search" onSubmit={submit} role="search" aria-label="Search programs">
          <div className="us-field wide">
            <Icon name="search" />
            <input aria-label="Search Programs" placeholder="Search Program / University" value={f.program} onChange={e => set('program', e.target.value)} />
          </div>
          <Select icon="intake" label="Intake" value={f.intake} onChange={v => set('intake', v)} options={INTAKES} />
          <Select icon="year" label="Year" value={f.year} onChange={v => set('year', v)} options={YEARS} />
          <Select icon="nationality" label="Student's Nationality" value={f.nationality} onChange={v => set('nationality', v)} options={NATIONALITIES} />
          <Select icon="state" label="Student's State" value={f.state} onChange={v => set('state', v)} options={states} disabled={!states.length} />
          <button className="btn"><Icon name="search" /> Search</button>
        </form>

        <AdvancedFilters />
      </div>

      {searched && (
        <Panel title="Search results">
          {chips.length > 0 && <div className="us-chips">{chips.map(c => <span key={c} className="pill">{c}</span>)}</div>}
          <p className="muted small">No programs to show yet. Results will appear here once the university database is connected.</p>
        </Panel>
      )}
    </>
  )
}