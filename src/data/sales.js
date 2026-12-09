// Placeholder numbers for the Sales panel. Replace with API data later.
export const SALES = {
  b2b: {
    kpis: { calls: '84', followUp: '36', pending: '19', potential: '142', interested: '86', notInterested: '57', shared: '63' },
    performance: { // calls made: [short label, value, long label]
      today: [['9', 6, '9 AM'], ['10', 11, '10 AM'], ['11', 14, '11 AM'], ['12', 9, '12 PM'], ['1', 4, '1 PM'], ['2', 12, '2 PM'], ['3', 15, '3 PM'], ['4', 13, '4 PM'], ['5', 8, '5 PM']],
      week: [['Mon', 92, 'Monday'], ['Tue', 105, 'Tuesday'], ['Wed', 98, 'Wednesday'], ['Thu', 118, 'Thursday'], ['Fri', 110, 'Friday'], ['Sat', 64, 'Saturday']],
      month: [['W1', 520, 'Week 1'], ['W2', 560, 'Week 2'], ['W3', 498, 'Week 3'], ['W4', 604, 'Week 4']],
    },
  },
  b2c: {
    kpis: { calls: '132', followUp: '58', pending: '27', potential: '210', interested: '154', notInterested: '91', shared: '97' },
    performance: {
      today: [['9', 10, '9 AM'], ['10', 18, '10 AM'], ['11', 22, '11 AM'], ['12', 15, '12 PM'], ['1', 7, '1 PM'], ['2', 19, '2 PM'], ['3', 24, '3 PM'], ['4', 21, '4 PM'], ['5', 12, '5 PM']],
      week: [['Mon', 140, 'Monday'], ['Tue', 152, 'Tuesday'], ['Wed', 147, 'Wednesday'], ['Thu', 171, 'Thursday'], ['Fri', 163, 'Friday'], ['Sat', 96, 'Saturday']],
      month: [['W1', 780, 'Week 1'], ['W2', 830, 'Week 2'], ['W3', 745, 'Week 3'], ['W4', 902, 'Week 4']],
    },
  },
}
export const COUNTRIES = ['India', 'UAE', 'Nepal', 'Bangladesh']
export const AREAS_BY_COUNTRY = {
  India: ['Delhi', 'Haryana', 'Maharashtra', 'Punjab'],
  UAE: ['Dubai', 'Abu Dhabi', 'Sharjah'],
  Nepal: ['Kathmandu', 'Pokhara'],
  Bangladesh: ['Dhaka', 'Chittagong'],
}
// Agents who need a call or follow-up. due = ISO date. panel: b2b | b2c
export const ATTENTION = [
  { panel: 'b2b', priority: 'High', text: 'Follow-up 3 days overdue: Al Noor Consultants', country: 'UAE', state: 'Dubai', due: '2026-11-28' },
  { panel: 'b2b', priority: 'High', text: 'Promised callback today: Global Path Education', country: 'India', state: 'Delhi', due: '2026-12-01' },
  { panel: 'b2b', priority: 'Medium', text: 'Send partner brochure: Himal Study Abroad', country: 'Nepal', state: 'Kathmandu', due: '2026-12-02' },
  { panel: 'b2b', priority: 'Medium', text: 'Agreement pending signature: Rapid Visa Services', country: 'India', state: 'Maharashtra', due: '2026-12-03' },
  { panel: 'b2b', priority: 'Low', text: 'Re-engage cold lead: Padma Overseas', country: 'Bangladesh', state: 'Dhaka', due: '2026-12-05' },
  { panel: 'b2c', priority: 'High', text: 'Student asked for call back: Riya Sharma', country: 'India', state: 'Haryana', due: '2026-11-29' },
  { panel: 'b2c', priority: 'High', text: 'Counselling slot to confirm: Arjun Verma', country: 'India', state: 'Delhi', due: '2026-12-01' },
  { panel: 'b2c', priority: 'Medium', text: 'Documents reminder: Sana Khan', country: 'UAE', state: 'Sharjah', due: '2026-12-02' },
  { panel: 'b2c', priority: 'Low', text: 'Share IELTS offer: Nabin Thapa', country: 'Nepal', state: 'Pokhara', due: '2026-12-04' },
]