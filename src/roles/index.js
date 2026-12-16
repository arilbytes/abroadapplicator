// // To add a role: create a folder in /roles with config.js + a Dashboard, then register it here.

// import admin from './admin/config'
// import manager from './manager/config'
// import agent from './agent/config'
// import exemployee from './exemployee/config'
// import employee from './employee/config'
// import hrms from './hrms/config'

// import Attendance from './admin/Attendance/Attendance'
// import ManagersTeams from './admin/ManagersTeams/ManagersTeams'

// import AdminDashboard from './admin/AdminDashboard'
// import ExEmployeeDashboard from './exemployee/ExEmployeeDashboard'
// import ManagerDashboard from './manager/ManagerDashboard'
// import AgentDashboard from './agent/AgentDashboard'
// import EmployeeDashboard from './employee/EmployeeDashboard'
// import HRMSDashboard from './hrms/HRMSDashboard'

// import MyAttendance from './hrms/MyAttendance/MyAttendance'
// import Employees from '../pages/Employees/Employees'

// const ROLES = {
//   admin: {
//     ...admin,
//     Dashboard: AdminDashboard,
//     pages: {
//       'Company': ManagersTeams,
//     },
//   },

//   manager: {
//     ...manager,
//     Dashboard: ManagerDashboard,
//     pages: {
//       Team: Employees, // Manager's "Team" sidebar option opens the shared Employees page
//     },
//   },

//   agent: {
//     ...agent,
//     Dashboard: AgentDashboard,
//   },

//   employee: {
//     ...employee,
//     Dashboard: EmployeeDashboard,
//   },

//   hrms: {
//     ...hrms,
//     Dashboard: HRMSDashboard,
//     pages: {
//       Attendance,
//       'My Attendance': MyAttendance,
//       Employees,
//     },
//   },

//   exemployee: {
//     ...exemployee,
//     Dashboard: ExEmployeeDashboard,
//   },
// }

// export default ROLES

// To add a role: create a folder in /roles with config.js + a Dashboard, then register it here.

import admin from './admin/config'
import manager from './manager/config'
import agent from './agent/config'
import exemployee from './exemployee/config'
import employee from './employee/config'
import hrms from './hrms/config'

import Attendance from './admin/Attendance/Attendance'
import ManagersTeams from './admin/ManagersTeams/ManagersTeams'

import AdminDashboard from './admin/AdminDashboard'
import ExEmployeeDashboard from './exemployee/ExEmployeeDashboard'
import ManagerDashboard from './manager/ManagerDashboard'
import AgentDashboard from './agent/AgentDashboard'
import EmployeeDashboard from './employee/EmployeeDashboard'
import HRMSDashboard from './hrms/HRMSDashboard'

import MyAttendance from './hrms/MyAttendance/MyAttendance'
import Employees from '../pages/Employees/Employees'
import DailyReport from '../pages/DailyReport/DailyReport'

const ROLES = {
  admin: {
    ...admin,
    Dashboard: AdminDashboard,
    pages: {
      'Company': ManagersTeams,
      Reports: DailyReport,
    },
  },

  manager: {
    ...manager,
    Dashboard: ManagerDashboard,
    pages: {
      Team: Employees, // Manager's "Team" sidebar option opens the shared Employees page
      Reports: DailyReport,
    },
  },

  agent: {
    ...agent,
    Dashboard: AgentDashboard,
    pages: {
      Reports: DailyReport,
    },
  },

  employee: {
    ...employee,
    Dashboard: EmployeeDashboard,
    pages: {
      Reports: DailyReport,
    },
  },

  hrms: {
    ...hrms,
    Dashboard: HRMSDashboard,
    pages: {
      Attendance,
      'My Attendance': MyAttendance,
      Employees,
    },
  },

  exemployee: {
    ...exemployee,
    Dashboard: ExEmployeeDashboard,
    pages: {
      Reports: DailyReport,
    },
  },
}

export default ROLES