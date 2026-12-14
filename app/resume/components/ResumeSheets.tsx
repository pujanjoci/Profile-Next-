'use client'

import React from 'react'
import { ExternalLink, Github, Globe, Mail, MapPin, Phone } from 'lucide-react'
import {
  RESUME_CONTACT,
  RESUME_EDUCATION,
  RESUME_EXPERIENCES,
  RESUME_FILE,
  RESUME_PROJECTS,
  RESUME_SKILL_CATEGORIES,
  RESUME_SUMMARY,
} from '@/app/data/resume'

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim()
  if (!trimmed) return <>{text}</>

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi')
  const parts = text.split(regex)

  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <mark
            key={idx}
            className="bg-amber-200 text-neutral-950 rounded-[2px] px-0.5"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  )
}

function SheetHeader() {
  return (
    <header className="border-b-2 border-neutral-900 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-5">
      <div className="border-l-4 border-[#FA0F00] pl-4">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 uppercase">
          {RESUME_CONTACT.name}
        </h1>
        <p className="text-xs sm:text-sm font-mono text-[#B91C1C] mt-1.5 uppercase tracking-[0.18em] font-semibold">
          {RESUME_CONTACT.title}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs font-mono text-neutral-700">
        <a
          href={`mailto:${RESUME_CONTACT.email}`}
          className="flex items-center gap-1.5 hover:text-[#FA0F00] transition-colors"
        >
          <Mail size={12} className="text-[#B91C1C] shrink-0" />
          <span>{RESUME_CONTACT.email}</span>
        </a>
        <a
          href={RESUME_CONTACT.phoneHref}
          className="flex items-center gap-1.5 hover:text-[#FA0F00] transition-colors"
        >
          <Phone size={12} className="text-[#B91C1C] shrink-0" />
          <span>{RESUME_CONTACT.phone}</span>
        </a>
        <a
          href={RESUME_CONTACT.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-[#FA0F00] transition-colors"
        >
          <Globe size={12} className="text-[#B91C1C] shrink-0" />
          <span>{RESUME_CONTACT.websiteLabel}</span>
        </a>
        <a
          href={RESUME_CONTACT.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-[#FA0F00] transition-colors"
        >
          <Github size={12} className="text-[#B91C1C] shrink-0" />
          <span>{RESUME_CONTACT.githubLabel}</span>
        </a>
        <div className="flex items-center gap-1.5 sm:col-span-2 text-neutral-900">
          <MapPin size={12} className="text-[#B91C1C] shrink-0" />
          <span>{RESUME_CONTACT.location}</span>
        </div>
      </div>
    </header>
  )
}

function SheetFooter({ page }: { page: 1 | 2 }) {
  return (
    <footer className="mt-10 pt-4 border-t border-neutral-200 flex items-center justify-between text-[11px] font-mono text-neutral-500">
      <span>{RESUME_FILE.filename}</span>
      <span>
        Page {page} of {RESUME_FILE.pages}
      </span>
    </footer>
  )
}

export default function ResumeSheets({
  searchQuery,
  zoom,
}: {
  searchQuery: string
  zoom: number
}) {
  const paperMaxWidth = `${Math.round(816 * (zoom / 100))}px`
  const sheetStyle = { '--paper-max-w': paperMaxWidth } as React.CSSProperties
  const sheetClass =
    'w-full md:max-w-[var(--paper-max-w)] mx-auto bg-white text-neutral-900 shadow-[0_12px_36px_rgba(0,0,0,0.22)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.65)] ring-1 ring-black/10 p-5 sm:p-10 md:p-14 transition-[max-width] duration-200 print:shadow-none print:ring-0 print:max-w-none print:p-0'

  return (
    <div className="space-y-6 sm:space-y-8 print:space-y-0">
      {/* Page 1 of 2 */}
      <article
        id="resume-page-1"
        data-page="1"
        style={sheetStyle}
        className={`${sheetClass} print:break-after-page`}
      >
        <SheetHeader />

        {/* Profile Summary */}
        <section id="sec-profile" className="py-6 border-b border-neutral-200 scroll-mt-28">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#B91C1C] font-bold mb-2.5">
            Profile Summary
          </h2>
          <p className="text-neutral-800 text-xs sm:text-sm leading-relaxed">
            <HighlightText text={RESUME_SUMMARY} query={searchQuery} />
          </p>
        </section>

        {/* Work Experience */}
        <section id="sec-experience" className="pt-6 scroll-mt-28">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#B91C1C] font-bold mb-5">
            Work Experience
          </h2>

          <div className="space-y-6">
            {RESUME_EXPERIENCES.map((exp, index) => (
              <div key={index} className="space-y-2">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1.5">
                  <div>
                    <h3 className="font-display text-base font-bold text-neutral-950">
                      <HighlightText text={exp.role} query={searchQuery} />
                    </h3>
                    <p className="text-xs font-mono text-[#B91C1C] font-medium">
                      <HighlightText text={exp.company} query={searchQuery} />{' '}
                      <span className="text-neutral-500">· {exp.location}</span>
                    </p>
                  </div>
                  <span className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 text-[11px] font-mono text-neutral-700 shrink-0">
                    <HighlightText text={exp.period} query={searchQuery} />
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs sm:text-[13px] text-neutral-700 leading-relaxed list-disc pl-5">
                  {exp.details.map((item, dIdx) => (
                    <li key={dIdx}>
                      {item
                        .split(/(https?:\/\/[^\s\)]+|\(Internal company project[^\)]*\))/g)
                        .map((part, pIdx) => {
                          if (part.startsWith('http')) {
                            return (
                              <a
                                key={pIdx}
                                href={part}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#B91C1C] hover:underline font-medium break-all"
                              >
                                <HighlightText text={part} query={searchQuery} />
                              </a>
                            )
                          }
                          if (part.includes('Internal company project')) {
                            return (
                              <span key={pIdx} className="text-neutral-900 font-medium">
                                <HighlightText text={part} query={searchQuery} />
                              </span>
                            )
                          }
                          return (
                            <HighlightText key={pIdx} text={part} query={searchQuery} />
                          )
                        })}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <SheetFooter page={1} />
      </article>

      {/* Page 2 of 2 */}
      <article id="resume-page-2" data-page="2" style={sheetStyle} className={sheetClass}>
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3 mb-6 text-[11px] font-mono text-neutral-500">
          <span className="font-semibold text-neutral-800">{RESUME_CONTACT.name}</span>
          <span>{RESUME_CONTACT.title}</span>
        </div>

        {/* Technical Skills */}
        <section id="sec-skills" className="pb-6 border-b border-neutral-200 scroll-mt-28">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#B91C1C] font-bold mb-4">
            Technical Skills &amp; Capabilities
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {RESUME_SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="space-y-2">
                <h3 className="font-display text-sm font-bold text-neutral-950">
                  <HighlightText text={cat.title} query={searchQuery} />
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-[11px] font-mono text-neutral-800"
                    >
                      <HighlightText text={skill} query={searchQuery} />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section id="sec-projects" className="py-6 border-b border-neutral-200 scroll-mt-28">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#B91C1C] font-bold mb-4">
            Selected Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RESUME_PROJECTS.map((proj, index) => (
              <div
                key={index}
                className="border border-neutral-300 bg-neutral-50/70 p-4 flex flex-col justify-between print:bg-white"
              >
                <div>
                  <h3 className="font-display text-sm font-bold text-neutral-950">
                    <HighlightText text={proj.title} query={searchQuery} />
                  </h3>
                  <p className="text-[11px] font-mono text-[#B91C1C] mt-0.5 mb-2">
                    <HighlightText text={proj.role} query={searchQuery} />
                  </p>
                  <p className="text-xs text-neutral-700 leading-relaxed mb-3">
                    <HighlightText text={proj.description} query={searchQuery} />
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-[11px] font-mono print:hidden">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#B91C1C] hover:underline"
                      >
                        <ExternalLink size={11} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-neutral-600 hover:text-neutral-950"
                      >
                        <Github size={11} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 border border-neutral-300 bg-white text-[10px] font-mono text-neutral-700"
                      >
                        <HighlightText text={t} query={searchQuery} />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="sec-education" className="pt-6 scroll-mt-28">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#B91C1C] font-bold mb-4">
            Education
          </h2>

          <div className="space-y-4">
            {RESUME_EDUCATION.map((edu, index) => (
              <div key={index} className="border-l-2 border-neutral-300 pl-3.5 space-y-1">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1">
                  <h3 className="font-display text-sm font-bold text-neutral-950">
                    <HighlightText text={edu.degree} query={searchQuery} />
                  </h3>
                  <span className="text-[11px] font-mono text-neutral-600">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs font-mono text-[#B91C1C] font-medium">
                  <HighlightText text={edu.institution} query={searchQuery} />
                </p>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  <HighlightText text={edu.details} query={searchQuery} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <SheetFooter page={2} />
      </article>
    </div>
  )
}
