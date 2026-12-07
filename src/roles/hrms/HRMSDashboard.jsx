import './HRMSDashboard.css'
import { HrmsProvider } from '../../context/HrmsContext'
import HrmsKpis from './HrmsKpis/HrmsKpis'
import PunchActions from './PunchActions/PunchActions'
import Attendance from '../admin/Attendance/Attendance' // the existing attendance dashboard, reused as is
import { ComplaintsTable, AnnouncementsTable, EmployeeStatusTable } from './HrmsTables/HrmsTables'

// Order: 7 KPI cards, 3 punch buttons, attendance dashboard, then the three HR tables.
export default function HRMSDashboard() {
  return (
    <HrmsProvider>
      <HrmsKpis />
      {/* <PunchActions /> */}
      {/* <ComplaintsTable /> */}
      <section className="hr-section"><Attendance /></section>

      {/* <AnnouncementsTable /> */}
      {/* <EmployeeStatusTable /> */}
    </HrmsProvider>
  )
}

