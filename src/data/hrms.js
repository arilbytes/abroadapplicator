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
export const EMPLOYEE_STATUS = [
  { id: 'EMP-1042', name: 'Karan Mehta', department: 'Operations', designation: 'Executive', status: 'Active PIP', updated: '2026-11-18' },
  { id: 'EMP-1051', name: 'Rohan Das', department: 'Applications', designation: 'Senior Executive', status: 'Leave', updated: '2026-11-25' },
  { id: 'EMP-1033', name: 'Neha Kapoor', department: 'Counselling', designation: 'Team Lead', status: 'Notice Period', updated: '2026-11-12' },
  { id: 'EMP-1027', name: 'Amit Saini', department: 'Verification', designation: 'Executive', status: 'Resignated', updated: '2026-10-30' },
  { id: 'EMP-1064', name: 'Kiran Patel', department: 'Sales', designation: 'Associate', status: 'Blocked / Suspended', updated: '2026-11-21' },
  { id: 'EMP-1070', name: 'Rekha Menon', department: 'Applications', designation: 'Executive', status: 'Active PIP', updated: '2026-11-09' },
  { id: 'EMP-1058', name: 'Nitin Verma', department: 'Operations', designation: 'Associate', status: 'Leave', updated: '2026-11-26' },
]