// TEMPORARY: the app has no login yet, so each role is mapped to a demo employee.
// Replace with the authenticated user's id from the session when the backend exists.
import { EMPLOYEE_STATUS } from './hrms'

export const DEMO_USER_BY_ROLE = {
  employee: 'EMP-1042',   // Karan Mehta
  exemployee: 'EMP-1051', // Rohan Das
}

const byId = Object.fromEntries(EMPLOYEE_STATUS.map(e => [e.id, e]))
export const employeeName = id => byId[id]?.name || id
export const employeeDesignation = id => byId[id]?.designation || ''