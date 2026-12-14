'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, type RefObject } from 'react'
import ImageTrail, { ImageTrailItem } from '@/components/fancy/image/image-trail'

const TRAIL_IMAGES = [
  '/images/profile-1.webp',
  '/images/profile-2.webp',
  '/images/profile-3.webp',
  '/images/profile-4.webp',
  '/images/profile-5.webp',
  '/images/profile-6.webp',
  '/images/profile-7.webp',
  '/images/profile-8.webp',
  '/images/profile-9.webp',
] as const

interface HeroPhotoTrailProps {
  containerRef: RefObject<HTMLElement | null>
}

/**
 * Renders @fancy/image-trail strictly inside the Hero section and outside the
 * invisible central showcase exclusion circle (no visible line is drawn).
 */
export default function HeroPhotoTrail({ containerRef }: HeroPhotoTrailProps) {
  useEffect(() => {
    const preload = () => {
      TRAIL_IMAGES.forEach((src) => {
        const img = new window.Image()
        img.src = src
      })
    }

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(preload, { timeout: 1500 })
      return () => window.cancelIdleCallback(idleId)
    }

    const timerId = window.setTimeout(preload, 800)
    return () => window.clearTimeout(timerId)
  }, [])

  const shouldTrigger = useCallback((x: number, y: number, rect: DOMRect) => {
    if (rect.width < 480) return false
    const cx = rect.width * 0.5
    const cy = rect.height * 0.68
    const exclusionRadius = Math.min(rect.height * 0.49, rect.width * 0.29)
    const dx = x - cx
    const dy = y - cy
    return dx * dx + dy * dy >= exclusionRadius * exclusionRadius
  }, [])

  const keyframes = useMemo(
    () => ({
      opacity: [0, 1, 1, 0],
      scale: [0.72, 1, 1, 0.85],
    }),
    []
  )

  const keyframesOptions = useMemo(
    () => ({
      duration: 0.7,
      times: [0, 0.14, 0.68, 1],
      ease: 'easeOut' as const,
    }),
    []
  )

  const trailElementAnimationKeyframes = useMemo(
    () => ({
      x: { duration: 0.32, type: 'tween' as const, ease: [0.22, 1, 0.36, 1] as const },
      y: { duration: 0.32, type: 'tween' as const, ease: [0.22, 1, 0.36, 1] as const },
    }),
    []
  )

  return (
    <div
      aria-hidden="true"
      className="hidden min-[480px]:block absolute inset-0 z-20 overflow-hidden pointer-events-none select-none"
    >
      <ImageTrail
        containerTargetRef={containerRef}
        shouldTrigger={shouldTrigger}
        threshold={60}
        intensity={0.45}
        repeatChildren={2}
        keyframes={keyframes}
        keyframesOptions={keyframesOptions}
        trailElementAnimationKeyframes={trailElementAnimationKeyframes}
        className="relative h-full w-full overflow-hidden pointer-events-none select-none"
      >
        {TRAIL_IMAGES.map((src) => (
          <ImageTrailItem
            key={src}
            className="w-[128px] h-[160px] lg:w-[144px] lg:h-[180px] rounded-2xl overflow-hidden shadow-2xl shadow-black/25 dark:shadow-black/60 ring-1 ring-black/10 dark:ring-white/15 bg-neutral-100 dark:bg-neutral-900"
          >
            <Image
              src={src}
              alt=""
              width={144}
              height={180}
              unoptimized
              draggable={false}
              className="w-full h-full object-cover"
            />
          </ImageTrailItem>
        ))}
      </ImageTrail>
    </div>
  )
}
