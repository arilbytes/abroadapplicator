import { SALES_ENTRIES } from '../data/sales'
import { AGENTS, ENROLMENTS } from '../data/hrmsRelations'

const ymd = d => d.toLocaleDateString('en-CA')

// Pure function. SalesPanel passes its filtered entries; Employees passes one owner's entries.
export function salesKpis(entries, now = new Date()) {
  const today = ymd(now)
  const calls = entries.flatMap(e => e.calls || [])
  const count = s => entries.filter(e => e.status === s).length
  return {
    callsToday: calls.filter(c => c.status === 'Completed' && c.date === today).length,
    followUp: count('Follow-up'),
    pendingCalls: calls.filter(c => c.status === 'Pending').length,
    interested: count('Interested'),
    notInterested: count('Not Interested'),
    potential: count('Interested') + count('Follow-up') + count('Onboarding'),
  }
}

export const entriesOf = id => [...SALES_ENTRIES.b2b, ...SALES_ENTRIES.b2c].filter(e => e.ownerId === id)
export const performanceOf = (id, now) => salesKpis(entriesOf(id), now)
export const agentsHandledBy = id => AGENTS.filter(a => a.rmId === id).length
export const enrolmentsThisMonth = (id, now = new Date()) =>
  ENROLMENTS.filter(e => e.employeeId === id && e.date.startsWith(ymd(now).slice(0, 7))).length