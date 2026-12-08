// import { createContext, useContext, useEffect, useState } from 'react'

// // HRMS punch store (browser storage for now). Replace load/save and punch() with API calls when the backend exists.
// // A day record: { in: ISO, breaks: [{ start: ISO, end?: ISO }], out: ISO | null }, kept per date (YYYY-MM-DD).
// const KEY = 'jcg-hrms-v1'
// export const ymd = d => d.toLocaleDateString('en-CA')
// // Hours worked (breaks excluded) needed to count a day as full / half / quarter. Below "quarter" counts as absent.
// export const HOURS = { full: 8, half: 4, quarter: 2 }

// export const stateOf = rec => {
//   if (!rec) return 'idle' // not punched in
//   if (rec.out) return 'done' // punched out
//   const last = rec.breaks.at(-1)
//   return last && !last.end ? 'break' : 'working'
// }

// export function workedHours(rec, now = new Date()) {
//   const end = rec.out ? new Date(rec.out) : now
//   const brk = rec.breaks.reduce((s, b) => s + (new Date(b.end || now) - new Date(b.start)), 0)
//   return Math.max(0, (end - new Date(rec.in) - brk) / 3600e3)
// }

// // One attendance action. Invalid or duplicate actions are ignored.
// export function punch(records, action, now = new Date()) {
//   const key = ymd(now), rec = records[key], stamp = now.toISOString(), state = stateOf(rec)
//   if (action === 'in' && state === 'idle') return { ...records, [key]: { in: stamp, breaks: [], out: null } }
//   if (action === 'break' && state === 'working') return { ...records, [key]: { ...rec, breaks: [...rec.breaks, { start: stamp }] } }
//   if (action === 'resume' && state === 'break') {
//     return { ...records, [key]: { ...rec, breaks: rec.breaks.map((b, i) => (i === rec.breaks.length - 1 ? { ...b, end: stamp } : b)) } }
//   }
//   if (action === 'out' && state === 'working') return { ...records, [key]: { ...rec, out: stamp } }
//   return records
// }

// // Every figure for the KPI cards, worked out from the records for the CURRENT month. Sundays are weekly off.
// export function monthStats(records, applications, now = new Date()) {
//   const y = now.getFullYear(), m = now.getMonth(), today = ymd(now)
//   let attendance = 0, half = 0, quarter = 0, absent = 0
//   for (let d = 1; d <= now.getDate(); d++) {
//     const date = new Date(y, m, d), key = ymd(date), rec = records[key]
//     if (date.getDay() === 0) continue
//     if (!rec) { if (key !== today) absent++; continue } // today without a punch is not absent yet
//     if (!rec.out) { if (key === today) attendance++; else absent++; continue } // missed punch-out counts as absent until corrected
//     const h = workedHours(rec, now)
//     if (h >= HOURS.full) attendance++
//     else if (h >= HOURS.half) half++
//     else if (h >= HOURS.quarter) quarter++
//     else absent++
//   }
//   const mine = applications.filter(a => a.date.startsWith(today.slice(0, 7)))
//   return { days: new Date(y, m + 1, 0).getDate(), attendance, half, quarter, absent, applications: mine.length, pending: mine.filter(a => a.status === 'Pending').length }
// }

// // ---- first-run sample data (only used when nothing is saved yet) ----
// function seedRecords() {
//   const now = new Date(), y = now.getFullYear(), m = now.getMonth(), recs = {}
//   const pattern = [9.2, 8.6, 8.1, 4.8, 9.0, 2.6, 8.4, 0]
//   for (let d = 1; d < now.getDate(); d++) {
//     const day = new Date(y, m, d)
//     const h = pattern[(d * 3) % pattern.length]
//     if (day.getDay() === 0 || !h) continue
//     const start = new Date(y, m, d, 9, 30), lunch = new Date(y, m, d, 13, 0)
//     recs[ymd(day)] = {
//       in: start.toISOString(),
//       breaks: [{ start: lunch.toISOString(), end: new Date(lunch.getTime() + 30 * 60e3).toISOString() }],
//       out: new Date(start.getTime() + (h + 0.5) * 3600e3).toISOString(),
//     }
//   }
//   return recs
// }
// function seedApplications() {
//   const now = new Date()
//   const at = n => ymd(new Date(now.getFullYear(), now.getMonth(), Math.max(1, Math.min(n, now.getDate()))))
//   return [
//     { id: 'A1', type: 'Leave', subject: 'Casual leave', date: at(2), status: 'Approved' },
//     { id: 'A2', type: 'Regularisation', subject: 'Missed punch-out', date: at(5), status: 'Approved' },
//     { id: 'A3', type: 'Leave', subject: 'Sick leave', date: at(9), status: 'Pending' },
//     { id: 'A4', type: 'Work from home', subject: 'WFH request', date: at(12), status: 'Pending' },
//   ]
// }
// const load = () => {
//   try { const v = JSON.parse(localStorage.getItem(KEY)); if (v?.records && v?.applications) return v } catch { /* ignore */ }
//   return { records: seedRecords(), applications: seedApplications() }
// }

// const HrmsContext = createContext(null)

// export function HrmsProvider({ children }) {
//   const [data, setData] = useState(load)
//   const [now, setNow] = useState(new Date())
//   useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* ignore */ } }, [data])
//   useEffect(() => { const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id) }, []) // keeps times and the month fresh
//   const rec = data.records[ymd(now)]
//   const act = action => setData(d => ({ ...d, records: punch(d.records, action, new Date()) }))
//   const value = { rec, state: stateOf(rec), now, act, stats: monthStats(data.records, data.applications, now) }
//   return <HrmsContext.Provider value={value}>{children}</HrmsContext.Provider>
// }

// export const useHrms = () => useContext(HrmsContext)


import { createContext, useContext, useEffect, useState } from 'react'

const KEY = 'jcg-hrms-v1'

export const ymd = d => d.toLocaleDateString('en-CA')

export const HOURS = {
  full: 8,
  half: 4,
  quarter: 2,
}

export const stateOf = rec => {
  if (!rec) return 'idle'
  if (rec.out) return 'done'

  const last = rec.breaks.at(-1)
  return last && !last.end ? 'break' : 'working'
}

export function workedHours(rec, now = new Date()) {
  if (!rec) return 0

  const end = rec.out ? new Date(rec.out) : now

  const brk = (rec.breaks || []).reduce(
    (total, b) =>
      total + (new Date(b.end || now) - new Date(b.start)),
    0
  )

  return Math.max(
    0,
    (end - new Date(rec.in) - brk) / 3600000
  )
}

// Classify a completed attendance record.
export function attendanceStatus(rec, now = new Date()) {
  if (!rec) return 'Absent'
  if (!rec.out) return 'In Progress'

  const hours = workedHours(rec, now)

  if (hours >= HOURS.full) return 'Present'
  if (hours >= HOURS.half) return 'Half Day'
  if (hours >= HOURS.quarter) return 'Quarter Day'

  return 'Absent'
}

// Daily punch actions.
export function punch(records, action, now = new Date()) {
  const key = ymd(now)
  const rec = records[key]
  const stamp = now.toISOString()
  const state = stateOf(rec)

  if (action === 'in' && state === 'idle') {
    return {
      ...records,
      [key]: {
        in: stamp,
        breaks: [],
        out: null,
      },
    }
  }

  if (action === 'break' && state === 'working') {
    return {
      ...records,
      [key]: {
        ...rec,
        breaks: [...rec.breaks, { start: stamp }],
      },
    }
  }

  if (action === 'resume' && state === 'break') {
    return {
      ...records,
      [key]: {
        ...rec,
        breaks: rec.breaks.map((b, i) =>
          i === rec.breaks.length - 1
            ? { ...b, end: stamp }
            : b
        ),
      },
    }
  }

  if (action === 'out' && state === 'working') {
    return {
      ...records,
      [key]: {
        ...rec,
        out: stamp,
      },
    }
  }

  return records
}

// Calculate attendance over any date range.
function calculatePeriod(records, start, end, now) {
  let attendance = 0
  let half = 0
  let quarter = 0
  let absent = 0

  const today = ymd(now)

  for (
    let d = new Date(start);
    d <= end;
    d.setDate(d.getDate() + 1)
  ) {
    const date = new Date(d)
    const key = ymd(date)
    const rec = records[key]

    // Sundays are weekly offs.
    if (date.getDay() === 0) continue

    if (!rec) {
      if (key !== today) absent++
      continue
    }

    if (!rec.out) {
      if (key === today) attendance++
      else absent++

      continue
    }

    const hours = workedHours(rec, now)

    if (hours >= HOURS.full) attendance++
    else if (hours >= HOURS.half) half++
    else if (hours >= HOURS.quarter) quarter++
    else absent++
  }

  return { attendance, half, quarter, absent }
}

// Monthly statistics.
export function monthStats(records, applications, now = new Date()) {
  const y = now.getFullYear()
  const m = now.getMonth()

  const start = new Date(y, m, 1)
  const end = new Date(y, m, now.getDate())

  const totals = calculatePeriod(records, start, end, now)

  const monthKey = ymd(now).slice(0, 7)

  const mine = applications.filter(
    a => a.date.startsWith(monthKey)
  )

  return {
    days: new Date(y, m + 1, 0).getDate(),
    ...totals,
    applications: mine.length,
    pending: mine.filter(a => a.status === 'Pending').length,
  }
}

// Quarterly statistics (calendar quarters).
export function quarterStats(records, now = new Date()) {
  const quarterStartMonth = Math.floor(now.getMonth() / 3) * 3

  const start = new Date(
    now.getFullYear(),
    quarterStartMonth,
    1
  )

  const end = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  )

  return {
    ...calculatePeriod(records, start, end, now),
    quarter: Math.floor(now.getMonth() / 3) + 1,
    year: now.getFullYear(),
  }
}

// Today's attendance.
export function todayStats(records, now = new Date()) {
  const rec = records[ymd(now)]
  const state = stateOf(rec)

  return {
    state,
    status: {
      idle: 'Not punched in',
      working: 'Present',
      break: 'On Break',
      done: attendanceStatus(rec, now),
    }[state],
    login: rec?.in || null,
    logout: rec?.out || null,
    hours: workedHours(rec, now),
  }
}

// Initial sample records.
function seedRecords() {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  const recs = {}

  const pattern = [9.2, 8.6, 8.1, 4.8, 9.0, 2.6, 8.4, 0]

  for (let d = 1; d < now.getDate(); d++) {
    const day = new Date(y, m, d)
    const h = pattern[(d * 3) % pattern.length]

    if (day.getDay() === 0 || !h) continue

    const start = new Date(y, m, d, 9, 30)
    const lunch = new Date(y, m, d, 13, 0)

    recs[ymd(day)] = {
      in: start.toISOString(),
      breaks: [{
        start: lunch.toISOString(),
        end: new Date(lunch.getTime() + 30 * 60000).toISOString(),
      }],
      out: new Date(
        start.getTime() + (h + 0.5) * 3600000
      ).toISOString(),
    }
  }

  return recs
}

function seedApplications() {
  const now = new Date()

  const at = n => ymd(
    new Date(
      now.getFullYear(),
      now.getMonth(),
      Math.max(1, Math.min(n, now.getDate()))
    )
  )

  return [
    { id: 'A1', type: 'Leave', subject: 'Casual leave', date: at(2), status: 'Approved' },
    { id: 'A2', type: 'Regularisation', subject: 'Missed punch-out', date: at(5), status: 'Approved' },
    { id: 'A3', type: 'Leave', subject: 'Sick leave', date: at(9), status: 'Pending' },
    { id: 'A4', type: 'Work from home', subject: 'WFH request', date: at(12), status: 'Pending' },
  ]
}

const load = () => {
  try {
    const value = JSON.parse(localStorage.getItem(KEY))

    if (value?.records && value?.applications) {
      return value
    }
  } catch {
    // Ignore invalid stored data.
  }

  return {
    records: seedRecords(),
    applications: seedApplications(),
  }
}

const HrmsContext = createContext(null)

export function HrmsProvider({ children }) {
  const [data, setData] = useState(load)
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data))
    } catch {
      // Ignore storage errors.
    }
  }, [data])

  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date())
    }, 30000)

    return () => clearInterval(id)
  }, [])

  const rec = data.records[ymd(now)]

  const act = action => {
    setData(d => ({
      ...d,
      records: punch(d.records, action, new Date()),
    }))
  }

  const value = {
    rec,
    state: stateOf(rec),
    now,
    act,

    records: data.records,
    applications: data.applications,

    stats: monthStats(data.records, data.applications, now),
    quarterStats: quarterStats(data.records, now),
    todayStats: todayStats(data.records, now),
  }

  return (
    <HrmsContext.Provider value={value}>
      {children}
    </HrmsContext.Provider>
  )
}

export const useHrms = () => useContext(HrmsContext)
