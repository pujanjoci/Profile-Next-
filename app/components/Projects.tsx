'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  LayoutGrid,
  List,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { projects, type Project } from '../data/projects'
import { getProjectSlug } from '../utils/slug'
import ProjectBentoGrid from './ProjectBentoGrid'

const CATEGORIES = [
  'All',
  'Company Websites',
  'Web Apps',
  'Games',
  'UI/UX',
  'Designs',
] as const

type Category = (typeof CATEGORIES)[number]

// 5 curated works forming one symmetrical [2 left | 1 large center | 2 right] showcase band
const FEATURED_TITLES = [
  'Archio Designs',
  'Modern E-Commerce',
  'Windows 11 Simulation',
  'Imposter Game',
  'Novel Editor',
]

export default function Projects({ id = 'projects' }: { id?: string }) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')
  const [directoryView, setDirectoryView] = useState<'grid' | 'index'>('grid')

  const featuredProjects = useMemo(() => {
    return FEATURED_TITLES.map((title) =>
      projects.find((p) => p.title === title)
    ).filter((p): p is Project => Boolean(p))
  }, [])

  const categoryCounts = useMemo(() => {
    return CATEGORIES.reduce(
      (acc, cat) => {
        acc[cat] =
          cat === 'All'
            ? projects.length
            : projects.filter((p) => p.category === cat).length
        return acc
      },
      {} as Record<Category, number>
    )
  }, [])

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects
    return projects.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section
      id={id}
      className="editorial-surface relative w-full py-24 md:py-32 border-t border-[var(--ed-border)] transition-colors duration-300"
    >
      <div className="editorial-container">
        <h2 className="type-heading text-[var(--ed-text)] mb-10 md:mb-12">
          Selected Works
        </h2>

        {/* 6-Project Alternating Bento Layout */}
        <ProjectBentoGrid items={featuredProjects} headingLevel="h3" />

        {/* Complete Project Directory */}
        <div className="mt-28 md:mt-36 pt-20 border-t-2 border-[var(--ed-border-strong)]">
          <h2 className="type-heading text-[var(--ed-text)] mb-8 md:mb-10">
            All Projects
          </h2>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[var(--ed-border)]">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Project categories"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer border ${
                      isActive
                        ? 'border-purple-500 bg-purple-500 text-white font-semibold'
                        : 'border-[var(--ed-border)] bg-[var(--ed-bg)] text-[var(--ed-muted)] hover:text-[var(--ed-text)] hover:border-[var(--ed-border-strong)]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`ml-2 text-[10px] ${
                        isActive ? 'text-white/90' : 'text-[var(--ed-subtle)]'
                      }`}
                    >
                      [{String(categoryCounts[category]).padStart(2, '0')}]
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--ed-muted)]">
                Showing{' '}
                <span className="text-[var(--ed-text)] font-bold">
                  {String(filteredProjects.length).padStart(2, '0')}
                </span>{' '}
                / {String(projects.length).padStart(2, '0')} Entries
              </div>

              <div className="inline-flex items-center border border-[var(--ed-border-strong)] bg-[var(--ed-bg)] p-1">
                <button
                  type="button"
                  onClick={() => setDirectoryView('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    directoryView === 'grid'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'text-[var(--ed-muted)] hover:text-[var(--ed-text)]'
                  }`}
                  aria-label="Grid view"
                >
                  <LayoutGrid size={13} />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDirectoryView('index')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    directoryView === 'index'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'text-[var(--ed-muted)] hover:text-[var(--ed-text)]'
                  }`}
                  aria-label="Index list view"
                >
                  <List size={13} />
                  <span>Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* Directory Content: Smooth Transitions between Categories & Views */}
          <AnimatePresence mode="wait">
            {directoryView === 'grid' ? (
              <motion.div
                key={`grid-${selectedCategory}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectBentoGrid items={filteredProjects} headingLevel="h3" />
              </motion.div>
            ) : (
              /* Compact Editorial Index Table View */
              <motion.div
                key={`index-${selectedCategory}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="divide-y divide-[var(--ed-border)] border-t border-b border-[var(--ed-border)]"
              >
                {filteredProjects.map((project, idx) => {
                  const slug = getProjectSlug(project)
                  const isDesign = project.category === 'Designs'
                  return (
                    <div
                      key={project.title}
                      className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[var(--ed-bg)] transition-colors px-3 -mx-3"
                    >
                      <div className="md:col-span-1 text-xs font-mono text-[var(--ed-muted)]">
                        {String(idx + 1).padStart(2, '0')}
                      </div>

                      <div className="md:col-span-4 flex items-center gap-4">
                        <div className="relative h-12 w-20 shrink-0 overflow-hidden border border-[var(--ed-border)] bg-[var(--ed-bg)] hidden sm:block">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="80px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/projects/${slug}`}
                            className="font-display font-bold text-base text-[var(--ed-text)] group-hover:text-purple-500 transition-colors"
                          >
                            {project.title}
                          </Link>
                          <p className="text-xs text-[var(--ed-muted)] line-clamp-1 md:hidden mt-0.5">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="md:col-span-2 text-xs font-mono uppercase tracking-wider text-purple-500">
                        {project.category}
                      </div>

                      <div className="md:col-span-3 hidden md:flex flex-wrap gap-1">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 text-[10px] font-mono border border-[var(--ed-border)] text-[var(--ed-muted)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="md:col-span-2 flex items-center justify-start md:justify-end gap-4 text-xs font-mono uppercase tracking-wider">
                        <Link
                          href={`/projects/${slug}`}
                          className="text-[var(--ed-text)] hover:text-purple-500 font-semibold inline-flex items-center gap-1"
                        >
                          <span>Study</span>
                          <ArrowUpRight size={12} />
                        </Link>
                        {!isDesign && project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--ed-muted)] hover:text-[var(--ed-text)]"
                            title="GitHub Repository"
                          >
                            <Github size={14} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-500 font-semibold inline-flex items-center gap-1 hover:underline"
                          >
                            <span>Live</span>
                            <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Archive & GitHub CTA */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-[var(--ed-border)]">
            <p className="text-sm text-[var(--ed-muted)]">
              Looking for additional open-source repositories, experiments, or source code?
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white text-xs font-mono uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <span>Dedicated Projects Directory</span>
                <ArrowUpRight size={14} />
              </Link>
              <a
                href="https://github.com/pujanjoci"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--ed-border-strong)] bg-[var(--ed-bg)] text-xs font-mono uppercase tracking-[0.18em] text-[var(--ed-text)] hover:border-purple-500 hover:text-purple-500 transition-colors"
              >
                <Github size={14} />
                <span>GitHub (@pujanjoci)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
