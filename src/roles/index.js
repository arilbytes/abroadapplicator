// // To add a role: create a folder in /roles with config.js + a Dashboard, then register it here.
// import admin from './admin/config'
// import manager from './manager/config'
// import agent from './agent/config'
// import exemployee from './exemployee/config'
// import lead from './teamLead/config'
// import employee from './employee/config'
// import student from './student/config'
// import hrms from './hrms/config'
// import Attendance from './admin/Attendance/Attendance'
// import ManagersTeams from './admin/ManagersTeams/ManagersTeams'
// import AdminDashboard from './admin/AdminDashboard'
// import ExEmployeeDashboard from './exemployee/ExEmployeeDashboard'
// import ManagerDashboard from './manager/ManagerDashboard'
// import AgentDashboard from './agent/AgentDashboard'
// import TeamLeadDashboard from './teamLead/TeamLeadDashboard'
// import EmployeeDashboard from './employee/EmployeeDashboard'
// import StudentDashboard from './student/StudentDashboard'
// import HRMSDashboard from './hrms/HRMSDashboard'

// const ROLES = {
//   admin: { ...admin, Dashboard: AdminDashboard, pages: { 'Company': ManagersTeams } },
//   manager: { ...manager, Dashboard: ManagerDashboard },
//   agent: { ...agent, Dashboard: AgentDashboard },
//   // lead: { ...lead, Dashboard: TeamLeadDashboard },
//   employee: { ...employee, Dashboard: EmployeeDashboard },
//   hrms: { ...hrms, Dashboard: HRMSDashboard, pages: { Attendance } },
//   // student: { ...student, Dashboard: StudentDashboard },
//   exemployee: { ...exemployee, Dashboard: ExEmployeeDashboard },
// }
// export default ROLES

// To add a role: create a folder in /roles with config.js + a Dashboard, then register it here.

import admin from './admin/config'
import manager from './manager/config'
import agent from './agent/config'
import exemployee from './exemployee/config'
import lead from './teamLead/config'
import employee from './employee/config'
import student from './student/config'
import hrms from './hrms/config'

import Attendance from './admin/Attendance/Attendance'
import ManagersTeams from './admin/ManagersTeams/ManagersTeams'

import AdminDashboard from './admin/AdminDashboard'
import ExEmployeeDashboard from './exemployee/ExEmployeeDashboard'
import ManagerDashboard from './manager/ManagerDashboard'
import AgentDashboard from './agent/AgentDashboard'
import TeamLeadDashboard from './teamLead/TeamLeadDashboard'
import EmployeeDashboard from './employee/EmployeeDashboard'
import StudentDashboard from './student/StudentDashboard'
import HRMSDashboard from './hrms/HRMSDashboard'

import MyAttendance from './hrms/MyAttendance/MyAttendance'

const ROLES = {
  admin: {
    ...admin,
    Dashboard: AdminDashboard,
    pages: {
      'Company': ManagersTeams,
    },
  },

  manager: {
    ...manager,
    Dashboard: ManagerDashboard,
  },

  agent: {
    ...agent,
    Dashboard: AgentDashboard,
  },

  // lead: { ...lead, Dashboard: TeamLeadDashboard },

  employee: {
    ...employee,
    Dashboard: EmployeeDashboard,
  },

  hrms: {
    ...hrms,
    Dashboard: HRMSDashboard,
    pages: {
      Attendance,
      'My Attendance': MyAttendance,
    },
  },

  // student: { ...student, Dashboard: StudentDashboard },

  exemployee: {
    ...exemployee,
    Dashboard: ExEmployeeDashboard,
  },
}

export default ROLES
