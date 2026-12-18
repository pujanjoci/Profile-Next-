'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Resume', href: '/resume' },
  { name: 'Contact', href: '/contact' },
] as const

const SERVICES = [
  { name: 'UI/UX & Web Design', href: '/services#ui-ux' },
  { name: 'Custom Web Development', href: '/services#architecture' },
  { name: 'E-Commerce Solutions', href: '/services#web-apps' },
  { name: 'Interactive Experiences', href: '/services#performance' },
] as const

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/pujanjoci' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pujan-joshi-np/' },
  { label: 'Instagram', href: 'https://www.instagram.com/pujan._.joshi/' },
  { label: 'X / Twitter', href: 'https://x.com/pujanjoshi3' },
] as const

const CONTACT = {
  email: 'contact@pujan-joshi.com.np',
  location: 'Bhaktapur, Nepal',
} as const

export default function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const emailTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current)
    }
  }, [])

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(CONTACT.email).catch(() => { })
    }
    setCopiedEmail(true)
    if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current)
    emailTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-neutral-950 text-neutral-100 border-t border-white/10 overflow-hidden font-editorial">
      <div className="editorial-container pt-14 pb-8 space-y-12">
        {/* Figma Selection Frame Header */}
        <div>
          <span className="inline-block text-[11px] font-mono text-[#0D99FF] mb-2">
            Frame / Footer
          </span>

          <div className="relative border border-[#0D99FF]/80 bg-[#0D99FF]/[0.03] px-5 sm:px-8 py-6 sm:py-8">
            <span className="absolute -top-1 -left-1 h-2 w-2 bg-white border border-[#0D99FF]" />
            <span className="absolute -top-1 -right-1 h-2 w-2 bg-white border border-[#0D99FF]" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-white border border-[#0D99FF]" />
            <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-white border border-[#0D99FF]" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Designed in Figma. Built in Next.js.
              </h2>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D99FF] hover:bg-[#0B85DE] text-white text-xs font-mono uppercase tracking-[0.15em] font-semibold transition-colors"
                >
                  <span>Tell me about your project</span>
                  <ArrowUpRight size={14} />
                </Link>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-white/15 bg-white/5 hover:border-white/30 text-xs font-mono text-neutral-200 transition-colors cursor-pointer"
                >
                  <span>{copiedEmail ? 'Copied email!' : CONTACT.email}</span>
                  {copiedEmail ? (
                    <Check size={13} className="text-emerald-400" />
                  ) : (
                    <Copy size={13} className="text-neutral-400" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Split: Code Intro | 3-Column Studio Sitemap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: profile.json */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-white/15 bg-neutral-900/70 p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed">
              <div className="pb-3 mb-4 border-b border-white/10 text-[11px] text-neutral-400">
                profile.json
              </div>
              <pre className="overflow-x-auto text-neutral-300 whitespace-pre-wrap break-words">
                {`{
  "role": "Web Designer & Frontend Developer",
  "location": "${CONTACT.location}"
}`}
              </pre>
            </div>
          </div>

          {/* Right: 3-Column Studio Sitemap */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 pt-1">
            <div className="space-y-3">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                Pages
              </h3>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                Services
              </h3>
              <ul className="space-y-2 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.name}>
                    <Link
                      href={service.href}
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                Socials
              </h3>
              <ul className="flex flex-wrap sm:flex-col gap-x-5 gap-y-2 text-sm">
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-[#0D99FF] transition-colors"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Studio Wordmark */}
        <div className="pt-4 border-t border-white/10">
          <p
            aria-hidden="true"
            className="font-display font-extrabold uppercase tracking-[-0.055em] leading-[0.84] text-[clamp(3rem,12.8vw,11.5rem)] text-white/[0.92] select-none text-center"
          >
            PUJAN JOSHI
          </p>
        </div>

        {/* Bottom IDE & Colophon Bar */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded bg-[#0D99FF]/15 text-[#0D99FF] text-[11px]">
              footer.tsx
            </span>
            <span>{CONTACT.location}</span>
          </div>

          <p>© {new Date().getFullYear()} Pujan Joshi. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:border-[#0D99FF] text-white transition-colors cursor-pointer text-[11px] uppercase tracking-widest"
          >
            <span>Back to top</span>
            <ArrowUp size={13} className="text-[#0D99FF]" />
          </button>
        </div>
      </div>
    </footer>
  )
}
