import { SEGMENTS } from '../data/dailyReportSchema'

// Single source of truth for report rules and totals (same idea as salesKpis).
export const LATE_WINDOW_DAYS = 2 // a missed day can be filled up to 2 days later

const n = v => Number(v) || 0
export const ymd = d => d.toLocaleDateString('en-CA')
export const addDays = (date, k) => {
  const d = new Date(`${date}T00:00:00`)
  d.setDate(d.getDate() + k)
  return ymd(d)
}
export const daysAgo = (date, now = new Date()) =>
  Math.round((new Date(`${ymd(now)}T00:00:00`) - new Date(`${date}T00:00:00`)) / 864e5)
export const isWorkingDay = date => new Date(`${date}T00:00:00`).getDay() !== 0 // Sundays off, as in HRMS
export const fillableDates = (now = new Date()) =>
  Array.from({ length: LATE_WINDOW_DAYS + 1 }, (_, k) => addDays(ymd(now), -k))

export function emptyReport(employeeId, date) {
  const segment = seg => ({
    targets: Object.fromEntries(seg.targets.map(f => [f.key, ''])),
    achieved: '',
    explanation: '',
    metrics: Object.fromEntries(seg.metrics.map(f => [f.key, f.type === 'categories' ? [] : ''])),
  })
  return {
    id: `${employeeId}|${date}`,
    employeeId,
    date,
    status: 'draft',
    b2b: segment(SEGMENTS[0]),
    b2c: segment(SEGMENTS[1]),
    summary: { pendingFollowUps: '', challenges: '', notes: '', triedNew: '', triedNewExplanation: '' },
    submittedAt: null,
    updatedAt: null,
  }
}

// Summary items 1 to 8. Mapping assumptions are all in this one function.
export function reportTotals(r) {
  const b = r.b2b.metrics
  const c = r.b2c.metrics
  return {
    totalCalls: n(b.callsMade) + n(b.followupCalls) + n(c.selfCalls) + n(c.agentCalls) + n(c.followupCalls),
    totalConnected: n(b.callsConnected), // the paper form only records connected calls for B2B
    totalNewAgents: n(b.newAgents),
    totalReferred: n(b.studentsReferred) + n(c.newEnquiries),
    totalQualified: n(c.qualified),
    totalApplications: n(c.applications),
    totalServices: n(c.services),
    totalRevenue: n(b.revenue) + n(c.revenueSelf) + n(c.revenueAgent),
  }
}

export function targetStatus(r) {
  const yes = [r.b2b.achieved, r.b2c.achieved].filter(v => v === 'Yes').length
  return yes === 2 ? 'Met' : yes === 1 ? 'Partial' : 'Missed'
}

// Editable while the day is within the 2-day window AND (not yet submitted OR submitted today: until midnight).
export function canEdit(report, date, now = new Date()) {
  const ago = daysAgo(date, now)
  if (ago < 0 || ago > LATE_WINDOW_DAYS) return false
  if (!report || report.status !== 'submitted') return true
  return ymd(new Date(report.submittedAt)) === ymd(now)
}

export function validate(r) {
  const errors = []
  SEGMENTS.forEach(seg => {
    const s = r[seg.id]
    if (!s.achieved) errors.push(`${seg.title}: select whether the target was achieved (Yes / No).`)
    if (s.achieved === 'No' && !s.explanation.trim()) errors.push(`${seg.title}: explain why the target was not achieved.`)
    const numeric = [
      ...seg.targets.map(f => s.targets[f.key]),
      ...seg.metrics.filter(f => f.type === 'number' || f.type === 'money').map(f => s.metrics[f.key]),
    ]
    if (numeric.some(v => v !== '' && Number(v) < 0)) errors.push(`${seg.title}: numbers cannot be negative.`)
  })
  const b = r.b2b.metrics
  if (n(b.callsConnected) > n(b.callsMade) + n(b.followupCalls)) errors.push('B2B: calls connected cannot exceed the B2B calls made.')
  if (n(b.newAgents) > 0 && !b.agentCategory.length) errors.push('B2B: choose the category of the new agents.')
  if (r.summary.pendingFollowUps !== '' && Number(r.summary.pendingFollowUps) < 0) errors.push('Pending follow-ups cannot be negative.')
  if (!r.summary.triedNew) errors.push('Summary: answer "Tried anything new" (Yes / No).')
  if (r.summary.triedNew === 'Yes' && !r.summary.triedNewExplanation.trim()) errors.push('Summary: explain what you tried.')
  return errors
}

// Blank numbers become 0 on submit so every stored report is complete.
export function normalise(r) {
  const fix = (obj, fields) => Object.fromEntries(Object.entries(obj).map(([k, v]) => {
    const f = fields.find(x => x.key === k)
    return [k, f && (f.type === 'number' || f.type === 'money') && v === '' ? 0 : v]
  }))
  const out = { ...r, summary: { ...r.summary, pendingFollowUps: r.summary.pendingFollowUps === '' ? 0 : r.summary.pendingFollowUps } }
  SEGMENTS.forEach(seg => {
    out[seg.id] = { ...r[seg.id], targets: fix(r[seg.id].targets, seg.targets), metrics: fix(r[seg.id].metrics, seg.metrics) }
  })
  return out
}

export const workingDaysDesc = (from, to) => {
  const days = []
  for (let d = to; d >= from; d = addDays(d, -1)) if (isWorkingDay(d)) days.push(d)
  return days
}

// KPI figures for a set of submitted reports over [from, to]. employeeCount sets how many reports were expected.
export function rangeStats(reports, from, to, employeeCount = 1, now = new Date()) {
  const end = to > ymd(now) ? ymd(now) : to
  const expected = workingDaysDesc(from, end).length * employeeCount
  const sum = key => reports.reduce((s, r) => s + reportTotals(r)[key], 0)
  const met = reports.filter(r => targetStatus(r) === 'Met').length
  return {
    totalCalls: sum('totalCalls'),
    connected: sum('totalConnected'),
    newAgents: sum('totalNewAgents'),
    referred: sum('totalReferred'),
    applications: sum('totalApplications'),
    revenue: sum('totalRevenue'),
    targetHit: reports.length ? Math.round((met / reports.length) * 100) : 0,
    submitted: reports.length,
    expected,
    rate: expected ? Math.round((reports.length / expected) * 100) : 0,
  }
}
