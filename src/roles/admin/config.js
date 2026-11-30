// // Founder: navigation, KPI cards and labels
// const D = (a, b, c) => [['Today', a], ['This week', b], ['This month', c]]
// const G = (a, b, c) => [['Monthly', a], ['Next 3 Months', b], ['Next 6 Months', c]]
// export default {
//   brandable: true,
//   // qrCard: true,
//   label: 'Founder',
//   user: 'Master Admin',
//   title: 'Organisation overview',
//   nav: [
//     'Overview', 'Company','Students',//'Attendance'//,
//     , 'Agents',
//     'Applications', 'Commercial Overview', 'Reports', 'Announcements',
//     'Roles & Permissions', 'Essential Data',
//     // added (plain append):
//     'UniProg Search Engine', 'Learning Resource', //'Commission Structure',
//      'Additional Services', 'Settings',
//   ],
//   // Mock numbers. Day/Week/Month and partner splits will come from the API.
//   kpiGroups: [
//     { title: 'Students & enrolments', items: [
//       ['Total Students', '2,418', 'Total'],
//       ['Student Enquiry', '2,987', 'Total'],
//       ['Registered Students', '278', 'Total'],
//       ['Total Applications', '612', 'Total'],
//       ['Offers Received', '612', 'Total'],
//       ['Offers Rejected', '420', 'Total'],
//       ['Deffarals', '12', 'Total'],
//       ['Student Not Responding', '41', 'Total'],
//       ['Pending from Partner', '61', 'Total'],

      
//       // { label: 'Enrolments', split: D('3', '14', '41') },
//     ] },
//     { title: 'Applications', items: [
//       { label: 'Applications Submitted', split: [['Total', '1,042'], ['Partner', '688'], ['Non-partner', '354']] },
//       { label: 'Loan Applications', split: D('4', '21', '76') },
//       { label: 'New Enquiries', split: D('12', '64', '186') },
//     ] },
//     { title: 'Needs action', items: [
//       { label: 'Admission Applications Pending', value: '112', tone: 'alert' },
//       { label: 'Scholarship Applications Pending', value: '48', tone: 'alert' },
//       { label: 'Visa Applications Pending', value: '37', tone: 'alert' },
//       { label: 'Education Loan Pending', value: '30', tone: 'alert'},
//       { label: 'Application Prepared', value: '73', tone: 'alert'},
//       { label: 'Pending for application fees', value: '16', tone: 'alert'},

//     ] },
//     { title: 'Revenue & outstanding', items: [
//       { label: 'Target Revenue', split: G('₹68 K','₹5.2 L', '₹21.8 L') },
//       { label: 'Revenue Received', split: D('₹68 K', '₹5.2 L', '₹21.6 L') },
//       { label: 'Revenue Outstanding', split: D('₹12.1 L', '₹7.6L','₹2k' )},
//     ] },
//   ],
// }



// Founder: Navigation, KPI Cards and Labels

const D = (today, week, month) => [
  ['Today', today],
  ['This week', week],
  ['This month', month],
];

// Cumulative revenue targets based on monthly target
const G = (monthly, threeMonths, sixMonths) => [
  ['Monthly', monthly],
  ['Next 3 Months', threeMonths],
  ['Next 6 Months', sixMonths],
];

export default {
  brandable: true,

  // qrCard: true,

  label: 'Founder',
  user: 'Master Admin',
  title: 'Organisation overview',

  nav: [
    'Overview',
    'Company',
    'Students',
    'Agents',
    'Applications',
    'Commercial Overview',
    'Reports',
    'Sales',
    'Announcements',
    'Roles & Permissions',
    'Essential Data',
    'UniProg Search Engine',
    'Learning Resource',
    'Additional Services',
    'Settings',
  ],

  // Frontend mock data.
  // These values can later be replaced with API responses.

  kpiGroups: [

    // =========================================
    // STUDENTS & ENROLMENTS
    // =========================================

    {
      title: 'Students & enrolments',
      items: [
        ['Total Students', '2,418', 'Total'],
        ['Student Enquiry', '2,987', 'Total'],
        ['Registered Students', '278', 'Total'],
        ['Total Applications', '612', 'Total'],
        ['Offers Received', '612', 'Total'],
        ['Offers Rejected', '420', 'Total'],
        ['Deferrals', '12', 'Total'],
        ['Student Not Responding', '41', 'Total'],
        ['Pending from Partner', '61', 'Total'],
      ],
    },
    {
      title: 'Education Loans',
      items: [
        ['Total Enquiry', '2,418', 'Total'],
        ['Loan Applied', '2,987', 'Total'],
        ['Case Accepted', '278', 'Pre-Sanctioned'],
        ['Case Rejected', '612', 'Pre-Sanctioned'],
        ['Loan Sanctioned', '612', 'Total'],
        ['Loan Disbursed', '420', 'Total'],
        ['Loan Rejected', '12', 'Post-Sanctioned'],
        ['Loan Revoked', '41', 'Post-Sanctioned'],
        ['Loan Negotiation', '61', 'Post-Disbursal'],
      ],
    },
    {
      title: 'Visa Status',
      items: [
        ['Preparatory Stage', '2,418', 'Total' ],
        ['Pending from student', '2,987', 'Total'],
        ['Appointment Booking Pending', '278', 'Total' ],
        ['Appointment Pending', '612', 'Total' ],
        ['Visa Applied', '612', 'Total'],
        ['Visa Received', '420', 'Total'],
        ['Visa Rejected', '12', 'Total'],
        ['Visa Re-Appeal', '41', 'Total '],
        ['Visa Re-Apply', '61','Total'],
      ],
    },

    // =========================================
    // APPLICATIONS
    // =========================================

    // {
    //   title: 'Applications',
    //   items: [
    //     {
    //       label: 'Applications Submitted',
    //       split: [
    //         ['Total', '1,042'],
    //         ['Partner', '688'],
    //         ['Non-partner', '354'],
    //       ],
    //     },
    //     {
    //       label: 'Loan Applications',
    //       split: D('4', '21', '76'),
    //     },
    //     {
    //       label: 'New Enquiries',
    //       split: D('12', '64', '186'),
    //     },
    //   ],
    // },

    // =========================================
    // NEEDS ACTION
    // =========================================

    // {
    //   title: 'Needs action',
    //   items: [
    //     {
    //       label: 'Admission Applications Pending',
    //       value: '112',
    //       tone: 'alert',
    //     },
    //     {
    //       label: 'Scholarship Applications Pending',
    //       value: '48',
    //       tone: 'alert',
    //     },
    //     {
    //       label: 'Visa Applications Pending',
    //       value: '37',
    //       tone: 'alert',
    //     },
    //     {
    //       label: 'Education Loan Pending',
    //       value: '30',
    //       tone: 'alert',
    //     },
    //     {
    //       label: 'Application Prepared',
    //       value: '73',
    //       tone: 'alert',
    //     },
    //     {
    //       label: 'Pending for application fees',
    //       value: '16',
    //       tone: 'alert',
    //     },
    //   ],
    // },

    // =========================================
    // REVENUE & OUTSTANDING
    // =========================================

    {
      title: 'Commercial Overview',
      items: [

        // Monthly target: ₹68,000
        // 3-month target: ₹68,000 × 3
        // 6-month target: ₹68,000 × 6

        {
          label: 'Target Revenue',
          split: G(
            '₹68,000',
            '₹2.04 L',
            '₹4.08 L'
          ),
        },

        {
          label: 'Revenue Received',
          split: D(
            '₹68 K',
            '₹5.2 L',
            '₹21.6 L'
          ),
        },

        {
          label: 'Revenue Outstanding',
          split: D(
            '₹12.1 L',
            '₹7.6 L',
            '₹2 K'
          ),
        },

      ],
    },

  ],
};
