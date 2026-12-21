// HRMS Admin: identical to HRMS except for the Employees page (see rbac/permissions.js, branchNav).
import hrms from '../hrms/config'

export default {
  ...hrms,
  label: 'HRMS Admin',
  user: 'HRMS Admin',
  title: 'HRMS Admin Dashboard',
}