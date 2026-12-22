// Dummy data for the UniProg results page. Replace with API data later.
// University: { id, name, country, flag, logo, ranks, tags, programs }
// Program:    { id, name, status, intakes, months, currency, tuition, fee }

export const DEMO_STUDENTS = ['Rahul Sharma', 'Priya Nair', 'Aman Gupta', 'Sneha Iyer', 'Vikram Singh']
export const EDUCATION_LEVELS = [
  { key: 'tenth', label: '10th' },
  { key: 'twelfth', label: '12th' },
  { key: 'ug', label: 'Undergraduate (UG)' },
  { key: 'pg', label: 'Post-Graduate (PG)' },
]
export const LANGUAGE_PROFICIENCY = ["I don't have this", 'IELTS', 'TOEFL', 'PTE', 'DET', 'I will provide this later']
export const TUITION_MAX = 100000
export const TUITION_STEP = 1000
export const SORT_OPTIONS = ['Featured', 'Tuition: Low to High', 'Tuition: High to Low', 'Ranking']

export const TAGS = {
  scholarship: { label: 'Scholarship Available', cls: 'sch' },
  fastOffer: { label: 'Faster Offer TAT', cls: 'fast' },
  englishWaiver: { label: 'English Proficiency Exam Waiver', cls: 'eng' },
  coop: { label: 'Co-op & Built-in Internships', cls: 'coop' },
}

const P = (id, name, intakes, months, tuition, fee = 0, currency = 'GBP', status = 'Open') =>
  ({ id, name, intakes, months, tuition, fee, currency, status })

export const UNIVERSITIES = [
  {
    id: 'U1', name: '(OXFORD INTERNATIONAL EDUCATION GROUP) University of Kent International College',
    country: 'United Kingdom', flag: '🇬🇧', logo: 'Kent',
    ranks: ['#417 Webometrics · World'], tags: ['scholarship', 'fastOffer', 'englishWaiver'],
    programs: [
      P('U1P1', 'International Year One Business and Management - BSc (Hons)', ['Jan', 'Sep', 'Apr'], 12, 13395),
      P('U1P2', 'International Year One in Business', ['Jan', 'Sep'], 36, 18595),
      P('U1P3', 'International Year One in Computing', ['Sep'], 12, 13395),
      P('U1P4', 'International Year One in Law', ['Jan', 'Sep'], 12, 13395),
    ],
  },
  {
    id: 'U2', name: '(OXFORD INTERNATIONAL EDUCATION GROUP) International College Dundee',
    country: 'United Kingdom', flag: '🇬🇧', logo: 'ICD',
    ranks: ['#33 US News', '#428 QS World'], tags: ['fastOffer', 'englishWaiver'],
    programs: [
      P('U2P1', 'International Year One in Engineering', ['Jan', 'May', 'Sep'], 12, 14250),
      P('U2P2', 'Pre-Masters in Business', ['Jan', 'Sep'], 9, 12900, 50),
    ],
  },
  {
    id: 'U3', name: 'University of Manchester', country: 'United Kingdom', flag: '🇬🇧', logo: 'UoM',
    ranks: ['#35 QS World'], tags: ['scholarship'],
    programs: [
      P('U3P1', 'MSc Computer Science', ['Sep'], 12, 33000, 75),
      P('U3P2', 'MSc Data Science', ['Sep'], 12, 32000, 75),
      P('U3P3', 'MBA', ['Sep', 'Jan'], 12, 41000, 100),
    ],
  },
  {
    id: 'U4', name: 'University of Leeds', country: 'United Kingdom', flag: '🇬🇧', logo: 'UoL',
    ranks: ['#75 QS World'], tags: ['scholarship', 'englishWaiver'],
    programs: [
      P('U4P1', 'MSc Data Science and Analytics', ['Sep'], 12, 30500, 60),
      P('U4P2', 'MSc International Business', ['Sep', 'Jan'], 12, 28500, 60),
    ],
  },
  {
    id: 'U5', name: 'Monash University', country: 'Australia', flag: '🇦🇺', logo: 'MON',
    ranks: ['#37 QS World'], tags: ['scholarship', 'coop'],
    programs: [
      P('U5P1', 'Master of Business Analytics', ['Feb', 'Jul'], 24, 48000, 125, 'AUD'),
      P('U5P2', 'Master of Information Technology', ['Feb', 'Jul'], 24, 46500, 125, 'AUD'),
    ],
  },
  {
    id: 'U6', name: 'University of Toronto', country: 'Canada', flag: '🇨🇦', logo: 'UofT',
    ranks: ['#25 QS World'], tags: ['coop'],
    programs: [
      P('U6P1', 'Master of Engineering - Mechanical', ['Sep', 'Jan'], 16, 62000, 120, 'CAD'),
      P('U6P2', 'Master of Science in Applied Computing', ['Sep'], 12, 59000, 120, 'CAD', 'Closed'),
    ],
  },
  {
    id: 'U7', name: 'Technical University of Munich', country: 'Germany', flag: '🇩🇪', logo: 'TUM',
    ranks: ['#28 QS World'], tags: ['fastOffer', 'englishWaiver'],
    programs: [
      P('U7P1', 'MSc Management and Technology', ['Oct', 'Apr'], 24, 3000, 0, 'EUR'),
      P('U7P2', 'MSc Informatics', ['Oct'], 24, 3000, 0, 'EUR'),
    ],
  },
  {
    id: 'U8', name: 'Northeastern University', country: 'United States', flag: '🇺🇸', logo: 'NEU',
    ranks: ['#44 US News'], tags: ['scholarship', 'coop'],
    programs: [
      P('U8P1', 'MS in Data Analytics Engineering', ['Jan', 'May', 'Sep'], 24, 43500, 100, 'USD'),
      P('U8P2', 'MS in Computer Science', ['Jan', 'Sep'], 24, 42800, 100, 'USD'),
    ],
  },
]