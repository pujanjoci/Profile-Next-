'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  ExternalLink,
  FolderOpen,
  Grid2X2,
  Heart,
  Image as ImageIcon,
  LayoutGrid,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { projects, type Category, type Project } from '@/app/data/projects'
import { getProjectSlug } from '@/app/utils/slug'
import ProjectLightbox from './ProjectLightbox'

type NavFilter = 'all' | 'albums' | 'favorites' | Category

const CATEGORY_ORDER: Category[] = [
  'Company Websites',
  'Web Apps',
  'UI/UX',
  'Games',
  'Designs',
]

const MEMORY_TITLES = [
  'Windows 11 Simulation',
  'Archio Designs',
  'Imposter Game',
  'Novel Editor',
  'White Zebra Consulting',
  'Modern E-Commerce',
]

export default function GooglePhotosProjects() {
  const [activeFilter, setActiveFilter] = useState<NavFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [density, setDensity] = useState<'cozy' | 'compact'>('cozy')
  const [favoriteTitles, setFavoriteTitles] = useState<Set<string>>(() => new Set())
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
    }, 2200)
  }, [])

  const toggleFavorite = useCallback((title: string) => {
    setFavoriteTitles((prev) => {
      const next = new Set(prev)
      if (next.has(title)) {
        next.delete(title)
      } else {
        next.add(title)
      }
      return next
    })
  }, [])

  const handleShare = useCallback(
    (project: Project) => {
      const url = `${window.location.origin}/projects/${getProjectSlug(project)}`
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).catch(() => {})
      }
      showToast(`Copied link for ${project.title}`)
    },
    [showToast]
  )

  const memories = useMemo(() => {
    return MEMORY_TITLES.map((title) =>
      projects.find((p) => p.title === title)
    ).filter((p): p is Project => Boolean(p))
  }, [])

  const albums = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: projects.filter((p) => p.category === category),
    }))
  }, [])

  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return projects.filter((project) => {
      if (activeFilter === 'favorites' && !favoriteTitles.has(project.title)) {
        return false
      }
      if (
        activeFilter !== 'all' &&
        activeFilter !== 'albums' &&
        activeFilter !== 'favorites' &&
        project.category !== activeFilter
      ) {
        return false
      }

      if (!query) return true
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.tech.some((t) => t.toLowerCase().includes(query))
      )
    })
  }, [activeFilter, favoriteTitles, searchQuery])

  const groupedStreams = useMemo(() => {
    if (activeFilter !== 'all' || searchQuery.trim().length > 0) {
      return [
        {
          label:
            activeFilter === 'favorites'
              ? 'Favorites'
              : activeFilter === 'all'
                ? 'Search results'
                : activeFilter,
          items: filteredProjects,
        },
      ]
    }

    return CATEGORY_ORDER.map((category) => ({
      label: category,
      items: filteredProjects.filter((p) => p.category === category),
    })).filter((group) => group.items.length > 0)
  }, [activeFilter, filteredProjects, searchQuery])

  const lightboxList = activeFilter === 'albums' ? projects : filteredProjects

  const openLightboxForProject = (project: Project) => {
    const idx = lightboxList.findIndex((p) => p.title === project.title)
    if (idx >= 0) setLightboxIndex(idx)
  }

  const navPillClass = (isActive: boolean) =>
    `w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
      isActive
        ? 'bg-[#C2E7FF] text-[#001D35] dark:bg-[#004A77] dark:text-[#C2E7FF]'
        : 'text-neutral-700 dark:text-neutral-300 hover:bg-[#F0F4F9] dark:hover:bg-neutral-800/70'
    }`

  const mobileChipClass = (isActive: boolean) =>
    `px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
      isActive
        ? 'bg-[#C2E7FF] text-[#001D35] dark:bg-[#004A77] dark:text-[#C2E7FF]'
        : 'bg-[#F0F4F9] dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300'
    }`

  const gridColsClass =
    density === 'cozy'
      ? 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4'
      : 'grid-cols-2 sm:grid-cols-4 xl:grid-cols-5'

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-24 pb-20">
      {/* Top Google Photos Search & View Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-9 w-9 rounded-xl bg-[#F0F4F9] dark:bg-[#1E1F20] flex items-center justify-center">
            <ImageIcon size={18} className="text-[#0B57D0] dark:text-[#A8C7FA]" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Projects
            </h1>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {projects.length} works across web apps, sites, games &amp; design
            </p>
          </div>
        </div>

        {/* Pill Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative flex items-center rounded-full bg-[#F0F4F9] dark:bg-[#1E1F20] border border-transparent focus-within:border-[#0B57D0] dark:focus-within:border-[#A8C7FA] focus-within:bg-white dark:focus-within:bg-neutral-900 transition-all shadow-xs">
            <Search
              size={18}
              className="absolute left-4 text-neutral-500 dark:text-neutral-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                if (activeFilter === 'albums') setActiveFilter('all')
              }}
              placeholder="Search your projects, stack, or category..."
              aria-label="Search projects"
              className="w-full bg-transparent py-2.5 pl-11 pr-10 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 p-1 rounded-full text-neutral-500 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Density Toggle */}
        <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
          <span className="text-xs text-neutral-500 dark:text-neutral-400 mr-1">
            {activeFilter === 'albums'
              ? `${albums.length} albums`
              : `${filteredProjects.length} items`}
          </span>

          <div className="inline-flex items-center rounded-full bg-[#F0F4F9] dark:bg-[#1E1F20] p-1">
            <button
              type="button"
              onClick={() => setDensity('cozy')}
              aria-label="Cozy grid"
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                density === 'cozy'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              <Grid2X2 size={13} />
              <span>Cozy</span>
            </button>
            <button
              type="button"
              onClick={() => setDensity('compact')}
              aria-label="Compact grid"
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                density === 'compact'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              <LayoutGrid size={13} />
              <span>Compact</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Scrollable Filter Pills */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto py-4">
        <button
          type="button"
          onClick={() => setActiveFilter('all')}
          className={mobileChipClass(activeFilter === 'all')}
        >
          All ({projects.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('albums')}
          className={mobileChipClass(activeFilter === 'albums')}
        >
          Albums ({albums.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('favorites')}
          className={mobileChipClass(activeFilter === 'favorites')}
        >
          Favorites ({favoriteTitles.size})
        </button>
        {albums.map(({ category, items }) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveFilter(category)}
            className={mobileChipClass(activeFilter === category)}
          >
            {category} ({items.length})
          </button>
        ))}
      </div>

      {/* Main 2-Column Google Photos Shell */}
      <div className="flex items-start gap-8 pt-4 lg:pt-6">
        {/* Left Navigation Rail */}
        <aside className="hidden lg:flex flex-col w-[240px] shrink-0 sticky top-24 space-y-6">
          <div className="space-y-1">
            <p className="px-4 pb-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Library
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={navPillClass(activeFilter === 'all')}
            >
              <span className="inline-flex items-center gap-3">
                <ImageIcon size={17} />
                <span>All Projects</span>
              </span>
              <span className="text-xs opacity-75">{projects.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('albums')}
              className={navPillClass(activeFilter === 'albums')}
            >
              <span className="inline-flex items-center gap-3">
                <FolderOpen size={17} />
                <span>Albums</span>
              </span>
              <span className="text-xs opacity-75">{albums.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('favorites')}
              className={navPillClass(activeFilter === 'favorites')}
            >
              <span className="inline-flex items-center gap-3">
                <Heart size={17} />
                <span>Favorites</span>
              </span>
              <span className="text-xs opacity-75">{favoriteTitles.size}</span>
            </button>
          </div>

          <div className="space-y-1 pt-2 border-t border-neutral-200 dark:border-neutral-800">
            <p className="px-4 pb-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Collections
            </p>
            {albums.map(({ category, items }) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={navPillClass(activeFilter === category)}
              >
                <span className="truncate">{category}</span>
                <span className="text-xs opacity-75 shrink-0">{items.length}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content Canvas */}
        <div className="flex-1 min-w-0 space-y-8">
          {/* Memories Highlight Strip */}
          {activeFilter === 'all' && !searchQuery.trim() && (
            <section aria-label="Featured highlights" className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-neutral-800 dark:text-neutral-200">
                <Sparkles size={15} className="text-[#0B57D0] dark:text-[#A8C7FA]" />
                <span>Highlights</span>
              </div>

              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {memories.map((project) => (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => openLightboxForProject(project)}
                    className="group relative w-36 sm:w-44 h-48 sm:h-56 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 shrink-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="180px"
                      quality={75}
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                      <span className="block text-[10px] text-white/80 truncate">
                        {project.category}
                      </span>
                      <span className="block text-sm font-semibold leading-tight line-clamp-2">
                        {project.title}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Albums View */}
          {activeFilter === 'albums' ? (
            <section aria-label="Project albums" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {albums.map(({ category, items }) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className="group text-left space-y-2.5 cursor-pointer"
                >
                  <div className="grid grid-cols-2 gap-1 aspect-[4/3] rounded-2xl overflow-hidden bg-[#F0F4F9] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 group-hover:border-[#0B57D0] dark:group-hover:border-[#A8C7FA] transition-colors">
                    {Array.from({ length: 4 }).map((_, idx) => {
                      const thumb = items[idx]
                      return (
                        <div
                          key={idx}
                          className="relative w-full h-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden"
                        >
                          {thumb && (
                            <Image
                              src={thumb.image}
                              alt={thumb.title}
                              fill
                              sizes="(max-width: 640px) 45vw, 220px"
                              quality={75}
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          )}
                        </div>
                      )
                    })}
                  </div>
                  <div className="px-1">
                    <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-[#0B57D0] dark:group-hover:text-[#A8C7FA] transition-colors">
                      {category}
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {items.length} {items.length === 1 ? 'project' : 'projects'}
                    </p>
                  </div>
                </button>
              ))}
            </section>
          ) : filteredProjects.length === 0 ? (
            <div className="py-20 text-center rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 bg-[#F0F4F9]/50 dark:bg-neutral-900/40 space-y-3 px-4">
              {activeFilter === 'favorites' ? (
                <>
                  <Heart size={28} className="mx-auto text-neutral-400" />
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    No favorite projects yet
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Click the heart on any project tile to save it to Favorites.
                  </p>
                </>
              ) : (
                <>
                  <Search size={28} className="mx-auto text-neutral-400" />
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    No projects matched &ldquo;{searchQuery}&rdquo;
                  </p>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setActiveFilter('all')
                }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-[#0B57D0] dark:bg-[#A8C7FA] text-white dark:text-[#041E49] text-xs font-medium cursor-pointer"
              >
                Show all projects
              </button>
            </div>
          ) : (
            /* Grouped Photo Stream */
            <div className="space-y-9">
              {groupedStreams.map((group) => (
                <section key={group.label} className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {group.label}
                      <span className="ml-2 text-xs font-normal text-neutral-500 dark:text-neutral-400">
                        {group.items.length}
                      </span>
                    </h2>

                    {activeFilter === 'all' &&
                      !searchQuery.trim() &&
                      CATEGORY_ORDER.includes(group.label as Category) && (
                        <button
                          type="button"
                          onClick={() => setActiveFilter(group.label as Category)}
                          className="text-xs font-medium text-[#0B57D0] dark:text-[#A8C7FA] hover:underline cursor-pointer"
                        >
                          View collection
                        </button>
                      )}
                  </div>

                  <div className={`grid ${gridColsClass} gap-1.5 sm:gap-2`}>
                    {group.items.map((project, itemIdx) => {
                      const slug = getProjectSlug(project)
                      const isFav = favoriteTitles.has(project.title)
                      const isLeadTile =
                        density === 'cozy' && itemIdx === 0 && group.items.length >= 3

                      return (
                        <div
                          key={project.title}
                          className={`group relative overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900 ${
                            isLeadTile
                              ? 'col-span-2 aspect-[16/9] sm:aspect-[16/10]'
                              : 'aspect-[4/3]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => openLightboxForProject(project)}
                            aria-label={`Open ${project.title} preview`}
                            className="relative block w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
                          >
                            <Image
                              src={project.image}
                              alt={`${project.title} preview`}
                              fill
                              sizes={
                                isLeadTile
                                  ? '(max-width: 640px) 100vw, 520px'
                                  : '(max-width: 640px) 50vw, 280px'
                              }
                              quality={75}
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/35 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200" />
                          </button>

                          {/* Top Floating Controls */}
                          <div className="absolute top-2 inset-x-2 flex items-center justify-between opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                            <button
                              type="button"
                              onClick={() => toggleFavorite(project.title)}
                              aria-label={
                                isFav
                                  ? `Unfavorite ${project.title}`
                                  : `Favorite ${project.title}`
                              }
                              className="pointer-events-auto h-7 w-7 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer transition-colors"
                            >
                              <Heart
                                size={13}
                                className={isFav ? 'text-rose-500 fill-rose-500' : ''}
                              />
                            </button>

                            <div className="pointer-events-auto flex items-center gap-1">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Open ${project.title} live`}
                                  title="Open live"
                                  className="h-7 w-7 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                                >
                                  <ExternalLink size={12} />
                                </a>
                              )}
                              <Link
                                href={`/projects/${slug}`}
                                aria-label={`Read ${project.title} case study`}
                                title="Case study"
                                className="h-7 w-7 rounded-full bg-black/55 hover:bg-[#0B57D0] text-white flex items-center justify-center transition-colors"
                              >
                                <ArrowUpRight size={13} />
                              </Link>
                            </div>
                          </div>

                          {/* Bottom Title Caption */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 sm:p-3 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                            <p className="text-xs sm:text-sm font-medium leading-tight truncate">
                              {project.title}
                            </p>
                            <p className="text-[10px] text-white/75 truncate mt-0.5">
                              {project.tech.slice(0, 3).join(' · ')}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProjectLightbox
        projects={lightboxList}
        activeIndex={lightboxIndex}
        favoriteTitles={favoriteTitles}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
        onToggleFavorite={toggleFavorite}
        onShare={handleShare}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  )
}
