// Mock agent performance for the Employee dashboard. Row: [agent, office, enrolments, conversion]. Replace with API data later.
// export const AGENT_PERF_HEAD = ['Agent', 'Office', 'Enrolments', 'Conversion', 'Performance']
// export const TOP_AGENTS = [
//   ['Asha Verma', 'Delhi', '18', '42%'],
//   ['Meera Nair', 'Pune', '15', '39%'],
//   ['Riya Kapoor', 'Mumbai', '13', '36%'],
// ]
// export const WORST_AGENTS = [
//   ['Dev Malhotra', 'Delhi', '3', '9%'],
//   ['Simran Kaur', 'Noida', '2', '7%'],
//   ['Kabir Anand', 'Jaipur', '1', '4%'],
// ]

// Mock agent performance for the Employee dashboard. Row: [agent, office, enrolments]. Replace with API data later.
export const AGENT_GROUPS = [
  { title: 'Top Performing Agents', metric: 'enrolments', rows: [
    ['Asha Verma', 'Delhi', '18'], ['Meera Nair', 'Pune', '15'], ['Riya Kapoor', 'Mumbai', '13'],
    ['Rohit Bansal', 'Noida', '12'], ['Tanvi Shah', 'Mumbai', '11'] ] },
  { title: 'Worst Performing Agents', metric: 'enrolments', tone: 'low', rows: [
    ['Kabir Anand', 'Jaipur', '1'], ['Simran Kaur', 'Noida', '2'], ['Dev Malhotra', 'Delhi', '3'],
    ['Nikhil Rao', 'Pune', '3'], ['Pranav Joshi', 'Delhi', '4'] ] },
]

export const EMPLOYEE_GROUPS = [
  { title: 'Top Performing Employees', metric: 'tasks done', rows: [
    ['Karan Mehta', 'Delhi · Operations', '48'], ['Rohan Das', 'Mumbai · Operations', '44'],
    ['Vikram Joshi', 'Pune · Verification', '41'], ['Arjun Sethi', 'Delhi · Applications', '38'],
    ['Sanjay Gill', 'Mumbai · Verification', '35'] ] },
  { title: 'Worst Performing Employees', metric: 'tasks done', tone: 'low', rows: [
    ['Nitin Verma', 'Noida · Operations', '6'], ['Pooja Rawat', 'Jaipur · Verification', '9'],
    ['Amit Saini', 'Delhi · Applications', '11'], ['Kiran Patel', 'Mumbai · Operations', '12'],
    ['Rekha Menon', 'Pune · Applications', '14'] ] },
]