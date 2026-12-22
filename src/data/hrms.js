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

// Branches and designations (used by the HRMS Admin branch stack).
// A manager is a normal record below with designation 'Manager'. Every other employee points to
// their manager through `managerId` (later a foreign key to the users table).
export const BRANCHES = ['Delhi NSP Branch', 'Delhi South X Branch', 'Chhattisgarh Branch']
export const DESIGNATIONS = ['Manager', 'RM', 'HR', 'SDE']
export const MANAGER_DESIGNATION = 'Manager'

// Profile photos: Unsplash portraits, cropped square around the face.
const photo = id => `https://images.unsplash.com/${id}?w=160&h=160&fit=crop&crop=faces&auto=format&q=80`

// Field guide (all read by pages/Employees/Employees.jsx):
//   designation      -> "Designation" column      office (= branch) -> branch stack, details modal, filters
//   managerId        -> id of the manager record this person reports to (managers have none)
//   reportingTo      -> manager's name, shown in "View details"
//   email / phone    -> "Email" / "Phone Number"  personalEmail / personalPhone -> details modal
//   joiningDate      -> YYYY-MM-DD                address -> "View details"
//   avatar           -> image URL (empty = initials)
//   kycStatus / pccStatus -> 'Verified' | 'Pending' | 'Not submitted'  ('Pending' and 'Not submitted' feed the KYC / PCC Pending cards)
//   warningStatus    -> any text; a non-empty value feeds the Warning Period card
export const EMPLOYEE_STATUS = [
  // ---------------- Managers ----------------
  {
    id: 'EMP-2001', name: 'Shabana Ji', department: 'Management', designation: 'Manager',
    office: 'Delhi NSP Branch', reportingTo: '',
    email: 'isha.rao@jcg.com', phone: '+91 98101 11001',
    personalEmail: 'isha.rao.personal@gmail.com', personalPhone: '+91 98101 22001',
    address: 'E-12, Pitampura, New Delhi 110034',
    joiningDate: '2019-03-11',
    avatar: photo('photo-1573496359142-b8d87734a5a2'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: '',
    status: 'Active', updated: '2026-11-10',
  },
  {
    id: 'EMP-2002', name: 'Anil Kulkarni', department: 'Management', designation: 'Manager',
    office: 'Delhi NSP Branch', reportingTo: '',
    email: 'anil.kulkarni@jcg.com', phone: '+91 98101 11002',
    personalEmail: 'anil.kulkarni.personal@gmail.com', personalPhone: '+91 98101 22002',
    address: 'F-8, Rohini Sector 7, New Delhi 110085',
    joiningDate: '2019-07-22',
    avatar: photo('photo-1519085360753-af0119f7cbe7'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: '',
    status: 'Active', updated: '2026-11-11',
  },
  {
    id: 'EMP-2003', name: 'Sunita Bhat', department: 'Management', designation: 'Manager',
    office: 'Delhi South X Branch', reportingTo: '',
    email: 'sunita.bhat@jcg.com', phone: '+91 98101 11003',
    personalEmail: 'sunita.bhat.personal@gmail.com', personalPhone: '+91 98101 22003',
    address: 'G-21, Saket, New Delhi 110017',
    joiningDate: '2020-01-06',
    avatar: photo('photo-1580489944761-15a19d654956'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: '',
    status: 'Active', updated: '2026-11-12',
  },
  {
    id: 'EMP-2004', name: 'Rahul Khanna', department: 'Management', designation: 'Manager',
    office: 'Chhattisgarh Branch', reportingTo: '',
    email: 'rahul.khanna@jcg.com', phone: '+91 98101 11004',
    personalEmail: 'rahul.khanna.personal@gmail.com', personalPhone: '+91 98101 22004',
    address: '5, Civil Lines, Raipur, Chhattisgarh 492001',
    joiningDate: '2020-09-14',
    avatar: photo('photo-1506794778202-cad84cf45f1d'),
    kycStatus: 'Verified', pccStatus: 'Pending', warningStatus: '',
    status: 'Active', updated: '2026-11-13',
  },

  // ---------------- Employees ----------------
  {
    id: 'EMP-1042', name: 'Karan Mehta', department: 'Operations', designation: 'RM',
    office: 'Delhi NSP Branch', managerId: 'EMP-2001', reportingTo: 'Isha Rao',
    email: 'karan.mehta@jcg.com', phone: '+91 98110 24567',
    personalEmail: 'karan.mehta92@gmail.com', personalPhone: '+91 99710 33821',
    address: 'B-47, Sector 15, Faridabad, Haryana 121007',
    joiningDate: '2023-04-17',
    avatar: photo('photo-1507003211169-0a1dd7228f2d'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: 'Written warning issued',
    status: 'Active PIP', updated: '2026-11-18',
  },
  {
    id: 'EMP-1051', name: 'Rohan Das', department: 'Applications', designation: 'RM',
    office: 'Delhi South X Branch', managerId: 'EMP-2003', reportingTo: 'Sunita Bhat',
    email: 'rohan.das@jcg.com', phone: '+91 98730 11942',
    personalEmail: 'rohandas.work@gmail.com', personalPhone: '+91 88265 70418',
    address: 'C-212, Lajpat Nagar II, New Delhi 110024',
    joiningDate: '2022-01-10',
    avatar: photo('photo-1500648767791-00dcc994a43e'),
    kycStatus: 'Verified', pccStatus: 'Pending', warningStatus: '',
    status: 'Leave', updated: '2026-11-25',
  },
  {
    id: 'EMP-1033', name: 'Neha Kapoor', department: 'Counselling', designation: 'HR',
    office: 'Chhattisgarh Branch', managerId: 'EMP-2004', reportingTo: 'Rahul Khanna',
    email: 'neha.kapoor@jcg.com', phone: '+91 98200 55174',
    personalEmail: 'neha.kapoor.mum@gmail.com', personalPhone: '+91 97022 48630',
    address: '14, Hill Road, Bandra West, Mumbai, Maharashtra 400050',
    joiningDate: '2021-08-02',
    avatar: photo('photo-1494790108377-be9c29b29330'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: '',
    status: 'Notice Period', updated: '2026-11-12',
  },
  {
    id: 'EMP-1027', name: 'Amit Saini', department: 'Verification', designation: 'SDE',
    office: 'Delhi NSP Branch', managerId: 'EMP-2002', reportingTo: 'Anil Kulkarni',
    email: 'amit.saini@jcg.com', phone: '+91 98904 76253',
    personalEmail: 'amitsaini.pune@gmail.com', personalPhone: '+91 95520 19087',
    address: 'Flat 6B, Kalyani Nagar, Pune, Maharashtra 411006',
    joiningDate: '2020-11-23',
    avatar: photo('photo-1472099645785-5658abf4ff4e'),
    kycStatus: 'Verified', pccStatus: 'Verified', warningStatus: '',
    status: 'Resignated', updated: '2026-10-30',
  },
  {
    id: 'EMP-1064', name: 'Kiran Patel', department: 'Sales', designation: 'HR',
    office: 'Delhi NSP Branch', managerId: 'EMP-2001', reportingTo: 'Isha Rao',
    email: 'kiran.patel@jcg.com', phone: '+91 98189 30462',
    personalEmail: 'kiranpatel.sales@gmail.com', personalPhone: '+91 70420 66153',
    address: 'H-31, Rohini Sector 9, New Delhi 110085',
    joiningDate: '2024-06-05',
    avatar: photo('photo-1438761681033-6461ffad8d80'),
    kycStatus: 'Pending', pccStatus: 'Not submitted', warningStatus: 'Final warning issued',
    status: 'Blocked / Suspended', updated: '2026-11-21',
  },
  {
    id: 'EMP-1070', name: 'Rekha Menon', department: 'Applications', designation: 'SDE',
    office: 'Delhi South X Branch', managerId: 'EMP-2003', reportingTo: 'Sunita Bhat',
    email: 'rekha.menon@jcg.com', phone: '+91 98715 84026',
    personalEmail: 'rekha.menon.k@gmail.com', personalPhone: '+91 99533 27740',
    address: 'D-9, Sector 62, Noida, Uttar Pradesh 201309',
    joiningDate: '2023-09-18',
    avatar: photo('photo-1544005313-94ddf0286df2'),
    kycStatus: 'Pending', pccStatus: 'Verified', warningStatus: '',
    status: 'Active PIP', updated: '2026-11-09',
  },
  {
    id: 'EMP-1058', name: 'Nitin Verma', department: 'Operations', designation: 'RM',
    office: 'Delhi NSP Branch', managerId: 'EMP-2002', reportingTo: 'Anil Kulkarni',
    email: 'nitin.verma@jcg.com', phone: '+91 98999 42318',
    personalEmail: 'nitinverma.ops@gmail.com', personalPhone: '+91 81302 95547',
    address: 'A-18, Vasundhara Enclave, New Delhi 110096',
    joiningDate: '2024-02-12',
    avatar: photo('photo-1560250097-0b93528c311a'),
    kycStatus: 'Verified', pccStatus: 'Not submitted', warningStatus: '',
    status: 'Leave', updated: '2026-11-26',
  },
]