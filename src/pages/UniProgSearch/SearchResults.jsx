import { useEffect, useMemo, useState } from 'react'
import './SearchResults.css'

import {
  UNIVERSITIES,
  TAGS,
  DEMO_STUDENTS,
  SORT_OPTIONS,
} from '../../data/uniprogResults'

import { NATIONALITIES } from '../../data/uniprog'

const UNI_PAGE = 5
const PROG_PAGE = 10
const INITIAL_PROGRAMS = 2

const TUITION_MAX = 100000
const TUITION_STEP = 1000
const TUITION_SYMBOL = '$' // display only; change or set to '' if you prefer no symbol
const TUITION_TICKS = [0, 25000, 50000, 75000, 100000]

const EDUCATION_LEVELS = [
  { key: 'tenth', title: '10th / Secondary Education' },
  { key: 'twelfth', title: '12th / Higher Secondary Education' },
  { key: 'ug', title: 'Undergraduate Education' },
  { key: 'pg', title: 'Postgraduate Education' },
]

const LANGUAGE_PROFICIENCY = [
  'IELTS',
  'TOEFL',
  'PTE',
  'Duolingo English Test',
  'Cambridge English',
  'Other',
]

const Info = () => (
  <svg
    className="sr-info"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)

const money = (cur, v) => `${cur} ${v.toLocaleString('en-IN')}`
const minTuition = u => Math.min(...u.programs.map(p => p.tuition))
const rankNo = u => Number((u.ranks[0].match(/\d+/) || [999])[0])

function Field({ label, required, info, children }) {
  return (
    <label className="sr-field">
      <span>
        {label}
        {info && <Info />}
        {required && ' *'}
      </span>
      {children}
    </label>
  )
}

function Pick({ value, onChange, options, disabled }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      disabled={disabled}
    >
      <option value="">Select</option>
      {options.map(o => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  )
}

/* =========================================
   ELIGIBILITY SIDEBAR
========================================= */

function Eligibility({ value, onChange }) {
  const e = value

  const set = patch => {
    onChange(prev => ({
      ...prev,
      ...patch,
    }))
  }

  const setEdu = (level, field, val) => {
    onChange(prev => ({
      ...prev,
      edu: {
        ...prev.edu,
        [level]: {
          ...prev.edu[level],
          [field]: val,
        },
      },
    }))
  }

  return (
    <aside className="sr-side" aria-label="Eligibility filters">

      <h3 className="sr-side-title">Eligibility</h3>

      <Field label="Select Student">
        <Pick
          value={e.student}
          onChange={v => set({ student: v })}
          options={DEMO_STUDENTS}
        />
      </Field>

      {/* Student's Region */}

      <div className="sr-region-group">

        <h4 className="sr-edu-title">
          Student's Region
        </h4>

        <div className="sr-pair">

          <Field label="Nationality">
            <Pick
              value={e.nationality}
              onChange={v => set({ nationality: v })}
              options={NATIONALITIES}
            />
          </Field>

          <Field label="Citizenship">
            <Pick
              value={e.citizenship}
              onChange={v => set({ citizenship: v })}
              options={NATIONALITIES}
            />
          </Field>

        </div>

      </div>

      {/* Education levels */}

      {EDUCATION_LEVELS.map(level => (
        <div className="sr-edu-group" key={level.key}>

          <h4 className="sr-edu-title">
            {level.title}
          </h4>

          <div className="sr-pair">

            <Field label="Passing Year">
              <input
                type="number"
                placeholder="Year"
                value={e.edu[level.key].year}
                onChange={ev =>
                  setEdu(level.key, 'year', ev.target.value)
                }
              />
            </Field>

            <Field label="Grade">
              <input
                placeholder="Grade / Score"
                value={e.edu[level.key].grade}
                onChange={ev =>
                  setEdu(level.key, 'grade', ev.target.value)
                }
              />
            </Field>

          </div>

        </div>
      ))}

      {/* Language proficiency */}

      <Field label="Language Proficiency Certification">
        <Pick
          value={e.language}
          onChange={v => set({ language: v })}
          options={LANGUAGE_PROFICIENCY}
        />
      </Field>

      {/* Gap year */}

      <Field label="Gap Year">
        <input
          type="number"
          min="0"
          placeholder="Enter gap years"
          value={e.gapYear}
          onChange={ev => set({ gapYear: ev.target.value })}
        />
      </Field>

      {/* Tuition slider */}

      <TuitionSlider
        value={e.tuition}
        onChange={v => set({ tuition: v })}
      />

    </aside>
  )
}

/* =========================================
   TUITION RANGE SLIDER
========================================= */

const groupDigits = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const fullAmount = n => `${TUITION_SYMBOL}${groupDigits(n)}`
const shortAmount = n => (n === 0 ? '0' : `${n / 1000}K`)
const clampAmount = n => Math.min(TUITION_MAX, Math.max(0, n))

function TuitionSlider({ value, onChange }) {
  const { min, max, above } = value

  // typed values wait in a draft until the input loses focus or Enter is pressed
  const [draft, setDraft] = useState({ min: String(min), max: String(max) })

  useEffect(() => {
    setDraft({ min: String(min), max: String(max) })
  }, [min, max])

  const minPercent = (min / TUITION_MAX) * 100
  const maxPercent = (max / TUITION_MAX) * 100

  const updateMin = val => {
    onChange({ ...value, min: Math.min(Number(val), max) })
  }

  const updateMax = val => {
    onChange({ ...value, max: Math.max(Number(val), min) })
  }

  const commitMin = () => {
    const n = Number(draft.min)
    if (draft.min === '' || Number.isNaN(n)) {
      setDraft(d => ({ ...d, min: String(min) }))
      return
    }
    updateMin(clampAmount(n))
  }

  const commitMax = () => {
    const n = Number(draft.max)
    if (draft.max === '' || Number.isNaN(n)) {
      setDraft(d => ({ ...d, max: String(max) }))
      return
    }
    updateMax(clampAmount(n))
  }

  const onEnter = commit => ev => {
    if (ev.key === 'Enter') {
      ev.preventDefault()
      commit()
    }
  }

  // when both handles sit at the same place, keep the one that can still move on top
  const minOnTop = min >= TUITION_MAX / 2

  const minChipHidden = minPercent < 15
  const maxChipHidden = maxPercent > 85

  const minorTicks = Array.from({ length: 21 }, (_, i) => i * 5)

  return (
    <div className="sr-tuition">

      <h4 className="sr-edu-title">
        Tuition Fee / Year
      </h4>

      <div className="sr-range">
        <div className="sr-range-inner">

          {/* end chips + floating value labels */}
          <div className="sr-range-head">
            <span className={'sr-range-end sr-range-end-min' + (minChipHidden ? ' is-hidden' : '')}>
              {fullAmount(0)}
            </span>
            <span className={'sr-range-end sr-range-end-max' + (maxChipHidden ? ' is-hidden' : '')}>
              {fullAmount(TUITION_MAX)}
            </span>

            <span className="sr-range-label" style={{ left: `${minPercent}%` }}>
              {fullAmount(min)}
            </span>
            <span className="sr-range-label" style={{ left: `${maxPercent}%` }}>
              {fullAmount(max)}
            </span>
          </div>

          {/* track, fill and the two handles */}
          <div className="sr-range-zone">
            <div className="sr-range-track" />
            <div
              className="sr-range-fill"
              style={{
                left: `${minPercent}%`,
                width: `${maxPercent - minPercent}%`,
              }}
            />

            <input
              className="sr-range-min"
              type="range"
              min="0"
              max={TUITION_MAX}
              step={TUITION_STEP}
              value={min}
              onChange={ev => updateMin(ev.target.value)}
              aria-label="Minimum tuition fee"
              style={{ zIndex: minOnTop ? 5 : 3 }}
            />

            <input
              className="sr-range-max"
              type="range"
              min="0"
              max={TUITION_MAX}
              step={TUITION_STEP}
              value={max}
              onChange={ev => updateMax(ev.target.value)}
              aria-label="Maximum tuition fee"
              style={{ zIndex: minOnTop ? 3 : 5 }}
            />
          </div>

          {/* scale marks */}
          <div className="sr-range-marks" aria-hidden="true">
            {minorTicks.map(p => (
              <i
                key={p}
                className={p % 25 === 0 ? 'major' : ''}
                style={{ left: `${p}%` }}
              />
            ))}
          </div>

          <div className="sr-range-ticks" aria-hidden="true">
            {TUITION_TICKS.map((t, i) => (
              <span
                key={t}
                className={i === 0 ? 'first' : i === TUITION_TICKS.length - 1 ? 'last' : ''}
                style={{ left: `${(t / TUITION_MAX) * 100}%` }}
              >
                {shortAmount(t)}
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* typed From / To */}
      <div className="sr-range-inputs">
        <label className="sr-field">
          <span>From ({TUITION_SYMBOL || 'amount'})</span>
          <input
            type="number"
            min="0"
            max={TUITION_MAX}
            step={TUITION_STEP}
            value={draft.min}
            onChange={ev => setDraft(d => ({ ...d, min: ev.target.value }))}
            onBlur={commitMin}
            onKeyDown={onEnter(commitMin)}
          />
        </label>

        <label className="sr-field">
          <span>To ({TUITION_SYMBOL || 'amount'})</span>
          <input
            type="number"
            min="0"
            max={TUITION_MAX}
            step={TUITION_STEP}
            value={draft.max}
            onChange={ev => setDraft(d => ({ ...d, max: ev.target.value }))}
            onBlur={commitMax}
            onKeyDown={onEnter(commitMax)}
          />
        </label>
      </div>

      <label className="sr-check sr-above-check">
        <input
          type="checkbox"
          checked={above}
          onChange={ev =>
            onChange({
              ...value,
              above: ev.target.checked,
            })
          }
        />
        Above 100K
      </label>

    </div>
  )
}

/* =========================================
   PROGRAM ROW
========================================= */

function ProgramRow({ p, checked, onToggle, uniName }) {
  return (
    <div className="sr-program">

      <label className="sr-program-head">

        <input
          type="checkbox"
          checked={checked}
          onChange={() => onToggle(p.id)}
        />

        <span>
          {p.name}
          {uniName && <small> · {uniName}</small>}
        </span>

      </label>

      <div className="sr-chips">

        <span className={'sr-chip ' + (p.status === 'Open' ? 'open' : 'closed')}>
          {p.status}
        </span>

        {p.intakes.map(m => (
          <span key={m} className="sr-chip">
            {m} <Info />
          </span>
        ))}

      </div>

      <dl className="sr-facts">

        <div>
          <dt>Duration</dt>
          <dd>{p.months} months</dd>
        </div>

        <div>
          <dt>Tuition/yr</dt>
          <dd>{money(p.currency, p.tuition)} <Info /></dd>
        </div>

        <div>
          <dt>Application Fee</dt>
          <dd>
            {p.fee ? money(p.currency, p.fee) : 'No Application Fee'}
          </dd>
        </div>

      </dl>

    </div>
  )
}

/* =========================================
   UNIVERSITY CARD
========================================= */

function UniversityCard({ u, selected, onToggle, expanded, onExpand }) {
  const shown = expanded
    ? u.programs
    : u.programs.slice(0, INITIAL_PROGRAMS)

  return (
    <section className="sr-uni">

      <header className="sr-uni-head">

        <span className="sr-logo" aria-hidden="true">
          {u.logo}
        </span>

        <div className="sr-uni-info">

          <h3>{u.name}</h3>

          <p className="sr-country">
            {u.country} <span aria-hidden="true">{u.flag}</span>
          </p>

          <div className="sr-tags">
            {u.tags.map(t => (
              <span key={t} className={'sr-tag ' + TAGS[t].cls}>
                {TAGS[t].label}
              </span>
            ))}
          </div>

        </div>

        <div className="sr-ranks">
          {u.ranks.map(r => (
            <span key={r} className="sr-rank">{r}</span>
          ))}
        </div>

      </header>

      {shown.map(p => (
        <ProgramRow
          key={p.id}
          p={p}
          checked={selected.has(p.id)}
          onToggle={onToggle}
        />
      ))}

      {u.programs.length > INITIAL_PROGRAMS && (
        <button
          type="button"
          className="sr-viewall"
          onClick={() => onExpand(u.id)}
        >
          {expanded
            ? 'Show less ‹'
            : `View all programs (${u.programs.length}) ›`}
        </button>
      )}

    </section>
  )
}

/* =========================================
   MAIN SEARCH RESULTS
========================================= */

export default function SearchResults({ criteria }) {

  const [tab, setTab] = useState('universities')
  const [sort, setSort] = useState(SORT_OPTIONS[0])
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(new Set())
  const [expanded, setExpanded] = useState(new Set())

  // Centralized eligibility state

  const [elig, setElig] = useState({
    student: '',

    nationality: criteria.nationality || '',
    citizenship: '',

    edu: {
      tenth: { year: '', grade: '' },
      twelfth: { year: '', grade: '' },
      ug: { year: '', grade: '' },
      pg: { year: '', grade: '' },
    },

    language: '',
    gapYear: '',

    tuition: {
      min: 0,
      max: TUITION_MAX,
      above: false,
    },
  })

  const q = criteria.program.trim().toLowerCase()
  const month = criteria.intake.slice(0, 3)

  /* UNIVERSITY FILTERING */

  const unis = useMemo(() => {

    const { min, max, above } = elig.tuition

    const inRange = p =>
      (p.tuition >= min && p.tuition <= max) ||
      (above && p.tuition > TUITION_MAX)

    const list = UNIVERSITIES.map(u => {

      const uniHit = u.name.toLowerCase().includes(q)

      const programs = u.programs.filter(p =>
        (!q || uniHit || p.name.toLowerCase().includes(q)) &&
        (!month || p.intakes.includes(month)) &&
        inRange(p)
      )

      return {
        ...u,
        programs,
      }

    }).filter(u => u.programs.length)

    if (sort === 'Tuition: Low to High') {
      list.sort((a, b) => minTuition(a) - minTuition(b))
    }

    if (sort === 'Tuition: High to Low') {
      list.sort((a, b) => minTuition(b) - minTuition(a))
    }

    if (sort === 'Ranking') {
      list.sort((a, b) => rankNo(a) - rankNo(b))
    }

    return list

  }, [q, month, sort, elig.tuition])

  /* PROGRAM FILTERING */

  const programs = useMemo(() => {

    const flat = unis.flatMap(u =>
      u.programs.map(p => ({
        ...p,
        uniName: u.name,
      }))
    )

    if (sort === 'Tuition: Low to High') {
      flat.sort((a, b) => a.tuition - b.tuition)
    }

    if (sort === 'Tuition: High to Low') {
      flat.sort((a, b) => b.tuition - a.tuition)
    }

    return flat

  }, [unis, sort, elig.tuition])

  /* PAGINATION */

  const isUni = tab === 'universities'
  const size = isUni ? UNI_PAGE : PROG_PAGE
  const total = isUni ? unis.length : programs.length
  const pages = Math.max(1, Math.ceil(total / size))
  const safe = Math.min(page, pages)

  const items = (isUni ? unis : programs).slice(
    (safe - 1) * size,
    safe * size
  )

  const pageProgramIds = isUni
    ? items.flatMap(u => u.programs.map(p => p.id))
    : items.map(p => p.id)

  const allChecked =
    pageProgramIds.length > 0 &&
    pageProgramIds.every(id => selected.has(id))

  useEffect(() => {
    setPage(1)
  }, [tab, sort, q, month, elig.tuition])

  /* SELECTION HANDLERS */

  const toggle = id => setSelected(prev => {
    const n = new Set(prev)
    n.has(id) ? n.delete(id) : n.add(id)
    return n
  })

  const toggleAll = () => setSelected(prev => {
    const n = new Set(prev)

    pageProgramIds.forEach(id =>
      allChecked ? n.delete(id) : n.add(id)
    )

    return n
  })

  const expand = id => setExpanded(prev => {
    const n = new Set(prev)
    n.has(id) ? n.delete(id) : n.add(id)
    return n
  })

  /* RENDER */

  return (
    <div className="sr">

      <Eligibility
        value={elig}
        onChange={setElig}
      />

      <div className="sr-main">

        <p className="sr-count muted">
          {programs.length} Programs in {unis.length} Universities found

          <span className="sr-pageof">
            Page {safe} of {pages}
          </span>
        </p>

        <div className="sr-toolbar">

          <div className="sr-tabs" role="tablist">

            <button
              role="tab"
              aria-selected={isUni}
              className={isUni ? 'on' : ''}
              onClick={() => setTab('universities')}
            >
              Universities <span className="sr-new">NEW</span>
            </button>

            <button
              role="tab"
              aria-selected={!isUni}
              className={!isUni ? 'on' : ''}
              onClick={() => setTab('programs')}
            >
              Programs
            </button>

          </div>

          <div className="sr-pager" aria-label="Pagination">

            <button
              type="button"
              disabled={safe === 1}
              onClick={() => setPage(safe - 1)}
              aria-label="Previous page"
            >
              ‹
            </button>

            {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
              <button
                key={n}
                type="button"
                className={n === safe ? 'on' : ''}
                aria-current={n === safe ? 'page' : undefined}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}

            <button
              type="button"
              disabled={safe === pages}
              onClick={() => setPage(safe + 1)}
              aria-label="Next page"
            >
              ›
            </button>

          </div>

          <label className="sr-sort">
            Sort By

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

        </div>

        <label className="sr-selectall">

          <input
            type="checkbox"
            checked={allChecked}
            onChange={toggleAll}
            disabled={!pageProgramIds.length}
          />

          Select All

          {selected.size > 0 && (
            <span className="muted small">
              · {selected.size} selected
            </span>
          )}

        </label>

        {total === 0 && (
          <p className="sr-empty muted">
            No programs match your search. Try a different keyword or intake.
          </p>
        )}

        {isUni ? (

          items.map(u => (
            <UniversityCard
              key={u.id}
              u={u}
              selected={selected}
              onToggle={toggle}
              expanded={expanded.has(u.id)}
              onExpand={expand}
            />
          ))

        ) : (

          <div className="sr-uni">
            {items.map(p => (
              <ProgramRow
                key={p.id}
                p={p}
                uniName={p.uniName}
                checked={selected.has(p.id)}
                onToggle={toggle}
              />
            ))}
          </div>

        )}

      </div>

    </div>
  )
}