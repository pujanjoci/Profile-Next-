'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Check,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  Minus,
  PanelLeft,
  Plus,
  Printer,
  Search,
  X,
} from 'lucide-react'
import {
  RESUME_CONTACT,
  RESUME_FILE,
  RESUME_SEARCHABLE_TEXT,
} from '@/app/data/resume'
import ResumeSheets from './ResumeSheets'

type MenuKey = 'file' | 'view' | 'tools' | 'help' | null

export default function GooglePdfViewer() {
  const router = useRouter()
  const menuContainerRef = useRef<HTMLDivElement>(null)
  const copyTimerRef = useRef<number | null>(null)

  const [thumbnailsOpen, setThumbnailsOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState<1 | 2>(1)
  const [zoom, setZoom] = useState(100)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleBack = useCallback(() => {
    try {
      if (
        document.referrer &&
        new URL(document.referrer).origin === window.location.origin
      ) {
        router.back()
        return
      }
    } catch {
      // fallback to home
    }
    router.push('/')
  }, [router])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  // Keyboard shortcuts (Escape closes menus/find or returns to portfolio)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeMenu) {
          setActiveMenu(null)
          return
        }
        if (searchOpen) {
          setSearchOpen(false)
          setSearchQuery('')
          return
        }
        handleBack()
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeMenu, handleBack, searchOpen])

  // Close open header dropdown when clicking outside
  useEffect(() => {
    if (!activeMenu) return
    const onPointerDown = (e: PointerEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [activeMenu])

  // Track visible resume page against the native viewport
  useEffect(() => {
    const page1 = document.getElementById('resume-page-1')
    const page2 = document.getElementById('resume-page-2')
    if (!page1 || !page2) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            const pageAttr = entry.target.getAttribute('data-page')
            if (pageAttr === '1') setCurrentPage(1)
            if (pageAttr === '2') setCurrentPage(2)
          }
        }
      },
      { threshold: [0.3, 0.55] }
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

  const scrollToPage = (pageNum: 1 | 2) => {
    setCurrentPage(pageNum)
    const el = document.getElementById(`resume-page-${pageNum}`)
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

  const menuBtnClass = (key: Exclude<MenuKey, null>) =>
    `px-1.5 py-0.5 rounded text-xs transition-colors cursor-pointer ${
      activeMenu === key
        ? 'bg-white/15 text-white'
        : 'text-neutral-300 hover:bg-white/10 hover:text-white'
    }`

  const dropdownClass =
    'absolute left-0 top-full mt-1.5 w-48 rounded-lg bg-[#28292A] border border-white/10 shadow-2xl py-1.5 text-xs text-neutral-200 z-50'

  const dropdownItemClass =
    'w-full px-3 py-1.5 text-left hover:bg-white/10 flex items-center justify-between gap-2 cursor-pointer transition-colors'

  return (
    <div className="relative z-[60] min-h-screen flex flex-col bg-[#0E0E10] text-neutral-100 print:z-auto print:block print:bg-white print:text-black">
      {/* Sticky Top Chrome (no backdrop-blur for 120fps compositor scrolling) */}
      <div className="sticky top-0 z-30 bg-[#0E0E10] pt-0.5 pb-1 print:hidden">
        {/* Row 1: Google Drive PDF Top Strip */}
        <header className="px-3 sm:px-4 pt-2 pb-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back to portfolio"
            title="Back to portfolio (Esc)"
            className="h-9 w-9 rounded-full hover:bg-white/10 text-neutral-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft size={18} />
          </button>

          <span
            aria-hidden="true"
            className="h-6 px-1.5 rounded-[4px] bg-[#EA4335] text-white text-[9px] font-bold tracking-tight inline-flex items-center justify-center shrink-0"
          >
            PDF
          </span>

          <div ref={menuContainerRef} className="min-w-0 relative">
            <h1 className="text-sm font-medium text-neutral-100 truncate leading-tight">
              {RESUME_FILE.filename}
            </h1>

            <div className="hidden sm:flex items-center gap-0.5 mt-0.5 relative">
              {/* File Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setActiveMenu(activeMenu === 'file' ? null : 'file')}
                  className={menuBtnClass('file')}
                >
                  File
                </button>
                {activeMenu === 'file' && (
                  <div className={dropdownClass}>
                    <a
                      href={RESUME_FILE.pdfUrl}
                      download={RESUME_FILE.filename}
                      onClick={() => setActiveMenu(null)}
                      className={dropdownItemClass}
                    >
                      <span>Download PDF</span>
                      <Download size={13} className="text-neutral-400" />
                    </a>
                    <a
                      href={RESUME_FILE.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setActiveMenu(null)}
                      className={dropdownItemClass}
                    >
                      <span>Open raw PDF</span>
                      <ExternalLink size={13} className="text-neutral-400" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMenu(null)
                        window.print()
                      }}
                      className={dropdownItemClass}
                    >
                      <span>Print</span>
                      <Printer size={13} className="text-neutral-400" />
                    </button>
                  </div>
                )}
              </div>

              {/* View Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setActiveMenu(activeMenu === 'view' ? null : 'view')}
                  className={menuBtnClass('view')}
                >
                  View
                </button>
                {activeMenu === 'view' && (
                  <div className={dropdownClass}>
                    <button
                      type="button"
                      onClick={() => {
                        setThumbnailsOpen((p) => !p)
                        setActiveMenu(null)
                      }}
                      className={dropdownItemClass}
                    >
                      <span>{thumbnailsOpen ? 'Hide thumbnails' : 'Show thumbnails'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom((z) => Math.min(130, z + 10))
                        setActiveMenu(null)
                      }}
                      className={dropdownItemClass}
                    >
                      <span>Zoom in</span>
                      <span className="text-neutral-400">+</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom((z) => Math.max(75, z - 10))
                        setActiveMenu(null)
                      }}
                      className={dropdownItemClass}
                    >
                      <span>Zoom out</span>
                      <span className="text-neutral-400">-</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom(100)
                        setActiveMenu(null)
                      }}
                      className={dropdownItemClass}
                    >
                      <span>Reset zoom (100%)</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Tools Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setActiveMenu(activeMenu === 'tools' ? null : 'tools')}
                  className={menuBtnClass('tools')}
                >
                  Tools
                </button>
                {activeMenu === 'tools' && (
                  <div className={dropdownClass}>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(true)
                        setActiveMenu(null)
                      }}
                      className={dropdownItemClass}
                    >
                      <span>Find in document</span>
                      <span className="text-neutral-400">Ctrl+F</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleCopyEmail()
                        setActiveMenu(null)
                      }}
                      className={dropdownItemClass}
                    >
                      <span>{copiedEmail ? 'Email copied!' : 'Copy email'}</span>
                      {copiedEmail && <Check size={13} className="text-emerald-400" />}
                    </button>
                  </div>
                )}
              </div>

              {/* Help Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setActiveMenu(activeMenu === 'help' ? null : 'help')}
                  className={menuBtnClass('help')}
                >
                  Help
                </button>
                {activeMenu === 'help' && (
                  <div className={dropdownClass}>
                    <div className="px-3 py-1.5 text-[11px] text-neutral-400 border-b border-white/10">
                      {RESUME_FILE.pages} pages · {RESUME_FILE.sizeLabel} · Esc to close
                    </div>
                    <Link
                      href="/contact"
                      onClick={() => setActiveMenu(null)}
                      className={dropdownItemClass}
                    >
                      <span>Contact Pujan</span>
                      <ExternalLink size={12} className="text-neutral-400" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Header Pill Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={RESUME_FILE.pdfUrl}
            download={RESUME_FILE.filename}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/10 text-xs font-medium text-neutral-100 transition-colors"
          >
            <Download size={14} className="text-[#8AB4F8]" />
            <span className="hidden xs:inline">Download PDF</span>
            <span className="xs:hidden">PDF</span>
          </a>

          <a
            href={RESUME_FILE.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open original PDF in new tab"
            title="Open original PDF"
            className="h-9 w-9 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/10 text-neutral-200 flex items-center justify-center transition-colors"
          >
            <ExternalLink size={15} />
          </a>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/10 text-xs font-medium text-neutral-100 transition-colors"
          >
            Contact
          </Link>
        </div>
      </header>

      {/* Row 2: Floating Full-Width Pill Toolbar */}
      <div className="mx-2 sm:mx-3 mb-1 rounded-full bg-[#1E1F20] border border-white/10 px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-xs text-neutral-200 shadow-lg">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Page Indicator */}
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-400 hidden sm:inline">Page</span>
            <button
              type="button"
              onClick={() => scrollToPage(currentPage === 1 ? 2 : 1)}
              title="Jump between Page 1 and Page 2"
              className="px-2 py-0.5 rounded bg-[#2C2D2F] border border-white/15 text-neutral-100 font-medium cursor-pointer hover:border-white/30"
            >
              {currentPage}
            </button>
            <span className="text-neutral-400">/ {RESUME_FILE.pages}</span>
          </div>

          <a
            href={RESUME_FILE.pdfUrl}
            download={RESUME_FILE.filename}
            aria-label="Download PDF"
            title="Download"
            className="p-1.5 rounded-full hover:bg-white/10 text-neutral-300 transition-colors"
          >
            <Download size={15} />
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print resume"
            title="Print"
            className="p-1.5 rounded-full hover:bg-white/10 text-neutral-300 transition-colors cursor-pointer"
          >
            <Printer size={15} />
          </button>

          <button
            type="button"
            onClick={() => setZoom((z) => (z === 100 ? 115 : 100))}
            aria-label="Toggle fit width"
            title={zoom === 100 ? 'Expand width' : 'Fit default width'}
            className="hidden sm:inline-flex p-1.5 rounded-full hover:bg-white/10 text-neutral-300 transition-colors cursor-pointer"
          >
            {zoom > 100 ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>

          <span className="hidden sm:block h-4 w-px bg-white/15" aria-hidden="true" />

          {/* Zoom Controls */}
          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(75, z - 10))}
              disabled={zoom <= 75}
              aria-label="Zoom out"
              className="p-1 rounded-full hover:bg-white/10 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <Minus size={14} />
            </button>

            <button
              type="button"
              onClick={() => setZoom(100)}
              title="Reset zoom to 100%"
              className="px-2 py-0.5 rounded bg-[#2C2D2F] border border-white/15 text-neutral-100 font-medium min-w-[46px] text-center cursor-pointer hover:border-white/30"
            >
              {zoom}%
            </button>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(130, z + 10))}
              disabled={zoom >= 130}
              aria-label="Zoom in"
              className="p-1 rounded-full hover:bg-white/10 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Right Find Control */}
        <div className="flex items-center gap-2">
          {searchOpen ? (
            <div className="flex items-center gap-1.5 rounded-full bg-[#2C2D2F] border border-white/20 px-2.5 py-1">
              <Search size={13} className="text-neutral-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find in resume..."
                aria-label="Find in resume"
                autoFocus
                className="w-28 sm:w-44 bg-transparent text-xs text-neutral-100 placeholder:text-neutral-400 focus:outline-none"
              />
              {searchQuery.trim().length > 0 && (
                <span className="text-[11px] text-neutral-400 shrink-0">
                  {matchCount}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false)
                  setSearchQuery('')
                }}
                aria-label="Close find"
                className="p-0.5 rounded-full hover:bg-white/10 text-neutral-300 cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Find in resume"
              title="Find (Ctrl+F)"
              className="p-1.5 rounded-full hover:bg-white/10 text-neutral-300 transition-colors cursor-pointer"
            >
              <Search size={16} />
            </button>
          )}
        </div>
      </div>
      </div>

      {/* Main Viewer Body */}
      <div className="flex-1 flex items-start relative">
        {/* Left Thumbnail Rail */}
        {thumbnailsOpen && (
          <aside className="hidden md:flex flex-col w-[112px] shrink-0 sticky top-[108px] self-start py-3 px-2.5 gap-3 print:hidden">
            {([1, 2] as const).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => scrollToPage(pageNum)}
                className="flex items-start gap-2 cursor-pointer group text-left"
              >
                <span
                  className={`text-[11px] font-medium pt-0.5 w-3 text-right ${
                    currentPage === pageNum ? 'text-white' : 'text-neutral-400'
                  }`}
                >
                  {pageNum}
                </span>
                <div
                  className={`w-16 aspect-[1/1.414] bg-white rounded-[3px] p-1.5 shadow-md transition-all flex flex-col gap-1 ${
                    currentPage === pageNum
                      ? 'ring-2 ring-[#8AB4F8]'
                      : 'opacity-70 group-hover:opacity-100'
                  }`}
                >
                  <div className="h-1.5 w-8 bg-neutral-800 rounded-[1px]" />
                  <div className="h-0.5 w-10 bg-blue-600/70 rounded-[1px]" />
                  <div className="mt-1 space-y-0.5">
                    <div className="h-0.5 w-full bg-neutral-300" />
                    <div className="h-0.5 w-5/6 bg-neutral-300" />
                    <div className="h-0.5 w-4/5 bg-neutral-300" />
                    <div className="h-0.5 w-full bg-neutral-300" />
                    <div className="h-0.5 w-3/4 bg-neutral-300" />
                  </div>
                </div>
              </button>
            ))}
          </aside>
        )}

        {/* Bottom-Left Thumbnail Toggle Button */}
        <button
          type="button"
          onClick={() => setThumbnailsOpen((prev) => !prev)}
          aria-label={thumbnailsOpen ? 'Hide thumbnails' : 'Show thumbnails'}
          title={thumbnailsOpen ? 'Hide page thumbnails' : 'Show page thumbnails'}
          className="hidden md:flex fixed bottom-4 left-4 z-[65] h-9 w-9 rounded-lg bg-[#1E1F20] hover:bg-[#2C2D2F] border border-white/15 text-neutral-300 items-center justify-center transition-colors cursor-pointer print:hidden"
        >
          <PanelLeft size={16} />
        </button>

        {/* Native-Scroll Document Stage */}
        <div className="flex-1 min-w-0 px-3 sm:px-6 pt-3 pb-16 print:p-0">
          <ResumeSheets searchQuery={searchQuery} zoom={zoom} />
        </div>
      </div>
    </div>
  )
}
