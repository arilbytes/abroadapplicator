import { createContext, useContext, useEffect, useState } from 'react'
import { seedReports } from '../data/dailyReports'

// Report store. Saved in the browser (localStorage) until the backend exists.
// Replace load()/saveReport() with API calls later: GET /daily-reports, PUT /daily-reports/:employeeId/:date.
const KEY = 'jcg-daily-reports-v1'

const load = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    if (v && typeof v === 'object' && !Array.isArray(v)) return v
  } catch { /* ignore */ }
  return seedReports()
}

const Ctx = createContext(null)

export function DailyReportsProvider({ children }) {
  const [reports, setReports] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(reports)) } catch { /* ignore */ } }, [reports])

  const getReport = (employeeId, date) => reports[`${employeeId}|${date}`] || null
  const saveReport = report =>
    setReports(prev => ({ ...prev, [report.id]: { ...report, updatedAt: new Date().toISOString() } }))

  return <Ctx.Provider value={{ reports, getReport, saveReport }}>{children}</Ctx.Provider>
}

export const useDailyReports = () => useContext(Ctx)