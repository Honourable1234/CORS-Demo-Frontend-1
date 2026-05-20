import axios from 'axios'

const BASE = 'https://cors-dashboard-backend.onrender.com/api'

const COURSES = [
  'Mathematics',
  'English Language',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Economics',
  'Geography',
  'History',
  'Further Mathematics',
]

const STUDENTS = [
  { name: 'Adebayo Okafor',    matric: 'CSC/2021/001' },
  { name: 'Chidinma Eze',      matric: 'CSC/2021/002' },
  { name: 'Emeka Nwosu',       matric: 'CSC/2021/003' },
  { name: 'Fatima Abdullahi',  matric: 'CSC/2021/004' },
  { name: 'Gbenga Adeyemi',    matric: 'CSC/2021/005' },
  { name: 'Halima Bello',      matric: 'CSC/2021/006' },
  { name: 'Ibrahim Musa',      matric: 'CSC/2021/007' },
  { name: 'Joke Afolabi',      matric: 'CSC/2021/008' },
  { name: 'Kelechi Obi',       matric: 'CSC/2021/009' },
  { name: 'Lawal Suleiman',    matric: 'CSC/2021/010' },
  { name: 'Maryam Garba',      matric: 'CSC/2021/011' },
  { name: 'Nnamdi Chukwu',     matric: 'CSC/2021/012' },
  { name: 'Onyeka Igwe',       matric: 'CSC/2021/013' },
  { name: 'Precious Okeke',    matric: 'CSC/2021/014' },
  { name: 'Quadri Salawu',     matric: 'CSC/2021/015' },
  { name: 'Rachael Taiwo',     matric: 'CSC/2021/016' },
  { name: 'Samuel Okonkwo',    matric: 'CSC/2021/017' },
  { name: 'Tolu Adewale',      matric: 'CSC/2021/018' },
  { name: 'Uche Obiora',       matric: 'CSC/2021/019' },
  { name: 'Vivian Nzekwe',     matric: 'CSC/2021/020' },
]

// Scores per student per course — spread across all grade bands
const SCORES = [
  [72, 68, 55, 80, 63, 74, 58, 70, 66, 71],  // Adebayo   — mostly A/B
  [85, 90, 88, 92, 78, 83, 87, 91, 76, 84],  // Chidinma  — excellent
  [45, 38, 50, 42, 35, 47, 40, 33, 48, 44],  // Emeka     — D/E/F range
  [60, 65, 70, 58, 72, 63, 68, 55, 74, 61],  // Fatima    — B/C range
  [30, 25, 38, 28, 35, 22, 32, 40, 27, 36],  // Gbenga    — mostly F
  [78, 82, 75, 88, 70, 79, 85, 73, 81, 76],  // Halima    — A range
  [50, 55, 48, 52, 60, 46, 58, 53, 45, 57],  // Ibrahim   — C/D range
  [92, 95, 89, 97, 91, 94, 88, 96, 90, 93],  // Joke      — top scorer
  [40, 44, 42, 38, 46, 41, 43, 39, 47, 40],  // Kelechi   — E/F borderline
  [65, 70, 68, 62, 74, 66, 71, 63, 69, 72],  // Lawal     — B range
  [55, 58, 52, 60, 48, 56, 53, 61, 50, 57],  // Maryam    — C range
  [20, 35, 28, 15, 32, 24, 30, 18, 38, 22],  // Nnamdi    — failing
  [75, 80, 72, 85, 68, 77, 82, 70, 79, 74],  // Onyeka    — A range
  [48, 52, 45, 55, 42, 50, 47, 58, 44, 51],  // Precious  — C/D range
  [63, 68, 60, 72, 55, 65, 70, 58, 66, 61],  // Quadri    — B/C range
  [88, 85, 91, 79, 93, 87, 82, 90, 86, 89],  // Rachael   — excellent
  [35, 42, 38, 46, 30, 40, 44, 33, 48, 37],  // Samuel    — E/F range
  [70, 75, 68, 80, 65, 72, 77, 63, 74, 71],  // Tolu      — A range
  [58, 62, 55, 65, 50, 60, 53, 68, 48, 56],  // Uche      — B/C range
  [82, 78, 86, 74, 90, 80, 76, 88, 72, 84],  // Vivian    — A range
]

async function seed() {
  let created = 0
  let skipped = 0

  for (let i = 0; i < STUDENTS.length; i++) {
    const { name, matric } = STUDENTS[i]
    const courses = COURSES.map((course_name, j) => ({
      course_name,
      score: SCORES[i][j],
    }))

    try {
      await axios.post(`${BASE}/students`, {
        name,
        matric_number: matric,
        courses,
      })
      console.log(`✓ ${name}`)
      created++
    } catch (err) {
      const msg = err?.response?.data?.error ?? err.message
      if (msg?.includes('already exists')) {
        console.log(`— ${name} (already exists, skipped)`)
        skipped++
      } else {
        console.error(`✗ ${name}: ${msg}`)
      }
    }
  }

  console.log(`\nDone — ${created} created, ${skipped} skipped.`)
}

seed()
