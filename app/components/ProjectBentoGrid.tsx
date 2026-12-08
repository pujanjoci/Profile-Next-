'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { type Project } from '../data/projects'
import { getProjectSlug } from '../utils/slug'
import { EditorialReveal } from './editorial/EditorialMotion'

interface ProjectBentoGridProps {
  items: Project[]
  headingLevel?: 'h2' | 'h3'
}

export default function ProjectBentoGrid({
  items,
  headingLevel = 'h3',
}: ProjectBentoGridProps) {
  // Split into compact 5-project bands (4 cols x 2 rows) cycling the 2x2 hero slot:
  // Band 0 (mod 0): [2 small left]  + [1 large center] + [2 small right]
  // Band 1 (mod 1): [1 large left]  + [2 small mid]    + [2 small right]
  // Band 2 (mod 2): [2 small left]  + [2 small mid]    + [1 large right]
  const bands: Project[][] = []
  for (let i = 0; i < items.length; i += 5) {
    bands.push(items.slice(i, i + 5))
  }

  return (
    <div className="space-y-4">
      {bands.map((band, bandIdx) => {
        const pattern = bandIdx % 3

        if (band.length === 5) {
          const [p0, p1, p2, p3, p4] = band

          // Pattern 0: 2 stacked left (col 1) | 1 large center (cols 2-3, rows 1-2) | 2 stacked right (col 4)
          if (pattern === 0) {
            return (
              <EditorialReveal
                key={`${p0.title}-${bandIdx}`}
                delay={Math.min(bandIdx * 0.04, 0.16)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[225px_225px] xl:grid-rows-[248px_248px] gap-4">
                  <div className="h-full lg:col-start-1 lg:row-start-1">
                    <BentoProjectCard
                      project={p0}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full lg:col-start-1 lg:row-start-2">
                    <BentoProjectCard
                      project={p1}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full sm:col-span-2 lg:col-span-2 lg:col-start-2 lg:row-start-1 lg:row-span-2">
                    <BentoProjectCard
                      project={p2}
                      variant="large"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full lg:col-start-4 lg:row-start-1">
                    <BentoProjectCard
                      project={p3}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full lg:col-start-4 lg:row-start-2">
                    <BentoProjectCard
                      project={p4}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                </div>
              </EditorialReveal>
            )
          }

          // Pattern 1: 1 large left (cols 1-2, rows 1-2) | 2 stacked col 3 | 2 stacked col 4
          if (pattern === 1) {
            return (
              <EditorialReveal
                key={`${p0.title}-${bandIdx}`}
                delay={Math.min(bandIdx * 0.04, 0.16)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[225px_225px] xl:grid-rows-[248px_248px] gap-4">
                  <div className="h-full sm:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-2">
                    <BentoProjectCard
                      project={p0}
                      variant="large"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full lg:col-start-3 lg:row-start-1">
                    <BentoProjectCard
                      project={p1}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full lg:col-start-3 lg:row-start-2">
                    <BentoProjectCard
                      project={p2}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full lg:col-start-4 lg:row-start-1">
                    <BentoProjectCard
                      project={p3}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                  <div className="h-full lg:col-start-4 lg:row-start-2">
                    <BentoProjectCard
                      project={p4}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                </div>
              </EditorialReveal>
            )
          }

          // Pattern 2: 2 stacked col 1 | 2 stacked col 2 | 1 large right (cols 3-4, rows 1-2)
          return (
            <EditorialReveal
              key={`${p0.title}-${bandIdx}`}
              delay={Math.min(bandIdx * 0.04, 0.16)}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[225px_225px] xl:grid-rows-[248px_248px] gap-4">
                <div className="h-full lg:col-start-1 lg:row-start-1">
                  <BentoProjectCard
                    project={p0}
                    variant="compact"
                    headingLevel={headingLevel}
                  />
                </div>
                <div className="h-full lg:col-start-1 lg:row-start-2">
                  <BentoProjectCard
                    project={p1}
                    variant="compact"
                    headingLevel={headingLevel}
                  />
                </div>
                <div className="h-full lg:col-start-2 lg:row-start-1">
                  <BentoProjectCard
                    project={p2}
                    variant="compact"
                    headingLevel={headingLevel}
                  />
                </div>
                <div className="h-full lg:col-start-2 lg:row-start-2">
                  <BentoProjectCard
                    project={p3}
                    variant="compact"
                    headingLevel={headingLevel}
                  />
                </div>
                <div className="h-full sm:col-span-2 lg:col-span-2 lg:col-start-3 lg:row-start-1 lg:row-span-2">
                  <BentoProjectCard
                    project={p4}
                    variant="large"
                    headingLevel={headingLevel}
                  />
                </div>
              </div>
            </EditorialReveal>
          )
        }

        // Tail rows for 1–4 remaining projects (compact, balanced, zero orphan stretching)
        if (band.length === 4) {
          return (
            <EditorialReveal key={`${band[0].title}-${bandIdx}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[225px] xl:grid-rows-[248px] gap-4">
                {band.map((project) => (
                  <div key={project.title} className="h-full">
                    <BentoProjectCard
                      project={project}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                ))}
              </div>
            </EditorialReveal>
          )
        }

        if (band.length === 3) {
          return (
            <EditorialReveal key={`${band[0].title}-${bandIdx}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[260px] xl:grid-rows-[280px] gap-4">
                {band.map((project) => (
                  <div key={project.title} className="h-full">
                    <BentoProjectCard
                      project={project}
                      variant="compact"
                      headingLevel={headingLevel}
                    />
                  </div>
                ))}
              </div>
            </EditorialReveal>
          )
        }

        if (band.length === 2) {
          return (
            <EditorialReveal key={`${band[0].title}-${bandIdx}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-rows-[320px] xl:grid-rows-[340px] gap-4">
                {band.map((project) => (
                  <div key={project.title} className="h-full">
                    <BentoProjectCard
                      project={project}
                      variant="large"
                      headingLevel={headingLevel}
                    />
                  </div>
                ))}
              </div>
            </EditorialReveal>
          )
        }

        return (
          <EditorialReveal key={`${band[0].title}-${bandIdx}`}>
            <div className="lg:h-[360px]">
              <BentoProjectCard
                project={band[0]}
                variant="large"
                headingLevel={headingLevel}
              />
            </div>
          </EditorialReveal>
        )
      })}
    </div>
  )
}

function BentoProjectCard({
  project,
  variant,
  headingLevel,
}: {
  project: Project
  variant: 'large' | 'compact'
  headingLevel: 'h2' | 'h3'
}) {
  const slug = getProjectSlug(project)
  const isDesign = project.category === 'Designs'
  const isLarge = variant === 'large'
  const HeadingTag = headingLevel

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden border border-[var(--ed-border-strong)] bg-[var(--ed-bg)] transition-colors duration-300 hover:border-purple-500/80">
      {/* Unobstructed Project Image */}
      <Link
        href={`/projects/${slug}`}
        aria-label={`View ${project.title} case study`}
        className="relative block w-full aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-0 overflow-hidden bg-slate-100 dark:bg-neutral-900"
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes={
            isLarge
              ? '(max-width: 1024px) 100vw, 50vw'
              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
          }
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      {/* Single Clean Text Section Below Image */}
      {isLarge ? (
        <div className="shrink-0 border-t border-[var(--ed-border)] bg-[var(--ed-bg)] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-purple-500 font-medium">
              {project.category}
            </span>
            <HeadingTag className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ed-text)] truncate">
              <Link
                href={`/projects/${slug}`}
                className="hover:text-purple-500 transition-colors"
              >
                {project.title}
              </Link>
            </HeadingTag>
            <p className="text-xs sm:text-sm text-[var(--ed-muted)] leading-relaxed line-clamp-1">
              {project.description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 text-[11px] font-mono uppercase tracking-wider">
            {!isDesign && project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--ed-muted)] hover:text-[var(--ed-text)] transition-colors"
                title={`View ${project.title} source code`}
              >
                <Github size={13} />
                <span>Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-purple-500 font-semibold hover:underline"
                title={`Open ${project.title}`}
              >
                <span>{isDesign ? 'Drive' : 'Live'}</span>
                <ExternalLink size={12} />
              </a>
            )}
            <Link
              href={`/projects/${slug}`}
              aria-label={`Open ${project.title} case study`}
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--ed-border-strong)] text-[var(--ed-text)] group-hover:border-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors"
            >
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="shrink-0 border-t border-[var(--ed-border)] bg-[var(--ed-bg)] px-3 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[9px] font-mono uppercase tracking-[0.15em] text-purple-500 font-medium truncate">
              {project.category}
            </span>
            <HeadingTag className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[var(--ed-text)] truncate">
              <Link
                href={`/projects/${slug}`}
                className="hover:text-purple-500 transition-colors"
              >
                {project.title}
              </Link>
            </HeadingTag>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-7 w-7 items-center justify-center text-[var(--ed-muted)] hover:text-purple-500 transition-colors"
                title={`Open ${project.title}`}
                aria-label={`Open ${project.title} live`}
              >
                <ExternalLink size={12} />
              </a>
            )}
            <Link
              href={`/projects/${slug}`}
              aria-label={`Open ${project.title} case study`}
              className="inline-flex h-7 w-7 items-center justify-center border border-[var(--ed-border-strong)] text-[var(--ed-text)] group-hover:border-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors"
            >
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      )}
    </article>
  )
}
