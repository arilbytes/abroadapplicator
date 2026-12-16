import { Panel } from '../../components'
import { getAccess } from '../../rbac/permissions'
import { DEMO_USER_BY_ROLE } from '../../data/demoUsers'
import DailyReportForm from './DailyReportForm'
import DailyReportHistory from './DailyReportHistory'

// One Reports page for every role. What each role sees comes from ACCESS.dailyReport in rbac/permissions.js.
export default function DailyReport({ role }) {
  const access = getAccess('dailyReport', role)
  const employeeId = DEMO_USER_BY_ROLE[role] // TODO: replace with the logged-in user's id

  if (!access.can('fill') && !access.can('viewTeam')) {
    return <Panel title="Reports"><p className="muted small">You do not have access to this page.</p></Panel>
  }

  return (
    <>
      {access.can('fill') && employeeId && (
        <>
          <DailyReportForm employeeId={employeeId} />
          {/* <Panel title="My past reports"><DailyReportHistory employeeId={employeeId} /></Panel> */}
        </>
      )}
      {access.can('viewTeam') && (
        <Panel title="Team daily reports"><DailyReportHistory showEmployeeFilter canExport={access.can('export')} /></Panel>
      )}
    </>
  )
}
