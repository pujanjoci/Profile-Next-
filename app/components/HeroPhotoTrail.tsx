'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState, type RefObject } from 'react'
import ImageTrail, { ImageTrailItem } from '@/components/fancy/image/image-trail'
import { GALLERY_POSTS, type GalleryPost } from '@/app/data/gallery'

const ASPECT_CARD_META: Record<
  GalleryPost['aspect'],
  { className: string; width: number; height: number; sizes: string }
> = {
  landscape: {
    className: 'w-[184px] h-[116px] lg:w-[216px] lg:h-[136px]',
    width: 216,
    height: 136,
    sizes: '220px',
  },
  square: {
    className: 'w-[136px] h-[136px] lg:w-[152px] lg:h-[152px]',
    width: 152,
    height: 152,
    sizes: '160px',
  },
  portrait: {
    className: 'w-[128px] h-[160px] lg:w-[144px] lg:h-[180px]',
    width: 144,
    height: 180,
    sizes: '160px',
  },
}

interface HeroPhotoTrailProps {
  containerRef: RefObject<HTMLElement | null>
}

/**
 * Renders @fancy/image-trail strictly inside the Hero section and outside the
 * invisible central showcase exclusion circle (no visible line is drawn).
 * Defers mounting trail nodes until browser idle or first pointer move so
 * initial Hero LCP paint stays uncontested.
 */
export default function HeroPhotoTrail({ containerRef }: HeroPhotoTrailProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let activated = false
    const activate = () => {
      if (activated) return
      activated = true
      setReady(true)
    }

    const onFirstPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') activate()
    }
    window.addEventListener('pointermove', onFirstPointer, {
      passive: true,
      once: true,
    })

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(activate, { timeout: 900 })
      return () => {
        window.removeEventListener('pointermove', onFirstPointer)
        window.cancelIdleCallback(idleId)
      }
    }

    const timerId = window.setTimeout(activate, 900)
    return () => {
      window.removeEventListener('pointermove', onFirstPointer)
      window.clearTimeout(timerId)
    }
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

  if (!ready) return null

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
        {GALLERY_POSTS.map((post) => {
          const meta = ASPECT_CARD_META[post.aspect]
          return (
            <ImageTrailItem
              key={post.id}
              className={`${meta.className} rounded-2xl overflow-hidden shadow-2xl shadow-black/25 dark:shadow-black/60 ring-1 ring-black/10 dark:ring-white/15 bg-neutral-100 dark:bg-neutral-900`}
            >
              <Image
                src={post.src}
                alt=""
                width={meta.width}
                height={meta.height}
                sizes={meta.sizes}
                quality={75}
                draggable={false}
                className="w-full h-full object-cover"
              />
            </ImageTrailItem>
          )
        })}
      </ImageTrail>
    </div>
  )
}
