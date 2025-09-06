export type ExperienceLevel = 'Fresher' | 'Junior' | 'Mid' | 'Senior'

export interface Profile {
  name?: string
  email?: string
  phone?: string
  education?: string
  experienceLevel?: ExperienceLevel
  preferredRoles?: string[]
  skills: string[]
}

export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary?: string
  experienceLevel: ExperienceLevel
  remote: 'Remote' | 'Onsite' | 'Hybrid'
  skillsRequired: string[]
  description: string
  applyUrl?: string
}
