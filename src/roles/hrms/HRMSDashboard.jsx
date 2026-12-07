// import './HRMSDashboard.css'
// import { HrmsProvider } from '../../context/HrmsContext'
// import HrmsKpis from './HrmsKpis/HrmsKpis'
// import PunchActions from './PunchActions/PunchActions'
// import Attendance from '../admin/Attendance/Attendance' // the existing attendance dashboard, reused as is
// import { ComplaintsTable, AnnouncementsTable, EmployeeStatusTable } from './HrmsTables/HrmsTables'

// // Order: 7 KPI cards, 3 punch buttons, attendance dashboard, then the three HR tables.
// export default function HRMSDashboard() {
//   return (
//     <HrmsProvider>
//       <HrmsKpis />
//       {/* <PunchActions /> */}
//       {/* <ComplaintsTable /> */}
//       <section className="hr-section"><Attendance /></section>

//       {/* <AnnouncementsTable /> */}
//       {/* <EmployeeStatusTable /> */}
//     </HrmsProvider>
//   )
// }

// import './HRMSDashboard.css'
// import { HrmsProvider } from '../../context/HrmsContext'
// import HrmsKpis from './HrmsKpis/HrmsKpis'
// import PunchActions from './PunchActions/PunchActions'
// import Attendance from '../admin/Attendance/Attendance' // the existing attendance dashboard, reused
// import { ComplaintsPanel, AnnouncementsPanel, EmployeeStatusTable } from './HrmsTables/HrmsTables'

// // Order: 7 KPI cards, 3 punch buttons, attendance (left) beside complaints + announcements (right), then employee status.
// export default function HRMSDashboard() {
//   return (
//     <HrmsProvider>
//       <HrmsKpis />
//       {/* <PunchActions /> */}
//       <div className="hr-split">
//         <section className="hr-section"><Attendance compact /></section>
//         <div className="hr-side">
//           <ComplaintsPanel />
//           <AnnouncementsPanel />
//         </div>
//       </div>
//       {/* <EmployeeStatusTable /> */}
//     </HrmsProvider>
//   )
// }

import './HRMSDashboard.css'
import { HrmsProvider } from '../../context/HrmsContext'
import HrmsKpis from './HrmsKpis/HrmsKpis'
import PunchActions from './PunchActions/PunchActions'
import AnnouncementSlider from './AnnouncementSlider/AnnouncementSlider'
import Attendance from '../admin/Attendance/Attendance' // the existing attendance dashboard, reused
import { ComplaintsPanel, AnnouncementsPanel, EmployeeStatusTable } from './HrmsTables/HrmsTables'

// Order: 7 KPI cards, 3 punch buttons, attendance table with grievances + announcements beside it, then employee status.
export default function HRMSDashboard() {
  return (
    <HrmsProvider>
      <HrmsKpis />
      <AnnouncementSlider />
      {/* <PunchActions /> */}
      <section className="hr-section">
        <Attendance compact aside={<><ComplaintsPanel /><AnnouncementsPanel /></>} />
      </section>
      {/* <EmployeeStatusTable /> */}
    </HrmsProvider>
  )
}