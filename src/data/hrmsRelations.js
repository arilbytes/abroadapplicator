const month = d => new Date(new Date().getFullYear(), new Date().getMonth(), d).toLocaleDateString('en-CA')
// rmId = EMP id of the relationship manager handling the agent
export const AGENTS = [
  { id: 'AG-01', name: 'Asha Verma',  rmId: 'EMP-1042' },
  { id: 'AG-02', name: 'Meera Nair',  rmId: 'EMP-1042' },
  { id: 'AG-03', name: 'Riya Kapoor', rmId: 'EMP-1051' },
  { id: 'AG-04', name: 'Dev Malhotra',rmId: 'EMP-1064' },
]
export const ENROLMENTS = [
  { id: 'EN-1', employeeId: 'EMP-1042', agentId: 'AG-01', date: month(2) },
  { id: 'EN-2', employeeId: 'EMP-1042', agentId: 'AG-02', date: month(5) },
  { id: 'EN-3', employeeId: 'EMP-1051', agentId: 'AG-03', date: month(3) },
  { id: 'EN-4', employeeId: 'EMP-1064', agentId: 'AG-04', date: '2026-10-20' }, // last month: must not count
]