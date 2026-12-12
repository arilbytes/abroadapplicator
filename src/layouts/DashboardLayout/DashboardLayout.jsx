import { useState } from 'react'
import './DashboardLayout.css'
import { Sidebar, Topbar, QrCard } from '../../components'
import ListPage from '../../pages/ListPage/ListPage'
import UniProgSearch from '../../pages/UniProgSearch/UniProgSearch'
import MyAttendance from '../../roles/hrms/MyAttendance/MyAttendance'
import Employees from '../../roles/hrms/Employees/Employees'
import SalesPanel from '../../pages/SalesPanel/SalesPanel'
import ROLES from '../../roles'

const SHARED_PAGES = { 'UniProg Search Engine': UniProgSearch, Sales: SalesPanel, HRMS: MyAttendance } // sidebar pages available to every role
const HIDE_ACTIONS = ['hrms'] // roles with no Export / Flywire / Add buttons in the page header

export default function DashboardLayout({ role, setRole, onLogout }) {
  const { nav, title, Dashboard, qrCard, pages } = ROLES[role]
  const [page, setPage] = useState(0)
  const [open, setOpen] = useState(false)

  const label = nav[page]
  const Page =
    pages?.[label] ||
    SHARED_PAGES[label] ||
    (role === 'hrms' && label === 'Employees' ? Employees : undefined) // direct fallback for the HRMS Employees page

  const hideHeader = Page === UniProgSearch || Page === Employees // these pages have their own heading

  return (
    <div className="shell">
      {open && <div className="backdrop" onClick={() => setOpen(false)} />}
      <Sidebar nav={nav} page={page} setPage={setPage} open={open} setOpen={setOpen} />
      <div className="main">
        <Topbar role={role} onRoleChange={k => { setRole(k); setPage(0) }} onMenu={() => setOpen(!open)} onLogout={onLogout} />
        <main className="content">
          {page === 0 && qrCard && <QrCard />}
          {!hideHeader && (
            <div className="page-head">
              <h1>{page === 0 ? title : nav[page]}</h1>
              {!Page && !HIDE_ACTIONS.includes(role) && (
                <div className="actions">
                  <button className="btn ghost">Export</button>
                  {page === 0 && <button className="btn ghost flywire-btn">Pay fees via Flywire</button>}
                  {page === 0 && role === 'agent' && <button className="btn">Request Shortlisting</button>}
                  {page === 0 && <button className="btn">{role === 'student' ? 'Upload document' : 'Add student'}</button>}
                  {page === 0 && ['admin', 'manager', 'employee'].includes(role) && <button className="btn">Add agent</button>}
                </div>
              )}
            </div>
          )}
          {page === 0 ? <Dashboard /> : Page ? <Page /> : <ListPage name={nav[page]} />}
        </main>
      </div>
    </div>
  )
}