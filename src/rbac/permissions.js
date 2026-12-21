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
    hrmsadmin: { ...FULL, branchNav: true },
    admin: {
      kpis: ['total', 'active', 'onLeave', 'inactive'],
      kpiLabels: { total: 'Total Team' },
      columns: ['sr', 'employee', 'designation', 'department', 'office', 'personal', 'email', 'phone', 'performance', 'status', 'chat'],
      columnLabels: { personal: 'Personal Contact', email: 'Contact', phone: 'Telephone' },
      // px widths: the table scrolls sideways on small screens instead of squeezing the contents
      columnWidths: {
        sr: 56, employee: 170, designation: 112, department: 112, office: 120,
        personal: 200, email: 190, phone: 124, performance: 132, status: 116, chat: 52,
      },
      actions: ['chat', 'viewPerformance', 'viewReports', 'viewPersonal'], // same as Manager, no add / edit
      scope: 'all',
    },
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
    branchNav: Boolean(rule.branchNav),
    can: action => actions.has(action),
  }
}
