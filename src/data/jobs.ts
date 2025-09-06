import type { Job } from '../types'

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Frontend Engineer (React)',
    company: 'PixelPeak Labs',
    location: 'Bengaluru, IN',
    salary: '₹10–18 LPA',
    experienceLevel: 'Junior',
    remote: 'Hybrid',
    skillsRequired: ['JavaScript','React','CSS','HTML','Tailwind','REST','Git','Jest'],
    description: 'Build responsive UI with React and Tailwind.',
    applyUrl: '#'
  },
  {
    id: '2',
    title: 'Full-Stack Developer (React + Node)',
    company: 'NimbusWorks',
    location: 'Pune, IN',
    salary: '₹12–20 LPA',
    experienceLevel: 'Mid',
    remote: 'Remote',
    skillsRequired: ['React','Node.js','Express','MongoDB','REST','Git','CI/CD'],
    description: 'End-to-end feature ownership.',
    applyUrl: '#'
  },
  {
    id: '3',
    title: 'SDE-1 (Frontend)',
    company: 'ShopSwift',
    location: 'Hyderabad, IN',
    salary: '₹9–16 LPA',
    experienceLevel: 'Fresher',
    remote: 'Onsite',
    skillsRequired: ['JavaScript','React','HTML','CSS','Data Structures','Algorithms'],
    description: 'Work with senior engineers to ship features.',
    applyUrl: '#'
  },
  {
    id: '4',
    title: 'React Native Engineer',
    company: 'MobiNest',
    location: 'Remote',
    salary: '₹14–24 LPA',
    experienceLevel: 'Mid',
    remote: 'Remote',
    skillsRequired: ['React','JavaScript','Redux','REST','Git'],
    description: 'Build mobile apps with React Native.',
    applyUrl: '#'
  }
]
