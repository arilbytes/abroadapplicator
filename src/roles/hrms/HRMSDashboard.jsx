// import './HRMSDashboard.css'
// import { HrmsProvider } from '../../context/HrmsContext'
// import AnnouncementSlider from './AnnouncementSlider/AnnouncementSlider'
// import Attendance from '../admin/Attendance/Attendance'
// import {
//   ComplaintsPanel,
//   AnnouncementsPanel,
// } from './HrmsTables/HrmsTables'

// export default function HRMSDashboard() {
//   return (
//     <HrmsProvider>
//       <AnnouncementSlider />

//       <section className="hr-section">
//         <Attendance
//           compact
//           aside={
//             <>
//               <ComplaintsPanel />
//               <AnnouncementsPanel />
//             </>
//           }
//         />
//       </section>
//     </HrmsProvider>
//   )
// }

import './HRMSDashboard.css'
import { HrmsProvider } from '../../context/HrmsContext'
import AnnouncementSlider from './AnnouncementSlider/AnnouncementSlider'
import Attendance from '../admin/Attendance/Attendance'
import Employees from '../../pages/Employees/Employees'
import MyAttendance from './MyAttendance/MyAttendance'
import { ComplaintsPanel, AnnouncementsPanel } from './HrmsTables/HrmsTables'

export default function HRMSDashboard({ activeNav = 'Overview' }) {
  if (activeNav === 'Employees') return <Employees />
  if (activeNav === 'My Attendance') return <HrmsProvider><MyAttendance /></HrmsProvider>

  return (
    <HrmsProvider>
      <AnnouncementSlider />
      <section className="hr-section">
        <Attendance compact aside={<><ComplaintsPanel /><AnnouncementsPanel /></>} />
      </section>
    </HrmsProvider>
  )
}