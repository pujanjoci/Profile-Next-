import projectsData from './projects.json'

export type Category = 'Web Apps' | 'Games' | 'UI/UX' | 'Designs' | 'Company Websites'

export type Project = {
  title: string
  description: string
  tech: string[]
  liveUrl: string
  repoUrl: string
  image: string
  color: string
  glowColor: string
  category: Category
  updatedAt?: string
}

export const categoryLabel: Record<Category, string> = {
  'Company Websites': 'Website Design',
  'Web Apps': 'Web App',
  Games: 'Web Game',
  'UI/UX': 'UI/UX Design',
  Designs: 'Graphic Design',
}

export const projects = projectsData as Project[]
