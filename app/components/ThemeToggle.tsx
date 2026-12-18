'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

type Theme = 'light' | 'dark'

interface ViewTransitionLike {
  ready: Promise<void>
  finished: Promise<void>
}

interface ViewTransitionDocument {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'

  const storedTheme = window.localStorage.getItem('theme')
  if (storedTheme === 'light' || storedTheme === 'dark') return storedTheme

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())
  const isTransitioningRef = useRef(false)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const handleThemeChange = (event: Event) => {
      const nextTheme = (event as CustomEvent<Theme>).detail
      if (nextTheme === 'light' || nextTheme === 'dark') {
        setTheme(nextTheme)
      }
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'theme' && (event.newValue === 'light' || event.newValue === 'dark')) {
        setTheme(event.newValue)
      }
    }

    window.addEventListener('themechange', handleThemeChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener('themechange', handleThemeChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const commitTheme = (nextTheme: Theme) => {
    setTheme(nextTheme)
    window.localStorage.setItem('theme', nextTheme)
    window.dispatchEvent(new CustomEvent('themechange', { detail: nextTheme }))
    applyTheme(nextTheme)
  }

  const runFallbackCircle = (
    x: number,
    y: number,
    maxR: number,
    nextTheme: Theme
  ) => {
    const overlay = document.createElement('div')
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden;'

    const circle = document.createElement('div')
    const diameter = Math.ceil(maxR * 2)
    const bg = nextTheme === 'dark' ? '#0a0a0a' : '#ffffff'
    circle.style.cssText = `position:absolute;left:${x - diameter / 2}px;top:${
      y - diameter / 2
    }px;width:${diameter}px;height:${diameter}px;border-radius:9999px;background:${bg};transform:scale(0);transform-origin:center;will-change:transform,opacity;`

    overlay.appendChild(circle)
    document.body.appendChild(overlay)

    const expand = circle.animate(
      [{ transform: 'scale(0)' }, { transform: 'scale(1)' }],
      { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    )

    window.setTimeout(() => {
      commitTheme(nextTheme)
    }, 240)

    expand.finished
      .then(() => {
        const fade = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 240,
          easing: 'ease-out',
          fill: 'forwards',
        })
        return fade.finished
      })
      .catch(() => {})
      .finally(() => {
        overlay.remove()
        isTransitioningRef.current = false
      })
  }

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (isTransitioningRef.current) return
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const maxR = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const doc = document as unknown as ViewTransitionDocument
    if (typeof doc.startViewTransition !== 'function') {
      isTransitioningRef.current = true
      runFallbackCircle(x, y, maxR, nextTheme)
      return
    }

    isTransitioningRef.current = true
    document.documentElement.classList.add('theme-ink-transition')

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        commitTheme(nextTheme)
      })
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxR}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 600,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      })
      .catch(() => {})

    transition.finished.finally(() => {
      document.documentElement.classList.remove('theme-ink-transition')
      isTransitioningRef.current = false
    })
  }

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`group inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-900/10 bg-white/75 text-neutral-800 shadow-lg shadow-neutral-900/5 backdrop-blur-xl transition hover:bg-white active:scale-95 cursor-pointer dark:border-white/10 dark:bg-neutral-950/75 dark:text-neutral-100 dark:shadow-black/20 dark:hover:bg-neutral-900 ${className}`}
    >
      {isDark ? (
        <Sun className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  )
}
