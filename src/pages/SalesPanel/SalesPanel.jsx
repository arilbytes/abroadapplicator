import { useState } from 'react'
import './SalesPanel.css'
import { Kpis, Panel, Alerts, LineChart } from '../../components'
import { SALES, ATTENTION, COUNTRIES, AREAS_BY_COUNTRY } from '../../data/sales'

const PANELS = [['b2b', 'B2B Sales Panel'], ['b2c', 'B2C Sales Panel']]
const PERIODS = [['today', 'Today'], ['week', 'Week'], ['month', 'Month']]
const day = iso => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
const csv = (name, rows) => {
  const text = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = name; a.click()
  URL.revokeObjectURL(a.href)
}

// Sales page (sidebar item "Sales"): B2B / B2C switch, filters + export, KPI cards, performance graph and Needs attention.
export default function SalesPanel() {
  const [panel, setPanel] = useState('b2b')
  const [period, setPeriod] = useState('today')
  const [f, setF] = useState({ country: '', state: '', date: '' })
  const set = patch => setF(prev => ({ ...prev, ...patch }))
  const name = PANELS.find(p => p[0] === panel)[1]
  const { kpis: k, performance } = SALES[panel]
  const areas = AREAS_BY_COUNTRY[f.country] || []

  const cards = [
    ['Call Made Today', k.calls, 'Calls'],
    ['Follow Up Today', k.followUp, 'Agents'],
    { label: 'Pending Calls', value: k.pending, note: 'Still to call', tone: 'alert' },
    ['Potential Agents', k.potential, 'Agents'],
    ['Interested Agents', k.interested, 'Agents'],
    ['Not Interested Agents', k.notInterested, 'Agents'],
    ['Data Shared', k.shared, 'Shared today'],
  ]
  // Needs attention follows the Country, State / Area and Date filters (due on or before the chosen date)
  const rows = ATTENTION
    .filter(a => a.panel === panel && (!f.country || a.country === f.country) && (!f.state || a.state === f.state) && (!f.date || a.due <= f.date))
    .map(a => [a.priority, a.text, `${a.state}, ${a.country} · due ${day(a.due)}`])

  const exportCsv = () => csv(`sales-${panel}-${new Date().toLocaleDateString('en-CA')}.csv`, [
    [name], ['Metric', 'Value'],
    ...cards.map(c => (Array.isArray(c) ? [c[0], c[1]] : [c.label, c.value])),
    [], ['Performance (calls made)'],
    ...PERIODS.flatMap(([key, label]) => [[label], ...performance[key].map(p => [p[2] || p[0], p[1]])]),
  ])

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
              {COUNTRIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>State / Area
            <select value={f.state} onChange={e => set({ state: e.target.value })} disabled={!areas.length}>
              <option value="">All states / areas</option>
              {areas.map(a => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label>Date &amp; Year
            <input type="date" value={f.date} onChange={e => set({ date: e.target.value })} />
          </label>
          <button className="btn ghost" onClick={exportCsv}>Export</button>
        </div>
      </div>

      <div className="sales-kpis"><Kpis items={cards} /></div>

      {/* <div className="grid2">
        <Panel title={`Performance · ${name}`}>
          <div className="sp-periods" role="group" aria-label="Period">
            {PERIODS.map(([key, label]) => (
              <button key={key} className={period === key ? 'on' : ''} aria-pressed={period === key} onClick={() => setPeriod(key)}>{label}</button>
            ))}
            <span className="muted small sp-unit">Calls made</span>
          </div>
          <LineChart data={performance[period]} format={v => String(v)} label={`Calls made, ${period}`} />
        </Panel>
        <Panel title="Needs attention" action="View all">
          {rows.length ? <Alerts items={rows} /> : <p className="muted small">Nothing needs attention for these filters.</p>}
        </Panel>
      </div> */}
    </>
  )
}