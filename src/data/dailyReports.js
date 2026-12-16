// Mock saved reports (become a database table later). Deterministic, so every reload looks the same.
import { emptyReport, addDays, ymd, isWorkingDay } from '../selectors/dailyReport'

const hash = x => { const v = Math.sin(x) * 43758.5453; return v - Math.floor(v) }

function makeReport(employeeId, date, seed) {
  const R = (k, max) => Math.floor(hash(seed * 12.9898 + k * 78.233) * (max + 1))
  const r = emptyReport(employeeId, date)
  const callsMade = 18 + R(1, 24)
  const connected = Math.min(callsMade, 6 + R(2, 14))
  const selfCalls = 10 + R(3, 20)
  const b2bMet = callsMade >= 30
  const b2cMet = selfCalls >= 20

  r.b2b.targets = { newCallsB2B: 30, newCallsB2C: 10, followups: 20 }
  r.b2b.achieved = b2bMet ? 'Yes' : 'No'
  r.b2b.explanation = b2bMet ? '' : 'Agents were unavailable for part of the day.'
  const newAgents = R(4, 3)
  r.b2b.metrics = {
    callsMade, followupCalls: 5 + R(5, 15), callsConnected: connected, newAgents,
    agentCategory: newAgents ? [R(6, 1) ? 'Account Holder' : 'Non Account Holder'] : [],
    activeAgents: 8 + R(7, 12), studentsReferred: R(8, 6),
    referringAgents: R(8, 6) ? 'Asha Verma' : '', revenue: R(9, 6) * 2500,
  }

  r.b2c.targets = { selfCalls: 20, agentCalls: 10, followups: 15 }
  r.b2c.achieved = b2cMet ? 'Yes' : 'No'
  r.b2c.explanation = b2cMet ? '' : 'Lower enquiry volume today.'
  r.b2c.metrics = {
    selfCalls, agentCalls: 4 + R(10, 10), followupCalls: 3 + R(11, 12), newEnquiries: R(12, 8),
    qualified: R(13, 4), applications: R(14, 3), services: R(15, 3),
    revenueSelf: R(16, 4) * 3000, revenueAgent: R(17, 3) * 2000,
  }

  r.summary = {
    pendingFollowUps: R(18, 12), challenges: R(19, 3) === 0 ? 'Several agents asked for a callback tomorrow.' : '',
    notes: '', triedNew: R(20, 4) === 0 ? 'Yes' : 'No', triedNewExplanation: '',
  }
  if (r.summary.triedNew === 'Yes') r.summary.triedNewExplanation = 'Shared a short WhatsApp brochure before calling.'
  r.status = 'submitted'
  r.submittedAt = new Date(`${date}T18:30:00`).toISOString()
  r.updatedAt = r.submittedAt
  return r
}

export function seedReports() {
  const today = ymd(new Date())
  const out = {}
  ;['EMP-1042', 'EMP-1051', 'EMP-1064'].forEach((id, e) => {
    for (let ago = 1; ago <= 95; ago++) {
      const date = addDays(today, -ago)
      if (!isWorkingDay(date)) continue
      if ((ago * 7 + e * 5) % 11 === 0) continue // some days not submitted
      out[`${id}|${date}`] = makeReport(id, date, ago * 3 + e * 101)
    }
  })
  return out
}