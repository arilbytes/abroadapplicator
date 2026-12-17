// // Central RBAC for the Employees page. Deny by default: a role that is not listed sees nothing.
// // kpis and columns are ORDERED arrays, so they also set the display order for that role.
// // NOTE: this is UI gating only. The backend must enforce the same rules on every request
// // and must not send fields a role is not allowed to see.

// export const EMPLOYEE_KPI_IDS = [
//   'total', 'active', 'onLeave', 'inactive', 'pip', 'suspension',
//   'notice', 'warning', 'termination', 'kycPending', 'pccPending', 'onboarding',
// ]

// // actions: add | edit | view | chat | copyId | viewPersonal | viewPerformance
// // optional per role: kpiLabels { kpiId: 'Label' }, columnLabels { columnId: 'Label' }, columnWidths { columnId: '10%' | 120 }
// const FULL = {
//   kpis: EMPLOYEE_KPI_IDS,
//   columns: ['sr', 'employee', 'contact', 'designation', 'department', 'joining', 'status', 'chat', 'actions'],
//   actions: ['add', 'edit', 'view', 'chat', 'copyId', 'viewPersonal'],
//   scope: 'all',
// }

// export const ACCESS = {
//   employees: {
//     hrms: FULL,
//     admin: FULL,
//     manager: {
//       kpis: ['total', 'active', 'onLeave', 'inactive'],
//       kpiLabels: { total: 'Total Team' },
//       columns: ['sr', 'employee', 'designation', 'contact', 'agents', 'enrolments', 'status', 'performance', 'chat'],
//       columnLabels: { agents: 'Agents Handling', enrolments: 'Enrollments/\u200BMonth' },
//       // Percent widths (total 100%) so the Manager table fits without a horizontal scrollbar.
//       columnWidths: {
//         sr: '4%', employee: '14%', designation: '10%', contact: '26%',
//         agents: '9%', enrolments: '12%', status: '11%', performance: '10%', chat: '4%',
//       },
//       actions: ['chat', 'viewPerformance'], // no add, edit, view details, copy or personal contact
//       scope: 'all',  // TODO: 'team' once a logged-in user id exists
//     },
//   },
// }

// export function getAccess(page, role) {
//   const rule = ACCESS[page]?.[role] || { kpis: [], columns: [], actions: [], scope: 'none' }
//   const actions = new Set(rule.actions)
//   return {
//     kpis: rule.kpis,
//     columns: rule.columns,
//     kpiLabels: rule.kpiLabels || {},
//     columnLabels: rule.columnLabels || {},
//     columnWidths: rule.columnWidths || {},
//     scope: rule.scope,
//     can: action => actions.has(action),
//   }
// }

// Central RBAC for the Employees page. Deny by default: a role that is not listed sees nothing.
// kpis and columns are ORDERED arrays, so they also set the display order for that role.
// NOTE: this is UI gating only. The backend must enforce the same rules on every request
// and must not send fields a role is not allowed to see.

export const EMPLOYEE_KPI_IDS = [
  'total', 'active', 'onLeave', 'inactive', 'pip', 'suspension',
  'notice', 'warning', 'termination', 'kycPending', 'pccPending', 'onboarding',
]

// actions: add | edit | view | chat | copyId | viewPersonal | viewPerformance
// viewPerformance / viewReports: Sales and Daily Report buttons in the Performance column
// optional per role: kpiLabels { kpiId: 'Label' }, columnLabels { columnId: 'Label' }, columnWidths { columnId: '10%' | 120 }
const FULL = {
  kpis: EMPLOYEE_KPI_IDS,
  columns: ['sr', 'employee', 'email', 'phone', 'designation', 'department', 'joining', 'status', 'chat', 'actions'],
  actions: ['add', 'edit', 'view', 'chat', 'copyId', 'viewPersonal'],
  scope: 'all',
}

export const ACCESS = {
  employees: {
    hrms: FULL,
    admin: FULL,
    manager: {
      kpis: ['total', 'active', 'onLeave', 'inactive'],
      kpiLabels: { total: 'Total Team' },
      columns: ['sr', 'employee', 'designation', 'email', 'phone', 'agents', 'enrolments', 'status', 'performance', 'chat'],
      columnLabels: { agents: 'Agents Handling', enrolments: 'Enrollments/\u200BMonth' },
      // Percent widths (total 100%) so the Manager table fits without a horizontal scrollbar.
      columnWidths: {
        sr: '4%', employee: '12%', designation: '9%', email: '16%', phone: '12%',
        agents: '8%', enrolments: '10%', status: '10%', performance: '13%', chat: '6%',
      },
      actions: ['chat', 'viewPerformance', 'viewReports'], // no add, edit, view details, copy or personal contact
      scope: 'all',  // TODO: 'team' once a logged-in user id exists
    },
  },
}

// Daily Sales & Activities Report (Reports sidebar item).
//   fill: write own report | viewTeam: team table with employee filter | export: CSV export
ACCESS.dailyReport = {
  employee: { actions: ['fill'] },
  exemployee: { actions: ['fill'] },
  manager: { actions: ['viewTeam', 'export'] },
  agent: { actions: ['viewTeam', 'export'] }, // external (agent-side) manager
  admin: { actions: ['viewTeam', 'export'] },
}

export function getAccess(page, role) {
  const rule = ACCESS[page]?.[role] || { kpis: [], columns: [], actions: [], scope: 'none' }
  const actions = new Set(rule.actions)
  return {
    kpis: rule.kpis,
    columns: rule.columns,
    kpiLabels: rule.kpiLabels || {},
    columnLabels: rule.columnLabels || {},
    columnWidths: rule.columnWidths || {},
    scope: rule.scope,
    can: action => actions.has(action),
  }
}