import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = {
  ...pageMeta.projects,
  title: {
    default: 'Web Design & Development Projects',
    template: '%s | Pujan Joshi',
  },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}
