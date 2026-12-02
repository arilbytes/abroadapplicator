import '../AdminDashboard.css'
import { Kpis, FilterBar, MiniCalendar } from '../../../components'
import TaskLists from '../TaskLists/TaskLists'

// Top block shared by the dashboards.
// Left (3/4): filter bar + KPI cards. Right (1/4): calendar, then Today's / Pending tasks (and Grievances).
export default function DashboardTop({ role, groups, showFilters = true, showComplaints = true }) {
  return (
    <div className="admin-top">
      <div className="admin-top-main">
        {showFilters && <FilterBar />}  
        <Kpis groups={groups} />
      </div>
      <div className="admin-top-side">
        <MiniCalendar />
        <TaskLists role={role} showComplaints={showComplaints} />
      </div>
    </div>
  )
}
