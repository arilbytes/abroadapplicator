import { useEffect, useMemo, useState } from 'react'
import './SearchResults.css'
import { UNIVERSITIES, TAGS, DEMO_STUDENTS, QUALIFICATIONS, GRADING_SYSTEMS, SORT_OPTIONS } from '../../data/uniprogResults'
import { NATIONALITIES, STATES_BY_NATIONALITY } from '../../data/uniprog'

const UNI_PAGE = 5
const PROG_PAGE = 10
const INITIAL_PROGRAMS = 2

const Info = () => (
  <svg className="sr-info" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" />
  </svg>
)
const money = (cur, v) => `${cur} ${v.toLocaleString('en-IN')}`
const minTuition = u => Math.min(...u.programs.map(p => p.tuition))
const rankNo = u => Number((u.ranks[0].match(/\d+/) || [999])[0])

function Field({ label, required, info, children }) {
  return (
    <label className="sr-field">
      <span>{label}{info && <Info />}{required && ' *'}</span>
      {children}
    </label>
  )
}
function Pick({ value, onChange, options, disabled }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} disabled={disabled}>
      <option value="">Select</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}

function Eligibility({ criteria }) {
  const [e, setE] = useState({
    student: '', nationality: criteria.nationality || '', state: criteria.state || '',
    diffCountry: false, qualification: '', gradeUG: '', scoreUG: '', diff12: false, grade12: '', score12: '',
  })
  const set = patch => setE(prev => ({ ...prev, ...patch }))
  const states = STATES_BY_NATIONALITY[e.nationality] || []
  return (
    <aside className="sr-side" aria-label="Eligibility filters">
      <h3 className="sr-side-title">Eligibility</h3>
      <Field label="Select Student"><Pick value={e.student} onChange={v => set({ student: v })} options={DEMO_STUDENTS} /></Field>
      <Field label="Student's Nationality" required>
        <Pick value={e.nationality} onChange={v => set({ nationality: v, state: '' })} options={NATIONALITIES} />
      </Field>
      <Field label="Student's State" required info>
        <Pick value={e.state} onChange={v => set({ state: v })} options={states} disabled={!states.length} />
      </Field>
      <label className="sr-check"><input type="checkbox" checked={e.diffCountry} onChange={ev => set({ diffCountry: ev.target.checked })} />Country of Education and Residence is different.</label>
      <Field label="Highest Qualification Studied" required><Pick value={e.qualification} onChange={v => set({ qualification: v })} options={QUALIFICATIONS} /></Field>
      <div className="sr-pair">
        <Field label="Grading System (UG)" required info><Pick value={e.gradeUG} onChange={v => set({ gradeUG: v })} options={GRADING_SYSTEMS} /></Field>
        <Field label="Score (UG)" required><input placeholder="Enter" value={e.scoreUG} onChange={ev => set({ scoreUG: ev.target.value })} /></Field>
      </div>
      <label className="sr-check"><input type="checkbox" checked={e.diff12} onChange={ev => set({ diff12: ev.target.checked })} />Secondary Education from different country.</label>
      <div className="sr-pair">
        <Field label="Grading System (12th)" required info><Pick value={e.grade12} onChange={v => set({ grade12: v })} options={GRADING_SYSTEMS} /></Field>
        <Field label="Score (12th)" required><input placeholder="Enter" value={e.score12} onChange={ev => set({ score12: ev.target.value })} /></Field>
      </div>
    </aside>
  )
}

function ProgramRow({ p, checked, onToggle, uniName }) {
  return (
    <div className="sr-program">
      <label className="sr-program-head">
        <input type="checkbox" checked={checked} onChange={() => onToggle(p.id)} />
        <span>{p.name}{uniName && <small> · {uniName}</small>}</span>
      </label>
      <div className="sr-chips">
        <span className={'sr-chip ' + (p.status === 'Open' ? 'open' : 'closed')}>{p.status}</span>
        {p.intakes.map(m => <span key={m} className="sr-chip">{m} <Info /></span>)}
      </div>
      <dl className="sr-facts">
        <div><dt>Duration</dt><dd>{p.months} months</dd></div>
        <div><dt>Tuition/yr</dt><dd>{money(p.currency, p.tuition)} <Info /></dd></div>
        <div><dt>Application Fee</dt><dd>{p.fee ? money(p.currency, p.fee) : 'No Application Fee'}</dd></div>
      </dl>
    </div>
  )
}

function UniversityCard({ u, selected, onToggle, expanded, onExpand }) {
  const shown = expanded ? u.programs : u.programs.slice(0, INITIAL_PROGRAMS)
  return (
    <section className="sr-uni">
      <header className="sr-uni-head">
        <span className="sr-logo" aria-hidden="true">{u.logo}</span>
        <div className="sr-uni-info">
          <h3>{u.name}</h3>
          <p className="sr-country">{u.country} <span aria-hidden="true">{u.flag}</span></p>
          <div className="sr-tags">{u.tags.map(t => <span key={t} className={'sr-tag ' + TAGS[t].cls}>{TAGS[t].label}</span>)}</div>
        </div>
        <div className="sr-ranks">{u.ranks.map(r => <span key={r} className="sr-rank">{r}</span>)}</div>
      </header>
      {shown.map(p => <ProgramRow key={p.id} p={p} checked={selected.has(p.id)} onToggle={onToggle} />)}
      {u.programs.length > INITIAL_PROGRAMS && (
        <button type="button" className="sr-viewall" onClick={() => onExpand(u.id)}>
          {expanded ? 'Show less ‹' : `View all programs (${u.programs.length}) ›`}
        </button>
      )}
    </section>
  )
}

export default function SearchResults({ criteria }) {
  const [tab, setTab] = useState('universities')
  const [sort, setSort] = useState(SORT_OPTIONS[0])
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(new Set())
  const [expanded, setExpanded] = useState(new Set())

  const q = criteria.program.trim().toLowerCase()
  const month = criteria.intake.slice(0, 3)

  const unis = useMemo(() => {
    const list = UNIVERSITIES.map(u => {
      const uniHit = u.name.toLowerCase().includes(q)
      const programs = u.programs.filter(p =>
        (!q || uniHit || p.name.toLowerCase().includes(q)) && (!month || p.intakes.includes(month)))
      return { ...u, programs }
    }).filter(u => u.programs.length)
    if (sort === 'Tuition: Low to High') list.sort((a, b) => minTuition(a) - minTuition(b))
    if (sort === 'Tuition: High to Low') list.sort((a, b) => minTuition(b) - minTuition(a))
    if (sort === 'Ranking') list.sort((a, b) => rankNo(a) - rankNo(b))
    return list
  }, [q, month, sort])

  const programs = useMemo(() => {
    const flat = unis.flatMap(u => u.programs.map(p => ({ ...p, uniName: u.name })))
    if (sort === 'Tuition: Low to High') flat.sort((a, b) => a.tuition - b.tuition)
    if (sort === 'Tuition: High to Low') flat.sort((a, b) => b.tuition - a.tuition)
    return flat
  }, [unis, sort])

  const isUni = tab === 'universities'
  const size = isUni ? UNI_PAGE : PROG_PAGE
  const total = isUni ? unis.length : programs.length
  const pages = Math.max(1, Math.ceil(total / size))
  const safe = Math.min(page, pages)
  const items = (isUni ? unis : programs).slice((safe - 1) * size, safe * size)
  const pageProgramIds = isUni ? items.flatMap(u => u.programs.map(p => p.id)) : items.map(p => p.id)
  const allChecked = pageProgramIds.length > 0 && pageProgramIds.every(id => selected.has(id))

  useEffect(() => { setPage(1) }, [tab, sort, q, month])

  const toggle = id => setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  const toggleAll = () => setSelected(prev => {
    const n = new Set(prev)
    pageProgramIds.forEach(id => (allChecked ? n.delete(id) : n.add(id)))
    return n
  })
  const expand = id => setExpanded(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  return (
    <div className="sr">
      <Eligibility criteria={criteria} />
      <div className="sr-main">
        <p className="sr-count muted">
          {programs.length} Programs in {unis.length} Universities found <span className="sr-pageof">Page {safe} of {pages}</span>
        </p>

        <div className="sr-toolbar">
          <div className="sr-tabs" role="tablist">
            <button role="tab" aria-selected={isUni} className={isUni ? 'on' : ''} onClick={() => setTab('universities')}>
              Universities <span className="sr-new">NEW</span>
            </button>
            <button role="tab" aria-selected={!isUni} className={!isUni ? 'on' : ''} onClick={() => setTab('programs')}>Programs</button>
          </div>
          <div className="sr-pager" aria-label="Pagination">
            <button type="button" disabled={safe === 1} onClick={() => setPage(safe - 1)} aria-label="Previous page">‹</button>
            {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
              <button key={n} type="button" className={n === safe ? 'on' : ''} aria-current={n === safe ? 'page' : undefined} onClick={() => setPage(n)}>{n}</button>
            ))}
            <button type="button" disabled={safe === pages} onClick={() => setPage(safe + 1)} aria-label="Next page">›</button>
          </div>
          <label className="sr-sort">Sort By
            <select value={sort} onChange={e => setSort(e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
          </label>
        </div>

        <label className="sr-selectall">
          <input type="checkbox" checked={allChecked} onChange={toggleAll} disabled={!pageProgramIds.length} />
          Select All{selected.size > 0 && <span className="muted small"> · {selected.size} selected</span>}
        </label>

        {total === 0 && <p className="sr-empty muted">No programs match your search. Try a different keyword or intake.</p>}

        {isUni
          ? items.map(u => (
              <UniversityCard key={u.id} u={u} selected={selected} onToggle={toggle} expanded={expanded.has(u.id)} onExpand={expand} />
            ))
          : <div className="sr-uni">{items.map(p => <ProgramRow key={p.id} p={p} uniName={p.uniName} checked={selected.has(p.id)} onToggle={toggle} />)}</div>}
      </div>
    </div>
  )
}