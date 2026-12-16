// Placeholder data for the Sales panel. Replace these arrays with API responses later.
// Keep stable IDs: they can map directly to database primary keys when Prisma is added.
// Local YYYY-MM-DD for mock call dates, so "Calls today" is non-zero in demos. Remove when real data arrives.
const TODAY = new Date().toLocaleDateString('en-CA')

export const SALES = {
  b2b: {
    kpis: { calls: '84', followUp: '36', pending: '19', potential: '142', interested: '86', notInterested: '57', shared: '63' },
    performance: {
      today: [['10', 11, '10 AM'], ['11', 14, '11 AM'], ['12', 9, '12 PM'], ['1', 4, '1 PM'], ['2', 12, '2 PM'], ['3', 15, '3 PM'], ['4', 13, '4 PM'], ['5', 8, '5 PM'], ['6', 6, '6 PM'], ['7', 5, '7 PM']],
      week: [['Mon', 92, 'Monday'], ['Tue', 105, 'Tuesday'], ['Wed', 98, 'Wednesday'], ['Thu', 118, 'Thursday'], ['Fri', 110, 'Friday'], ['Sat', 64, 'Saturday']],
      month: [['W1', 520, 'Week 1'], ['W2', 560, 'Week 2'], ['W3', 498, 'Week 3'], ['W4', 604, 'Week 4']],
      year: [['Jan', 1850, 'January'], ['Feb', 1720, 'February'], ['Mar', 1980, 'March'], ['Apr', 2140, 'April'], ['May', 2260, 'May'], ['Jun', 2080, 'June'], ['Jul', 2390, 'July'], ['Aug', 2510, 'August'], ['Sep', 2320, 'September'], ['Oct', 2680, 'October'], ['Nov', 2540, 'November'], ['Dec', 2810, 'December']],
    },
  },
  b2c: {
    kpis: { calls: '132', followUp: '58', pending: '27', potential: '210', interested: '154', notInterested: '91', shared: '97' },
    performance: {
      today: [['10', 18, '10 AM'], ['11', 22, '11 AM'], ['12', 15, '12 PM'], ['1', 7, '1 PM'], ['2', 19, '2 PM'], ['3', 24, '3 PM'], ['4', 21, '4 PM'], ['5', 12, '5 PM'], ['6', 9, '6 PM'], ['7', 7, '7 PM']],
      week: [['Mon', 140, 'Monday'], ['Tue', 152, 'Tuesday'], ['Wed', 147, 'Wednesday'], ['Thu', 171, 'Thursday'], ['Fri', 163, 'Friday'], ['Sat', 96, 'Saturday']],
      month: [['W1', 780, 'Week 1'], ['W2', 830, 'Week 2'], ['W3', 745, 'Week 3'], ['W4', 902, 'Week 4']],
      year: [['Jan', 2780, 'January'], ['Feb', 2640, 'February'], ['Mar', 2910, 'March'], ['Apr', 3150, 'April'], ['May', 3280, 'May'], ['Jun', 3090, 'June'], ['Jul', 3460, 'July'], ['Aug', 3590, 'August'], ['Sep', 3370, 'September'], ['Oct', 3810, 'October'], ['Nov', 3680, 'November'], ['Dec', 4020, 'December']],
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

// Overall client / lead status (NOT the same as a call's Completed / Pending status).
// Stored on each entry as `status`. Must match the values your backend enum will use.
export const LEAD_STATUSES = ['Onboarding', 'Interested', 'Follow-up', 'Pending', 'Not Interested', 'Converted']

// Performance: potential clients gained vs working hours.
// Row format: [shortLabel, potentialClientsGained, workingHours, longLabel]
// workingHours = total logged working hours of the sales team in that slot.
// PLACEHOLDER SAMPLE VALUES ONLY. Replace with real API data (clients from the CRM, hours from attendance / time logs).
export const CLIENT_PERFORMANCE = {
  b2b: {
    today: [['10', 2, 4, '10 AM'], ['11', 3, 4, '11 AM'], ['12', 2, 4, '12 PM'], ['1', 1, 2, '1 PM'], ['2', 3, 4, '2 PM'], ['3', 4, 4, '3 PM'], ['4', 3, 4, '4 PM'], ['5', 2, 4, '5 PM'], ['6', 1, 3, '6 PM'], ['7', 1, 2, '7 PM']],
    week: [['Mon', 14, 32, 'Monday'], ['Tue', 17, 34, 'Tuesday'], ['Wed', 15, 33, 'Wednesday'], ['Thu', 19, 36, 'Thursday'], ['Fri', 18, 35, 'Friday'], ['Sat', 9, 20, 'Saturday']],
    month: [['W1', 78, 168, 'Week 1'], ['W2', 84, 176, 'Week 2'], ['W3', 72, 160, 'Week 3'], ['W4', 91, 184, 'Week 4']],
    year: [['Jan', 310, 690, 'January'], ['Feb', 285, 640, 'February'], ['Mar', 330, 720, 'March'], ['Apr', 355, 745, 'April'], ['May', 372, 770, 'May'], ['Jun', 348, 735, 'June'], ['Jul', 398, 790, 'July'], ['Aug', 420, 810, 'August'], ['Sep', 388, 760, 'September'], ['Oct', 445, 830, 'October'], ['Nov', 421, 800, 'November'], ['Dec', 468, 860, 'December']],
  },
  b2c: {
    today: [['10', 3, 5, '10 AM'], ['11', 4, 5, '11 AM'], ['12', 3, 5, '12 PM'], ['1', 1, 3, '1 PM'], ['2', 4, 5, '2 PM'], ['3', 5, 5, '3 PM'], ['4', 4, 5, '4 PM'], ['5', 3, 4, '5 PM'], ['6', 2, 3, '6 PM'], ['7', 1, 2, '7 PM']],
    week: [['Mon', 21, 40, 'Monday'], ['Tue', 24, 42, 'Tuesday'], ['Wed', 22, 41, 'Wednesday'], ['Thu', 27, 44, 'Thursday'], ['Fri', 25, 43, 'Friday'], ['Sat', 13, 24, 'Saturday']],
    month: [['W1', 118, 210, 'Week 1'], ['W2', 126, 220, 'Week 2'], ['W3', 109, 200, 'Week 3'], ['W4', 137, 228, 'Week 4']],
    year: [['Jan', 420, 860, 'January'], ['Feb', 396, 820, 'February'], ['Mar', 438, 890, 'March'], ['Apr', 470, 925, 'April'], ['May', 488, 950, 'May'], ['Jun', 462, 910, 'June'], ['Jul', 515, 980, 'July'], ['Aug', 534, 1010, 'August'], ['Sep', 501, 960, 'September'], ['Oct', 566, 1040, 'October'], ['Nov', 548, 1010, 'November'], ['Dec', 598, 1075, 'December']],
  },
}

// Call history is an array so additional calls can be added without changing the table schema.
// recordingUrl should become a private, permission-checked storage URL from your backend.
export const SALES_ENTRIES = {
  b2b: [
    {
      id: 'B2B-001',
      ownerId: 'EMP-1042', // employee (EMP id) who owns this lead. Becomes a foreign key.
      status: 'Interested',
      companyName: 'Global Path Education',
      concernPerson: 'Rahul Sharma',
      mobile: '+91 9876543210',
      email: 'rahul.sharma@example.com',
      address: 'Connaught Place',
      state: 'Delhi',
      country: 'India',
      createdAt: '2026-12-10',
      calls: [
        { id: 'B2B-001-C1', callNumber: 1, comments: 'Interested in partnership. Asked for the company profile.', status: 'Completed', date: TODAY, recordingUrl: '' },
        { id: 'B2B-001-C2', callNumber: 2, comments: 'Follow-up required next week.', status: 'Pending', date: null, recordingUrl: '' },
      ],
      escalation: { status: 'Not escalated', assignedManagerId: null },
    },
    {
      id: 'B2B-002',
      ownerId: 'EMP-1042', // employee (EMP id) who owns this lead. Becomes a foreign key.
      status: 'Onboarding',
      companyName: 'Himal Study Abroad',
      concernPerson: 'Priya Mehta',
      mobile: '+91 9812345670',
      email: 'priya.mehta@example.com',
      address: 'Lazimpat',
      state: 'Kathmandu',
      country: 'Nepal',
      createdAt: '2026-12-09',
      calls: [
        { id: 'B2B-002-C1', callNumber: 1, comments: 'Requested details about agent onboarding.', status: 'Completed', date: '2026-12-09', recordingUrl: '' },
      ],
      escalation: { status: 'Not escalated', assignedManagerId: null },
    },
    {
      id: 'B2B-003',
      ownerId: 'EMP-1051', // employee (EMP id) who owns this lead. Becomes a foreign key.
      status: 'Follow-up',
      companyName: 'Al Noor Consultants',
      concernPerson: 'Ahmed Khan',
      mobile: '+971 501234567',
      email: 'ahmed.khan@example.com',
      address: 'Deira',
      state: 'Dubai',
      country: 'UAE',
      createdAt: '2026-12-08',
      calls: [
        { id: 'B2B-003-C1', callNumber: 1, comments: 'Requested a callback regarding the agreement.', status: 'Completed', date: '2026-12-08', recordingUrl: '' },
        { id: 'B2B-003-C2', callNumber: 2, comments: 'No answer. Try again in the afternoon.', status: 'Pending', date: null, recordingUrl: '' },
      ],
      escalation: { status: 'Not escalated', assignedManagerId: null },
    },
  ],
  b2c: [
    {
      id: 'B2C-001',
      ownerId: 'EMP-1042', // employee (EMP id) who owns this lead. Becomes a foreign key.
      status: 'Follow-up',
      studentName: 'Riya Sharma',
      inquiry: 'MBBS in Italy',
      mobile: '+91 9876501234',
      email: 'riya.sharma@example.com',
      address: 'Sector 15',
      state: 'Haryana',
      country: 'India',
      createdAt: '2026-12-10',
      calls: [
        { id: 'B2C-001-C1', callNumber: 1, comments: 'Interested in IMAT preparation and counselling.', status: 'Completed', date: TODAY, recordingUrl: '' },
        { id: 'B2C-001-C2', callNumber: 2, comments: 'Requested a callback with fee details.', status: 'Pending', date: null, recordingUrl: '' },
      ],
      escalation: { status: 'Not escalated', assignedManagerId: null },
    },
    {
      id: 'B2C-002',
      ownerId: 'EMP-1051', // employee (EMP id) who owns this lead. Becomes a foreign key.
      status: 'Pending',
      studentName: 'Arjun Verma',
      inquiry: 'Study abroad consultation',
      mobile: '+91 9898765432',
      email: 'arjun.verma@example.com',
      address: 'Rohini',
      state: 'Delhi',
      country: 'India',
      createdAt: '2026-12-09',
      calls: [
        { id: 'B2C-002-C1', callNumber: 1, comments: 'Asked about available destinations and scholarships.', status: 'Completed', date: '2026-12-09', recordingUrl: '' },
      ],
      escalation: { status: 'Not escalated', assignedManagerId: null },
    },
    {
      id: 'B2C-003',
      ownerId: 'EMP-1064', // employee (EMP id) who owns this lead. Becomes a foreign key.
      status: 'Interested',
      studentName: 'Sana Khan',
      inquiry: 'MBBS admission in Georgia',
      mobile: '+971 551234567',
      email: 'sana.khan@example.com',
      address: 'Al Majaz',
      state: 'Sharjah',
      country: 'UAE',
      createdAt: '2026-12-08',
      calls: [
        { id: 'B2C-003-C1', callNumber: 1, comments: 'Needs guidance on documents and eligibility.', status: 'Completed', date: '2026-12-08', recordingUrl: '' },
      ],
      escalation: { status: 'Not escalated', assignedManagerId: null },
    },
  ],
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