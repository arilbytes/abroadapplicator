import './SalesPanel.css'
import { Kpis } from '../../components'
import { CALLING, AGENT_COUNTS } from '../../data/sales'

// Sales page (sidebar item "Sales"). Starts with the five KPI cards; more sections can be added below them.
export default function SalesPanel() {
  const groups = [{
    title: 'Sales overview',
    items: [
      { label: 'Data for Calling', split: [['Today', CALLING.today], ['Week', CALLING.week], ['Month', CALLING.month]] },
      ['Interested Agents', AGENT_COUNTS.interested, 'Agents'],
      ['Potential Agents', AGENT_COUNTS.potential, 'Agents'],
      ['Not Interested Agents', AGENT_COUNTS.notInterested, 'Agents'],
      { label: 'Need Attention', value: AGENT_COUNTS.needAttention, note: 'Follow-up due', tone: 'alert' },
    ],
  }]
  return (
    <div className="sales-kpis">
      <Kpis groups={groups} />
    </div>
  )
}