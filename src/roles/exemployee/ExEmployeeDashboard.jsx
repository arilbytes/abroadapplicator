import TopPerformers from '../admin/TopPerformers/TopPerformers'
import { AGENT_GROUPS } from '../../data/agentPerformance'
import { Panel, Chart, Alerts, RecentStudents, ContactGrid } from '../../components'
import { REGIONAL_MANAGERS } from '../../data/regionalManagers'
import { JCG_TEAM } from '../../data/regionalManagers'
import DashboardTop from '../admin/DashboardTop/DashboardTop'
import config from './config'

export default function ExEmployeeDashboard() {
  return (
    <>
      <DashboardTop role="exemployee" groups={config.kpiGroups} />

      {/* <TopPerformers title="Agent performance" groups={AGENT_GROUPS} /> */}

      <div className="grid2">
        <Panel title="Applications by month"><Chart /></Panel>
        <Panel title="Needs attention" action="View all"><Alerts /></Panel>
      </div>
      <RecentStudents />
      <ContactGrid title="Contact regional manager" people={REGIONAL_MANAGERS} />
      <ContactGrid title="Contact Journey Consulting Group" people={JCG_TEAM} />
    </>
  )
}

// import { Panel, Chart, Alerts, RecentStudents, ContactGrid } from '../../components'
// import { REGIONAL_MANAGERS } from '../../data/regionalManagers'
// import DashboardTop from '../admin/DashboardTop/DashboardTop'
// import config from './config'

// export default function ExEmployeeDashboard() {
//   return (
//     <>
//       <DashboardTop role="exemployee" groups={config.kpiGroups} />

//       <div className="grid2">
//         <Panel title="Applications by month"><Chart /></Panel>
//         <Panel title="Needs attention" action="View all"><Alerts /></Panel>
//       </div>
//       <RecentStudents />
//       <ContactGrid title="Contact regional manager" people={REGIONAL_MANAGERS} />
//     </>
//   )
// }