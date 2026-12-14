// // Placeholder HRMS tables for the HRMS dashboard. Replace with API data later.
// export const COMPLAINTS_REQUESTS = [
//   { id: 'CR-101', employee: 'Karan Mehta', type: 'Complaint', subject: 'Air conditioning not working on 3rd floor', date: '2026-11-24', priority: 'High', status: 'Open' },
//   { id: 'CR-102', employee: 'Rohan Das', type: 'Leave request', subject: 'Two days casual leave', date: '2026-11-25', priority: 'Low', status: 'Pending' },
//   { id: 'CR-103', employee: 'Neha Kapoor', type: 'Equipment request', subject: 'Replacement headset for client calls', date: '2026-11-26', priority: 'Medium', status: 'In progress' },
//   { id: 'CR-104', employee: 'Vikram Joshi', type: 'Complaint', subject: 'Payslip shows wrong deduction', date: '2026-11-27', priority: 'High', status: 'Open' },
//   { id: 'CR-105', employee: 'Pooja Jain', type: 'Request', subject: 'Experience letter', date: '2026-11-28', priority: 'Low', status: 'Resolved' },
// ]
// export const ANNOUNCEMENTS = [
//   { id: 'AN-01', title: 'Year-end holiday schedule', description: 'Office closed 25 Dec to 1 Jan. Support desk stays open.', date: '2026-11-20', audience: 'All employees', status: 'Published' },
//   { id: 'AN-02', title: 'Performance review cycle', description: 'Self-review forms open on 1 December.', date: '2026-11-22', audience: 'All employees', status: 'Published' },
//   { id: 'AN-03', title: 'New partner university onboarding', description: 'Training session for the counselling team.', date: '2026-11-29', audience: 'Counsellors', status: 'Scheduled' },
//   { id: 'AN-04', title: 'Revised work-from-home policy', description: 'Draft for leadership review.', date: '2026-11-30', audience: 'Managers', status: 'Draft' },
// ]
// export const EMPLOYEE_STATUSES = ['Active PIP', 'Leave', 'Resignated', 'Blocked / Suspended', 'Notice Period']
// export const EMPLOYEE_STATUS = [
//   { id: 'EMP-1042', name: 'Karan Mehta', department: 'Operations', designation: 'Executive', status: 'Active PIP', updated: '2026-11-18' },
//   { id: 'EMP-1051', name: 'Rohan Das', department: 'Applications', designation: 'Senior Executive', status: 'Leave', updated: '2026-11-25' },
//   { id: 'EMP-1033', name: 'Neha Kapoor', department: 'Counselling', designation: 'Team Lead', status: 'Notice Period', updated: '2026-11-12' },
//   { id: 'EMP-1027', name: 'Amit Saini', department: 'Verification', designation: 'Executive', status: 'Resignated', updated: '2026-10-30'},
//   { id: 'EMP-1064', name: 'Kiran Patel', department: 'Sales', designation: 'Associate', status: 'Blocked / Suspended', updated: '2026-11-21' },
//   { id: 'EMP-1070', name: 'Rekha Menon', department: 'Applications', designation: 'Executive', status: 'Active PIP', updated: '2026-11-09' },
//   { id: 'EMP-1058', name: 'Nitin Verma', department: 'Operations', designation: 'Associate', status: 'Leave', updated: '2026-11-26' },
// ]

// Placeholder HRMS tables for the HRMS dashboard. Replace with API data later.
export const COMPLAINTS_REQUESTS = [
  { id: 'CR-101', employee: 'Karan Mehta', type: 'Complaint', subject: 'Air conditioning not working on 3rd floor', date: '2026-11-24', priority: 'High', status: 'Open' },
  { id: 'CR-102', employee: 'Rohan Das', type: 'Leave request', subject: 'Two days casual leave', date: '2026-11-25', priority: 'Low', status: 'Pending' },
  { id: 'CR-103', employee: 'Neha Kapoor', type: 'Equipment request', subject: 'Replacement headset for client calls', date: '2026-11-26', priority: 'Medium', status: 'In progress' },
  { id: 'CR-104', employee: 'Vikram Joshi', type: 'Complaint', subject: 'Payslip shows wrong deduction', date: '2026-11-27', priority: 'High', status: 'Open' },
  { id: 'CR-105', employee: 'Pooja Jain', type: 'Request', subject: 'Experience letter', date: '2026-11-28', priority: 'Low', status: 'Resolved' },
]
export const ANNOUNCEMENTS = [
  { id: 'AN-01', title: 'Year-end holiday schedule', description: 'Office closed 25 Dec to 1 Jan. Support desk stays open.', date: '2026-11-20', audience: 'All employees', status: 'Published' },
  { id: 'AN-02', title: 'Performance review cycle', description: 'Self-review forms open on 1 December.', date: '2026-11-22', audience: 'All employees', status: 'Published' },
  { id: 'AN-03', title: 'New partner university onboarding', description: 'Training session for the counselling team.', date: '2026-11-29', audience: 'Counsellors', status: 'Scheduled' },
  { id: 'AN-04', title: 'Revised work-from-home policy', description: 'Draft for leadership review.', date: '2026-11-30', audience: 'Managers', status: 'Draft' },
]

export const EMPLOYEE_STATUSES = ['Active PIP', 'Leave', 'Resignated', 'Blocked / Suspended', 'Notice Period']

// Profile photos: Unsplash portraits, cropped square around the face.
const photo = id => `https://images.unsplash.com/${id}?w=160&h=160&fit=crop&crop=faces&auto=format&q=80`

// Field guide (all read by roles/hrms/Employees/Employees.jsx):
//   designation      -> "Role" column            office / reportingTo -> shown in "View details" + Office filter
//   email / phone    -> "Contact" column         personalEmail / personalPhone -> "Personal Contact" column
//   joiningDate      -> YYYY-MM-DD               address -> "View details"
//   avatar           -> image URL (empty = initials)
//   kycStatus / pccStatus -> 'Verified' | 'Pending' | 'Not submitted'  ('Pending' and 'Not submitted' feed the KYC / PCC Pending cards)
//   warningStatus    -> any text; a non-empty value feeds the Warning Period card
export const EMPLOYEE_STATUS = [
  {
    id: 'EMP-1042', name: 'Karan Mehta', department: 'Operations', designation: 'Executive',
    office: 'Delhi - NSP', reportingTo: 'Isha Rao',
    email: 'karan.mehta@jcg.com', phone: '+91 98110 24567',
    personalEmail: 'karan.mehta92@gmail.com', personalPhone: '+91 99710 33821',
    address: 'B-47, Sector 15, Faridabad, Haryana 121007',
    joiningDate: '2023-04-17',
    avatar: photo('photo-1507003211169-0a1dd7228f2d'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: 'Written warning issued',
    status: 'Active PIP', updated: '2026-11-18',
  },
  {
    id: 'EMP-1051', name: 'Rohan Das', department: 'Applications', designation: 'Senior Executive',
    office: 'Delhi - South X', reportingTo: 'Neha Kapoor',
    email: 'rohan.das@jcg.com', phone: '+91 98730 11942',
    personalEmail: 'rohandas.work@gmail.com', personalPhone: '+91 88265 70418',
    address: 'C-212, Lajpat Nagar II, New Delhi 110024',
    joiningDate: '2022-01-10',
    avatar: photo('photo-1500648767791-00dcc994a43e'),
    kycStatus: 'Verified', pccStatus: 'Pending', warningStatus: '',
    status: 'Leave', updated: '2026-11-25',
  },
  {
    id: 'EMP-1033', name: 'Neha Kapoor', department: 'Counselling', designation: 'Team Lead',
    office: 'Mumbai', reportingTo: 'Isha Rao',
    email: 'neha.kapoor@jcg.com', phone: '+91 98200 55174',
    personalEmail: 'neha.kapoor.mum@gmail.com', personalPhone: '+91 97022 48630',
    address: '14, Hill Road, Bandra West, Mumbai, Maharashtra 400050',
    joiningDate: '2021-08-02',
    avatar: photo('photo-1494790108377-be9c29b29330'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: '',
    status: 'Notice Period', updated: '2026-11-12',
  },
  {
    id: 'EMP-1027', name: 'Amit Saini', department: 'Verification', designation: 'Executive',
    office: 'Pune', reportingTo: 'Pooja Jain',
    email: 'amit.saini@jcg.com', phone: '+91 98904 76253',
    personalEmail: 'amitsaini.pune@gmail.com', personalPhone: '+91 95520 19087',
    address: 'Flat 6B, Kalyani Nagar, Pune, Maharashtra 411006',
    joiningDate: '2020-11-23',
    avatar: photo('photo-1472099645785-5658abf4ff4e'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: '',
    status: 'Resignated', updated: '2026-10-30',
  },
  {
    id: 'EMP-1064', name: 'Kiran Patel', department: 'Sales', designation: 'Associate',
    office: 'Delhi - NSP', reportingTo: 'Pooja Jain',
    email: 'kiran.patel@jcg.com', phone: '+91 98189 30462',
    personalEmail: 'kiranpatel.sales@gmail.com', personalPhone: '+91 70420 66153',
    address: 'H-31, Rohini Sector 9, New Delhi 110085',
    joiningDate: '2024-06-05',
    avatar: photo('photo-1438761681033-6461ffad8d80'),
    kycStatus: 'Pending', pccStatus: 'Not submitted', warningStatus: 'Final warning issued',
    status: 'Blocked / Suspended', updated: '2026-11-21',
  },
  {
    id: 'EMP-1070', name: 'Rekha Menon', department: 'Applications', designation: 'Executive',
    office: 'Delhi - South X', reportingTo: 'Neha Kapoor',
    email: 'rekha.menon@jcg.com', phone: '+91 98715 84026',
    personalEmail: 'rekha.menon.k@gmail.com', personalPhone: '+91 99533 27740',
    address: 'D-9, Sector 62, Noida, Uttar Pradesh 201309',
    joiningDate: '2023-09-18',
    avatar: photo('photo-1544005313-94ddf0286df2'),
    kycStatus: 'Pending', pccStatus: 'Verified', warningStatus: '',
    status: 'Active PIP', updated: '2026-11-09',
  },
  {
    id: 'EMP-1058', name: 'Nitin Verma', department: 'Operations', designation: 'Associate',
    office: 'Delhi - NSP', reportingTo: 'Isha Rao',
    email: 'nitin.verma@jcg.com', phone: '+91 98999 42318',
    personalEmail: 'nitinverma.ops@gmail.com', personalPhone: '+91 81302 95547',
    address: 'A-18, Vasundhara Enclave, New Delhi 110096',
    joiningDate: '2024-02-12',
    avatar: photo('photo-1560250097-0b93528c311a'),
    kycStatus: 'Verified', pccStatus: 'Not submitted', warningStatus: '',
    status: 'Leave', updated: '2026-11-26',
  },
]