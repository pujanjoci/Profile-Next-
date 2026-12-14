'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Folder,
  Github,
  Heart,
  Info,
  Layers,
  Share2,
} from 'lucide-react'
import { type Project } from '@/app/data/projects'
import { getProjectSlug } from '@/app/utils/slug'

interface ProjectLightboxProps {
  projects: Project[]
  activeIndex: number | null
  favoriteTitles: Set<string>
  onClose: () => void
  onChangeIndex: (index: number) => void
  onToggleFavorite: (title: string) => void
  onShare: (project: Project) => void
}

export default function ProjectLightbox({
  projects,
  activeIndex,
  favoriteTitles,
  onClose,
  onChangeIndex,
  onToggleFavorite,
  onShare,
}: ProjectLightboxProps) {
  const [infoOpen, setInfoOpen] = useState(true)

  useEffect(() => {
    if (activeIndex === null) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % projects.length)
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + projects.length) % projects.length)
      }
      if (e.key.toLowerCase() === 'i') {
        setInfoOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, onChangeIndex, onClose, projects.length])

  if (activeIndex === null) return null
  const project = projects[activeIndex]
  if (!project) return null

  const slug = getProjectSlug(project)
  const isDesign = project.category === 'Designs'
  const isFavorite = favoriteTitles.has(project.title)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[100] bg-black text-white flex flex-col"
    >
      {/* Google Photos Top Action Bar */}
      <header className="h-16 px-3 sm:px-5 flex items-center justify-between gap-3 bg-gradient-to-b from-black/90 to-transparent shrink-0 z-20">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to projects"
            className="h-10 w-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-medium truncate">
              {project.title}
            </p>
            <p className="text-xs text-neutral-400">
              {activeIndex + 1} of {projects.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onShare(project)}
            aria-label="Share project"
            title="Copy link"
            className="h-10 w-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Share2 size={18} />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live`}
              title="Open live site"
              className="h-10 w-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <ExternalLink size={18} />
            </a>
          )}

          <button
            type="button"
            onClick={() => onToggleFavorite(project.title)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            title={isFavorite ? 'Favorited' : 'Favorite'}
            className="h-10 w-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Heart
              size={18}
              className={isFavorite ? 'text-rose-500 fill-rose-500' : 'text-white'}
            />
          </button>

          <button
            type="button"
            onClick={() => setInfoOpen((prev) => !prev)}
            aria-label="Toggle info panel"
            title="Info (i)"
            className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              infoOpen ? 'bg-white/20 text-[#C2E7FF]' : 'hover:bg-white/10 text-white'
            }`}
          >
            <Info size={18} />
          </button>
        </div>
      </header>

      {/* Main Content Split */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Media Stage */}
        <div
          onClick={onClose}
          className="relative flex-1 min-h-0 flex items-center justify-center p-4 sm:p-8 select-none"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChangeIndex((activeIndex - 1 + projects.length) % projects.length)
            }}
            aria-label="Previous project"
            className="absolute left-2 sm:left-5 z-20 h-11 w-11 rounded-full bg-neutral-900/75 hover:bg-neutral-800 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full max-w-5xl max-h-[75vh] lg:max-h-[82vh]"
          >
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 1024px) 95vw, 72vw"
              quality={80}
              priority
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChangeIndex((activeIndex + 1) % projects.length)
            }}
            aria-label="Next project"
            className="absolute right-2 sm:right-5 z-20 h-11 w-11 rounded-full bg-neutral-900/75 hover:bg-neutral-800 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>

          {!infoOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-neutral-900/85 border border-white/15 backdrop-blur-md flex items-center gap-3 text-xs"
            >
              <span className="text-neutral-300">{project.category}</span>
              <Link
                href={`/projects/${slug}`}
                className="font-medium text-[#C2E7FF] hover:underline inline-flex items-center gap-1"
              >
                <span>Case study</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          )}
        </div>

        {/* Google Photos Info Drawer */}
        {infoOpen && (
          <aside className="w-full lg:w-[340px] shrink-0 bg-white dark:bg-[#1E1F20] text-neutral-900 dark:text-neutral-100 border-t lg:border-t-0 lg:border-l border-neutral-200 dark:border-neutral-800 p-5 overflow-y-auto max-h-[42vh] lg:max-h-none flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-medium text-[#0B57D0] dark:text-[#A8C7FA]">
                    {project.category}
                  </span>
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Details
                </p>

                <div className="flex items-start gap-3 text-sm">
                  <Folder size={17} className="text-neutral-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-neutral-100">
                      {project.category}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Album collection
                    </p>
                  </div>
                </div>

                {project.updatedAt && (
                  <div className="flex items-start gap-3 text-sm">
                    <Calendar size={17} className="text-neutral-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-neutral-100">
                        {project.updatedAt}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Last updated
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 text-sm">
                  <Layers size={17} className="text-neutral-500 mt-0.5 shrink-0" />
                  <div className="space-y-2">
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Built with
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-full bg-[#F0F4F9] dark:bg-neutral-800 text-xs text-neutral-800 dark:text-neutral-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <Link
                href={`/projects/${slug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0B57D0] hover:bg-[#0842A0] dark:bg-[#A8C7FA] dark:hover:bg-[#8AB4F8] text-white dark:text-[#041E49] text-sm font-medium transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowUpRight size={15} />
              </Link>

              <div className="grid grid-cols-2 gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors ${
                      isDesign || !project.repoUrl ? 'col-span-2' : ''
                    }`}
                  >
                    <ExternalLink size={13} />
                    <span>{isDesign ? 'Open Drive' : 'Live Demo'}</span>
                  </a>
                )}

                {!isDesign && project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <Github size={13} />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
