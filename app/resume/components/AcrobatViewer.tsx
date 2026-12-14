'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Hand,
  MousePointer2,
  PanelLeft,
  PanelRight,
  Printer,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import {
  RESUME_BOOKMARKS,
  RESUME_CONTACT,
  RESUME_FILE,
  RESUME_SEARCHABLE_TEXT,
} from '@/app/data/resume'
import ResumeSheets from './ResumeSheets'

export default function AcrobatViewer() {
  const [leftOpen, setLeftOpen] = useState(true)
  const [rightOpen, setRightOpen] = useState(true)
  const [leftTab, setLeftTab] = useState<'bookmarks' | 'pages'>('bookmarks')
  const [currentPage, setCurrentPage] = useState<1 | 2>(1)
  const [zoom, setZoom] = useState(100)
  const [cursorMode, setCursorMode] = useState<'select' | 'hand'>('select')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const page1 = document.getElementById('resume-page-1')
    const page2 = document.getElementById('resume-page-2')
    if (!page1 || !page2) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            const pageAttr = entry.target.getAttribute('data-page')
            if (pageAttr === '1') setCurrentPage(1)
            if (pageAttr === '2') setCurrentPage(2)
          }
        }
      },
      { threshold: [0.35, 0.6] }
    )

    observer.observe(page1)
    observer.observe(page2)
    return () => observer.disconnect()
  }, [])

  const matchCount = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return 0
    const source = RESUME_SEARCHABLE_TEXT.toLowerCase()
    let count = 0
    let pos = 0
    while (true) {
      const idx = source.indexOf(q, pos)
      if (idx === -1) break
      count += 1
      pos = idx + q.length
    }
    return count
  }, [searchQuery])

  const scrollToElement = (id: string, targetPage?: 1 | 2) => {
    if (targetPage) setCurrentPage(targetPage)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(RESUME_CONTACT.email).catch(() => {})
    }
    setCopiedEmail(true)
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false)
    }, 2000)
  }

  return (
    <div className="rounded-xl border border-neutral-300 dark:border-neutral-700/80 shadow-2xl overflow-hidden bg-[#D6D6D6] dark:bg-[#232323] print:border-none print:shadow-none print:rounded-none print:bg-white">
      {/* 1. Document Tab Strip */}
      <div className="bg-[#F3F3F3] dark:bg-[#1B1B1B] border-b border-neutral-300 dark:border-neutral-800 px-3 pt-2 flex flex-wrap items-center justify-between gap-2 print:hidden">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden lg:flex items-center gap-1 pb-2 text-xs text-neutral-600 dark:text-neutral-400">
            <span className="px-2 py-0.5 rounded hover:bg-black/5 dark:hover:bg-white/5">
              Menu
            </span>
            <span className="px-2 py-0.5 rounded hover:bg-black/5 dark:hover:bg-white/5">
              View
            </span>
          </div>

          {/* Active Document Tab */}
          <div className="flex items-center gap-1 min-w-0">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-t-lg bg-white dark:bg-[#2C2C2C] border border-b-0 border-neutral-300 dark:border-neutral-700 text-xs font-medium text-neutral-900 dark:text-neutral-100 max-w-[200px] sm:max-w-none">
              <FileText size={13} className="text-[#FA0F00] shrink-0" />
              <span className="truncate">{RESUME_FILE.filename}</span>
            </div>

            <a
              href={RESUME_FILE.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 mb-0.5 rounded-md text-xs text-neutral-600 dark:text-neutral-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <span>Raw PDF</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

        {/* Right Quick Actions */}
        <div className="flex items-center gap-1 pb-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev)
              if (searchOpen) setSearchQuery('')
            }}
            aria-label="Find in resume"
            title="Find in document"
            className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer ${
              searchOpen
                ? 'bg-[#FA0F00]/15 text-[#FA0F00]'
                : 'text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            <Search size={15} />
          </button>

          <a
            href={RESUME_FILE.pdfUrl}
            download={RESUME_FILE.filename}
            aria-label="Download PDF"
            title="Download PDF"
            className="p-1.5 rounded-md text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <Download size={15} />
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print resume"
            title="Print resume"
            className="p-1.5 rounded-md text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Printer size={15} />
          </button>
        </div>
      </div>

      {/* 2. Acrobat Utility Toolbar */}
      <div className="bg-white dark:bg-[#2C2C2C] border-b border-neutral-300 dark:border-neutral-700/80 px-3 py-1.5 flex items-center justify-between gap-2 text-xs text-neutral-700 dark:text-neutral-200 print:hidden">
        {/* Left Sidebar & Cursor Mode */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLeftOpen((prev) => !prev)}
            aria-label="Toggle bookmarks sidebar"
            className={`hidden lg:inline-flex items-center gap-1.5 px-2 py-1 rounded transition-colors cursor-pointer ${
              leftOpen
                ? 'bg-neutral-200 dark:bg-neutral-700 text-neutral-950 dark:text-white'
                : 'hover:bg-neutral-100 dark:hover:bg-neutral-700/60'
            }`}
          >
            <PanelLeft size={14} />
          </button>

          <div className="flex items-center bg-neutral-100 dark:bg-[#1E1E1E] rounded p-0.5 border border-neutral-200 dark:border-neutral-700">
            <button
              type="button"
              onClick={() => setCursorMode('select')}
              aria-label="Select text tool"
              title="Select tool"
              className={`p-1 rounded cursor-pointer transition-colors ${
                cursorMode === 'select'
                  ? 'bg-white dark:bg-neutral-700 text-[#FA0F00] shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              <MousePointer2 size={13} />
            </button>
            <button
              type="button"
              onClick={() => setCursorMode('hand')}
              aria-label="Hand pan tool"
              title="Hand tool"
              className={`p-1 rounded cursor-pointer transition-colors ${
                cursorMode === 'hand'
                  ? 'bg-white dark:bg-neutral-700 text-[#FA0F00] shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              <Hand size={13} />
            </button>
          </div>
        </div>

        {/* Center Page Stepper */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToElement('resume-page-1', 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-700 disabled:opacity-35 cursor-pointer disabled:cursor-default"
          >
            <ChevronUp size={14} />
          </button>

          <div className="flex items-center gap-1 font-mono text-[11px]">
            <span className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-[#1E1E1E] border border-neutral-300 dark:border-neutral-700 font-semibold">
              {currentPage}
            </span>
            <span className="text-neutral-500 dark:text-neutral-400">
              / {RESUME_FILE.pages}
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToElement('resume-page-2', 2)}
            disabled={currentPage === 2}
            aria-label="Next page"
            className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-700 disabled:opacity-35 cursor-pointer disabled:cursor-default"
          >
            <ChevronDown size={14} />
          </button>
        </div>

        {/* Right Zoom Controls & Properties Toggle */}
        <div className="flex items-center gap-1.5">
          <div className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(75, z - 10))}
              disabled={zoom <= 75}
              aria-label="Zoom out"
              className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-700 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <ZoomOut size={14} />
            </button>

            <button
              type="button"
              onClick={() => setZoom(100)}
              title="Reset zoom to 100%"
              className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-[#1E1E1E] border border-neutral-300 dark:border-neutral-700 font-mono text-[11px] min-w-[48px] text-center cursor-pointer hover:border-[#FA0F00]/60"
            >
              {zoom}%
            </button>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(125, z + 10))}
              disabled={zoom >= 125}
              aria-label="Zoom in"
              className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-700 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <ZoomIn size={14} />
            </button>
          </div>

          <a
            href={RESUME_FILE.pdfUrl}
            download={RESUME_FILE.filename}
            className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#FA0F00] text-white text-[11px] font-semibold"
          >
            <Download size={12} />
            <span>PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setRightOpen((prev) => !prev)}
            aria-label="Toggle tools sidebar"
            className={`hidden xl:inline-flex items-center gap-1.5 px-2 py-1 rounded transition-colors cursor-pointer ${
              rightOpen
                ? 'bg-neutral-200 dark:bg-neutral-700 text-neutral-950 dark:text-white'
                : 'hover:bg-neutral-100 dark:hover:bg-neutral-700/60'
            }`}
          >
            <PanelRight size={14} />
          </button>
        </div>
      </div>

      {/* Collapsible Find Bar */}
      {searchOpen && (
        <div className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-neutral-300 dark:border-neutral-700 px-3 py-2 flex items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2 flex-1 max-w-md bg-white dark:bg-[#2C2C2C] border border-neutral-300 dark:border-neutral-600 rounded-md px-2.5 py-1">
            <Search size={13} className="text-neutral-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find text in resume..."
              aria-label="Find text in resume"
              autoFocus
              className="w-full bg-transparent text-xs text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none"
            />
            {searchQuery.trim().length > 0 && (
              <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 shrink-0">
                {matchCount} {matchCount === 1 ? 'match' : 'matches'}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false)
              setSearchQuery('')
            }}
            aria-label="Close find bar"
            className="p-1 rounded text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* 3. Main 3-Pane Acrobat Workspace */}
      <div className="flex items-stretch">
        {/* Left Collapsible Bookmarks / Thumbnails Sidebar */}
        {leftOpen && (
          <aside className="hidden lg:flex flex-col w-[224px] shrink-0 bg-[#F3F3F3] dark:bg-[#1E1E1E] border-r border-neutral-300 dark:border-neutral-800 print:hidden">
            <div className="grid grid-cols-2 border-b border-neutral-300 dark:border-neutral-800 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLeftTab('bookmarks')}
                className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                  leftTab === 'bookmarks'
                    ? 'border-[#FA0F00] text-neutral-900 dark:text-white bg-white/70 dark:bg-[#262626]'
                    : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                <Bookmark size={12} />
                <span>Bookmarks</span>
              </button>

              <button
                type="button"
                onClick={() => setLeftTab('pages')}
                className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                  leftTab === 'pages'
                    ? 'border-[#FA0F00] text-neutral-900 dark:text-white bg-white/70 dark:bg-[#262626]'
                    : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                <FileText size={12} />
                <span>Pages</span>
              </button>
            </div>

            {leftTab === 'bookmarks' ? (
              <nav aria-label="Document bookmarks" className="p-2.5 space-y-1">
                {RESUME_BOOKMARKS.map((bm) => (
                  <button
                    key={bm.id}
                    type="button"
                    onClick={() => scrollToElement(bm.id, bm.page)}
                    className={`w-full text-left px-2.5 py-2 rounded-md text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      currentPage === bm.page
                        ? 'text-neutral-900 dark:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/10 font-medium'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    <span className="truncate">{bm.label}</span>
                    <span className="text-[10px] font-mono text-neutral-400">
                      p.{bm.page}
                    </span>
                  </button>
                ))}
              </nav>
            ) : (
              <div className="p-4 space-y-4">
                {([1, 2] as const).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => scrollToElement(`resume-page-${pageNum}`, pageNum)}
                    className="w-full flex flex-col items-center gap-1.5 cursor-pointer group"
                  >
                    <div
                      className={`w-28 aspect-[1/1.414] bg-white p-2.5 shadow-sm border-2 transition-all flex flex-col gap-1.5 ${
                        currentPage === pageNum
                          ? 'border-[#FA0F00] ring-2 ring-[#FA0F00]/20'
                          : 'border-neutral-300 dark:border-neutral-700 group-hover:border-neutral-500'
                      }`}
                    >
                      <div className="h-2 w-12 bg-neutral-800 rounded-[1px]" />
                      <div className="h-1 w-16 bg-[#FA0F00]/70 rounded-[1px]" />
                      <div className="mt-1 space-y-1">
                        <div className="h-1 w-full bg-neutral-200" />
                        <div className="h-1 w-5/6 bg-neutral-200" />
                        <div className="h-1 w-4/5 bg-neutral-200" />
                        <div className="h-1 w-full bg-neutral-200" />
                        <div className="h-1 w-3/4 bg-neutral-200" />
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-mono ${
                        currentPage === pageNum
                          ? 'text-[#FA0F00] font-semibold'
                          : 'text-neutral-500 dark:text-neutral-400'
                      }`}
                    >
                      {pageNum}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </aside>
        )}

        {/* Center Document Canvas */}
        <div
          className={`flex-1 min-w-0 bg-[#CCCCCC] dark:bg-[#2A2A2A] p-3 sm:p-6 md:p-10 print:bg-white print:p-0 ${
            cursorMode === 'hand' ? 'cursor-grab active:cursor-grabbing select-none' : ''
          }`}
        >
          <ResumeSheets searchQuery={searchQuery} zoom={zoom} />
        </div>

        {/* Right Collapsible Properties & Actions Rail */}
        {rightOpen && (
          <aside className="hidden xl:flex flex-col w-[240px] shrink-0 bg-[#F3F3F3] dark:bg-[#1E1E1E] border-l border-neutral-300 dark:border-neutral-800 p-4 space-y-5 print:hidden">
            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Document Details
              </p>
              <div className="bg-white dark:bg-[#262626] border border-neutral-200 dark:border-neutral-700 rounded-lg p-3 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-neutral-900 dark:text-neutral-100">
                  <FileText size={14} className="text-[#FA0F00] shrink-0" />
                  <span className="truncate">{RESUME_FILE.filename}</span>
                </div>
                <dl className="grid grid-cols-2 gap-y-1 text-[11px] text-neutral-600 dark:text-neutral-400 pt-1 border-t border-neutral-200 dark:border-neutral-700">
                  <dt>Pages</dt>
                  <dd className="text-right font-mono text-neutral-900 dark:text-neutral-200">
                    {RESUME_FILE.pages}
                  </dd>
                  <dt>Format</dt>
                  <dd className="text-right font-mono text-neutral-900 dark:text-neutral-200">
                    {RESUME_FILE.format}
                  </dd>
                  <dt>File size</dt>
                  <dd className="text-right font-mono text-neutral-900 dark:text-neutral-200">
                    {RESUME_FILE.sizeLabel}
                  </dd>
                  <dt>Updated</dt>
                  <dd className="text-right font-mono text-neutral-900 dark:text-neutral-200">
                    {RESUME_FILE.updated}
                  </dd>
                </dl>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Actions
              </p>

              <a
                href={RESUME_FILE.pdfUrl}
                download={RESUME_FILE.filename}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-[#FA0F00] hover:bg-[#DC0D00] text-white text-xs font-semibold transition-colors shadow-sm"
              >
                <Download size={14} />
                <span>Download Official PDF</span>
              </a>

              <a
                href={RESUME_FILE.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-3 py-2 rounded-lg bg-white dark:bg-[#262626] border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-colors"
              >
                <span>Open Raw PDF</span>
                <ExternalLink size={13} className="text-neutral-400" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="w-full inline-flex items-center justify-between px-3 py-2 rounded-lg bg-white dark:bg-[#262626] border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer"
              >
                <span>Print Resume</span>
                <Printer size={13} className="text-neutral-400" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full inline-flex items-center justify-between px-3 py-2 rounded-lg bg-white dark:bg-[#262626] border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer"
              >
                <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                {copiedEmail ? (
                  <Check size={13} className="text-emerald-500" />
                ) : (
                  <Copy size={13} className="text-neutral-400" />
                )}
              </button>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Inquire / Hire</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
