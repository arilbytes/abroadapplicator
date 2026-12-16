import { SALES_ENTRIES } from '../data/sales'
import { AGENTS, ENROLMENTS } from '../data/hrmsRelations'

const ymd = d => d.toLocaleDateString('en-CA')

// Single source of truth for the Sales KPI formulas.
// SalesPanel passes its filtered entries; Employees passes the entries owned by one employee.
export function salesKpis(entries, now = new Date()) {
  const today = ymd(now)
  const calls = entries.flatMap(entry => entry.calls || [])
  const count = status => entries.filter(entry => entry.status === status).length
  return {
    callsToday: calls.filter(call => call.status === 'Completed' && call.date === today).length,
    followUp: count('Follow-up'),
    pendingCalls: calls.filter(call => call.status === 'Pending').length,
    interested: count('Interested'),
    notInterested: count('Not Interested'),
    potential: count('Interested') + count('Follow-up') + count('Onboarding'),
  }
}

export const entriesOf = employeeId =>
  [...SALES_ENTRIES.b2b, ...SALES_ENTRIES.b2c].filter(entry => entry.ownerId === employeeId)

export const performanceOf = (employeeId, now) => salesKpis(entriesOf(employeeId), now)

export const agentsHandledBy = employeeId => AGENTS.filter(agent => agent.rmId === employeeId).length

export const enrolmentsThisMonth = (employeeId, now = new Date()) => {
  const month = ymd(now).slice(0, 7)
  return ENROLMENTS.filter(item => item.employeeId === employeeId && item.date.startsWith(month)).length
}