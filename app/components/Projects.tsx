'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { projects, type Project } from '../data/projects'
import ProjectBentoGrid from './ProjectBentoGrid'

// Each curated 5-project set keeps the exact [2 left | 1 large center | 2 right] Bento layout
const SELECTED_WORK_SETS: readonly (readonly string[])[] = [
  [
    'Archio Designs',
    'Modern E-Commerce',
    'Windows 11 Simulation',
    'Imposter Game',
    'Novel Editor',
  ],
  [
    'White Zebra Consulting',
    'Developer Blog',
    'Archio Designs',
    'The Grand',
    'Digital Wedding Invitation',
  ],
  [
    'Professional Edge Global',
    'SewaYatra',
    'Modern E-Commerce',
    'Everest Claims',
    'Clothes Selling Site',
  ],
  [
    'SSuresh & Associates',
    'Novel Editor',
    'Imposter Game',
    'House Locator',
    'Personal Blog-Site',
  ],
  [
    'School Website Template',
    'Windows 11 Simulation',
    'White Zebra Consulting',
    'Sudoku Game',
    'Graphic Designs Projects',
  ],
]

const emptySubscribe = () => () => {}
let cachedRotationIndex: number | null = null

function getClientRotationIndex(): number {
  if (cachedRotationIndex !== null) return cachedRotationIndex
  try {
    const storageKey = 'selected-works-rotation-v1'
    const raw = window.localStorage.getItem(storageKey)
    const prev = raw !== null ? Number.parseInt(raw, 10) : -1
    const next = Number.isFinite(prev) ? (prev + 1) % SELECTED_WORK_SETS.length : 0
    window.localStorage.setItem(storageKey, String(next))
    cachedRotationIndex = next
    return next
  } catch {
    cachedRotationIndex = 0
    return 0
  }
}

export default function Projects({ id = 'projects' }: { id?: string }) {
  const rotationIndex = useSyncExternalStore(
    emptySubscribe,
    getClientRotationIndex,
    () => 0
  )

  const selectedProjects = useMemo(() => {
    const titles = SELECTED_WORK_SETS[rotationIndex] ?? SELECTED_WORK_SETS[0]
    return titles
      .map((title) => projects.find((p) => p.title === title))
      .filter((p): p is Project => Boolean(p))
  }, [rotationIndex])

  return (
    <section
      id={id}
      className="editorial-surface relative w-full py-24 md:py-32 border-t border-[var(--ed-border)] transition-colors duration-300"
    >
      <div className="editorial-container">
        <h2 className="type-heading text-[var(--ed-text)] mb-10 md:mb-12">
          Selected Works
        </h2>

        <ProjectBentoGrid items={selectedProjects} headingLevel="h3" />

        <div className="mt-10 pt-6 border-t border-[var(--ed-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[var(--ed-muted)]">
            You can view all the projects I&apos;ve worked on by going to the{' '}
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-semibold text-purple-500 hover:text-purple-600 dark:hover:text-purple-400 underline underline-offset-4 transition-colors"
            >
              <span>projects page</span>
              <ArrowRight size={15} />
            </Link>
          </p>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 border border-[var(--ed-border-strong)] bg-[var(--ed-bg)] text-xs font-mono uppercase tracking-[0.16em] text-[var(--ed-text)] hover:border-purple-500 hover:text-purple-500 transition-colors"
          >
            <span>View All {projects.length} Projects</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
