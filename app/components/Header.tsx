'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Menu, X, Home, User, FolderGit2, Mail, BookOpen, FileText, Monitor, Quote } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useRouter, usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { name: 'Home', href: '#', icon: Home, isRoute: false },
  { name: 'About', href: '#about', icon: User, isRoute: false },
  { name: 'Projects', href: '#projects', icon: FolderGit2, isRoute: false },
  { name: 'Experience', href: '#experiences', icon: Monitor, isRoute: false },
  { name: 'Reviews', href: '#testimonials', icon: Quote, isRoute: false },
  { name: 'Contact', href: '#contact', icon: Mail, isRoute: false },
  { name: 'Gallery', href: '/gallery', icon: BookOpen, isRoute: true },
  { name: 'Resume', href: '/resume', icon: FileText, isRoute: true, isExternal: false },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showIcons, setShowIcons] = useState(false)
  const prevScrollYRef = useRef(0)
  const showIconsRef = useRef(false)
  const tickingRef = useRef(false)
  const router = useRouter()
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const [activeSection, setActiveSection] = useState('home')
  const activeSectionRef = useRef('home')
  const clickLockRef = useRef<{ target: string; timeoutId: number } | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  const clearClickLock = () => {
    if (clickLockRef.current) {
      window.clearTimeout(clickLockRef.current.timeoutId)
      clickLockRef.current = null
    }
  }

  // Efficient active section detection using requestAnimationFrame
  useEffect(() => {
    if (!isHomePage) return

    const navSections = [
      { id: 'about', name: 'about' },
      { id: 'projects', name: 'projects' },
      { id: 'experiences', name: 'experiences' },
      { id: 'testimonials', name: 'testimonials' },
      { id: 'contact', name: 'contact' },
    ]

    let isTicking = false

    const handleScroll = () => {
      if (isTicking) return
      isTicking = true

      window.requestAnimationFrame(() => {
        if (clickLockRef.current) {
          const { target } = clickLockRef.current
          const targetEl = target === 'home' ? null : document.getElementById(target)
          const arrived =
            target === 'home'
              ? window.scrollY < 80
              : Boolean(targetEl && Math.abs(targetEl.getBoundingClientRect().top) <= 100)

          if (arrived) {
            clearClickLock()
          } else {
            isTicking = false
            return
          }
        }

        const scrollY = window.scrollY
        const viewportHeight = window.innerHeight
        const documentHeight = document.documentElement.scrollHeight

        let matched = 'home'

        if (scrollY < 80) {
          matched = 'home'
        } else if (viewportHeight + scrollY >= documentHeight - 40) {
          matched = 'contact'
        } else {
          const threshold = viewportHeight * 0.35
          for (const section of navSections) {
            const el = document.getElementById(section.id)
            if (el && el.getBoundingClientRect().top <= threshold) {
              matched = section.name
            }
          }
        }

        if (matched !== activeSectionRef.current) {
          activeSectionRef.current = matched
          setActiveSection(matched)
        }
        isTicking = false
      })
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    window.addEventListener('wheel', clearClickLock, { passive: true })
    window.addEventListener('touchstart', clearClickLock, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('wheel', clearClickLock)
      window.removeEventListener('touchstart', clearClickLock)
      clearClickLock()
    }
  }, [isHomePage])

  const isItemActive = useCallback(
    (item: (typeof navItems)[number]) => {
      if (!isHomePage) {
        if (item.href === pathname) return true
        if (item.href === `#${pathname.replace('/', '')}`) return true
        if (pathname.startsWith('/projects') && item.name === 'Projects') return true
        if (pathname.startsWith('/about') && item.name === 'About') return true
        if (pathname.startsWith('/contact') && item.name === 'Contact') return true
        if (pathname.startsWith('/services') && item.name === 'Projects') return true
        return false
      }

      if (item.href === '#') return activeSection === 'home'
      const targetSection = item.href.replace('#', '')
      return activeSection === targetSection
    },
    [activeSection, isHomePage, pathname]
  )

  const updateIndicator = useCallback(() => {
    const navEl = navRef.current
    const indicatorEl = indicatorRef.current
    if (!navEl || !indicatorEl) return

    const activeItem = navItems.find((item) => isItemActive(item))
    const activeEl = activeItem ? itemRefs.current[activeItem.name] : null
    if (!activeEl) {
      indicatorEl.style.opacity = '0'
      return
    }

    const navRect = navEl.getBoundingClientRect()
    const itemRect = activeEl.getBoundingClientRect()
    if (itemRect.width === 0) return

    const left = itemRect.left - navRect.left
    indicatorEl.style.width = `${itemRect.width}px`
    indicatorEl.style.transform = `translate3d(${left}px, 0, 0)`
    indicatorEl.style.opacity = '1'
  }, [isItemActive])

  useEffect(() => {
    const rafId = window.requestAnimationFrame(updateIndicator)
    const navEl = navRef.current
    let resizeObserver: ResizeObserver | null = null

    if (navEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateIndicator)
      resizeObserver.observe(navEl)
    }

    window.addEventListener('resize', updateIndicator, { passive: true })
    return () => {
      window.cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateIndicator)
    }
  }, [updateIndicator, showIcons])

  // Smooth scroll function
  const smoothScroll = (targetId: string | null) => {
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Handle initial hash on page load
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '')
      setTimeout(() => smoothScroll(id), 100)
    }
  }, [])

  // Handle scroll direction to toggle icons on desktop
  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) return
      tickingRef.current = true

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY
        const scrollingDown = currentScrollY > prevScrollYRef.current
        const nextShowIcons = scrollingDown && currentScrollY > 80

        if (nextShowIcons !== showIconsRef.current) {
          showIconsRef.current = nextShowIcons
          setShowIcons(nextShowIcons)
        }

        prevScrollYRef.current = currentScrollY
        tickingRef.current = false
      })
    }

    const initializeScrollState = () => {
      prevScrollYRef.current = window.scrollY
      const nextShowIcons = window.scrollY > 80
      if (nextShowIcons !== showIconsRef.current) {
        showIconsRef.current = nextShowIcons
        setShowIcons(nextShowIcons)
      }
    }

    initializeScrollState()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  // Handle navigation click
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isRoute: boolean, isExternal?: boolean) => {
    if (isExternal || isRoute) {
      setMobileMenuOpen(false)
      return
    }
    e.preventDefault()
    setMobileMenuOpen(false)

    if (isHomePage) {
      const targetId = href === '#' ? null : href.replace('#', '')
      const sectionName = targetId === 'experiences' ? 'experiences' : targetId === 'testimonials' ? 'testimonials' : targetId || 'home'
      activeSectionRef.current = sectionName
      setActiveSection(sectionName)
      clearClickLock()
      const timeoutId = window.setTimeout(() => {
        clickLockRef.current = null
      }, 900)
      clickLockRef.current = { target: sectionName, timeoutId }
      smoothScroll(targetId)
      return
    }

    const hash = href === '#' ? '' : href
    router.push(`/${hash}`)
  }

  // Animation variants for mobile menu
  const menuVariants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
  }

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 flex items-center justify-between md:justify-center">
          <div className="md:hidden pointer-events-auto z-50">
            <ThemeToggle />
          </div>

          {/* Desktop Floating Navigation Pill */}
          <div className="hidden md:block pointer-events-auto">
            <nav
              ref={navRef}
              className={`relative flex items-center gap-1 border border-slate-200/80 dark:border-white/10 rounded-full p-1.5 bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md shadow-xl shadow-slate-900/5 dark:shadow-black/40 transition-[min-width] duration-300 ease-out ${
                showIcons ? 'min-w-[280px]' : 'min-w-[520px]'
              }`}
            >
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 rounded-full bg-purple-500/10 dark:bg-purple-500/15 border border-purple-500/30 shadow-sm opacity-0 transition-[transform,width,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              />

              {navItems.map((item) => {
                const isActive = isItemActive(item)
                const resolvedHref = item.isRoute
                  ? item.href
                  : isHomePage
                    ? item.href
                    : `/${item.href === '#' ? '' : item.href}`

                return (
                  <a
                    key={item.name}
                    ref={(el) => {
                      itemRefs.current[item.name] = el
                    }}
                    href={resolvedHref}
                    onClick={(e) => handleNavClick(e, item.href, item.isRoute, item.isExternal)}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className={`relative z-10 px-2.5 sm:px-3.5 lg:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold tracking-tight transition-colors flex items-center justify-center min-w-[56px] sm:min-w-[64px] lg:min-w-[72px] cursor-pointer rounded-full ${
                      isActive 
                        ? 'text-purple-500 dark:text-purple-400 font-extrabold' 
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {showIcons ? (
                      <span className="flex items-center justify-center">
                        <item.icon className="w-4 h-4" />
                        <span className="sr-only">{item.name}</span>
                      </span>
                    ) : (
                      <span className="whitespace-nowrap">{item.name}</span>
                    )}
                  </a>
                )
              })}
            </nav>
          </div>

          <div className="hidden md:block pointer-events-auto absolute right-6 sm:right-8 lg:right-12">
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden pointer-events-auto relative z-50 p-3 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-md text-slate-800 dark:text-white cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-[45] bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md flex flex-col justify-center items-center pointer-events-auto"
          >
            <ul className="flex flex-col items-center space-y-6">
              {navItems.map((item) => {
                const isActive = isItemActive(item)
                const resolvedHref = item.isRoute
                  ? item.href
                  : isHomePage
                    ? item.href
                    : `/${item.href === '#' ? '' : item.href}`

                return (
                  <motion.li key={item.name} variants={itemVariants}>
                    <a
                      href={resolvedHref}
                      onClick={(e) => handleNavClick(e, item.href, item.isRoute, item.isExternal)}
                      target={item.isExternal ? "_blank" : undefined}
                      rel={item.isExternal ? "noopener noreferrer" : undefined}
                      className={`flex items-center gap-4 text-2xl font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'text-purple-500 dark:text-purple-400 scale-105'
                          : 'text-slate-800 dark:text-slate-200 hover:text-slate-500'
                      }`}
                    >
                      <item.icon className="w-6 h-6 opacity-80" />
                      {item.name}
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
