// import './HRMSDashboard.css'
// import { HrmsProvider } from '../../context/HrmsContext'
// import HrmsKpis from './HrmsKpis/HrmsKpis'
// import PunchActions from './PunchActions/PunchActions'
// import AnnouncementSlider from './AnnouncementSlider/AnnouncementSlider'
// import Attendance from '../admin/Attendance/Attendance' // the existing attendance dashboard, reused
// import { ComplaintsPanel, AnnouncementsPanel, EmployeeStatusTable } from './HrmsTables/HrmsTables'

// // Order: 7 KPI cards, 3 punch buttons, attendance table with grievances + announcements beside it, then employee status.
// export default function HRMSDashboard() {
//   return (
//     <HrmsProvider>
//       {/* <HrmsKpis /> */}
//       <AnnouncementSlider />
//       <PunchActions />
//       <section className="hr-section">
//         <Attendance compact aside={<><ComplaintsPanel /><AnnouncementsPanel /></>} />
//       </section>
//       {/* <EmployeeStatusTable /> */}
//     </HrmsProvider>
//   )
// }


import './HRMSDashboard.css'
import { HrmsProvider } from '../../context/HrmsContext'
import AnnouncementSlider from './AnnouncementSlider/AnnouncementSlider'
import Attendance from '../admin/Attendance/Attendance'
import {
  ComplaintsPanel,
  AnnouncementsPanel,
} from './HrmsTables/HrmsTables'

export default function HRMSDashboard() {
  return (
    <HrmsProvider>
      <AnnouncementSlider />

      <section className="hr-section">
        <Attendance
          compact
          aside={
            <>
              <ComplaintsPanel />
              <AnnouncementsPanel />
            </>
          }
        />
      </section>
    </HrmsProvider>
  )
}

