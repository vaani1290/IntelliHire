import type { Job } from '../types'

export const ALL_SKILLS = [
  'JavaScript','TypeScript','React','Next.js','Node.js','Express','HTML','CSS','Tailwind',
  'Redux','REST','GraphQL','SQL','MongoDB','Python','Django','Flask','Java','Spring Boot',
  'AWS','Docker','Git','Jest','Cypress','Data Structures','Algorithms','System Design','Machine Learning'
]

export function extractSkillsFromText(text: string) {
  if (!text) return []
  const t = text.toLowerCase()
  const found = ALL_SKILLS.filter(sk => t.includes(sk.toLowerCase()))
  return Array.from(new Set(found)).sort()
}

export function percentMatch(resumeSkills: string[], jobSkills: string[]) {
  if (!jobSkills.length) return 0
  const rs = new Set(resumeSkills.map(s => s.toLowerCase()))
  const overlap = jobSkills.filter(s => rs.has(s.toLowerCase()))
  return Math.round((overlap.length / jobSkills.length) * 100)
}

export function matchedKeywords(resumeSkills: string[], jobSkills: string[]) {
  const rs = new Set(resumeSkills.map(s => s.toLowerCase()))
  return jobSkills.filter(s => rs.has(s.toLowerCase()))
}

export function generateInterviewQs(job: Job, userSkills: string[], count = 12) {
  const qs: string[] = []
  const core = job.skillsRequired.slice(0, 6)

  qs.push(`Walk me through a recent project relevant to ${job.title}. What was your role and impact?`)
  qs.push(`How would you design a small feature for ${job.title} at ${job.company}?`)

  core.forEach(skill => {
    qs.push(`Explain best practices and common pitfalls in ${skill}.`)
  })

  if (job.title.toLowerCase().includes('frontend') || userSkills.some(s => s.toLowerCase() === 'react')) {
    qs.push('Explain how React rendering works and how to optimize re-renders.')
    qs.push('How do you improve web performance (bundle size, caching, lazy-loading)?')
    qs.push('How do you ensure accessibility in your UI?')
  }

  qs.push('Behavioral: Tell me about a time you worked under tight deadlines. What did you do?')
  return qs.slice(0, count)
}
