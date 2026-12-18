"use client"

import React, { ElementType, HTMLAttributes, useCallback, useEffect, useMemo, useRef } from "react"
import type { DOMKeyframesDefinition, AnimationOptions } from "motion"
import { useAnimate } from "motion/react"

import { cn } from "@/lib/utils"

interface ImageTrailProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The content to be displayed
   */
  children: React.ReactNode

  /**
   * HTML Tag
   */
  as?: ElementType

  /**
   * Optional external container ref to track pointer movement without blocking pointer events.
   */
  containerTargetRef?: React.RefObject<HTMLElement | null>

  /**
   * Optional predicate to gate whether a pointer position inside the container should trigger trail items.
   */
  shouldTrigger?: (x: number, y: number, rect: DOMRect) => boolean

  /**
   * How much distance in pixels the mouse has to travel to trigger of an element to appear.
   */
  threshold?: number

  /**
   * The intensity for the momentum movement after showing the element. The value will be clamped > 0 and <= 1.0. Defaults to 0.3.
   */
  intensity?: number

  /**
   * Animation Keyframes for defining the animation sequence. Example: { scale: [0, 1, 1, 0] }
   */
  keyframes?: DOMKeyframesDefinition

  /**
   * Options for the animation/keyframes. Example: { duration: 1, times: [0, 0.1, 0.9, 1] }
   */
  keyframesOptions?: AnimationOptions

  /**
   * Animation keyframes for the x and y positions after showing the element. Describes how the element should try to arrive at the mouse position.
   */
  trailElementAnimationKeyframes?: {
    x?: AnimationOptions
    y?: AnimationOptions
  }

  /**
   * The number of times the children will be repeated. Defaults to 3.
   */
  repeatChildren?: number

  /**
   * The base zIndex for all elements. Defaults to 0.
   */
  baseZIndex?: number

  /**
   * Controls stacking order behavior.
   * - "new-on-top": newer elements stack above older ones (default)
   * - "old-on-top": older elements stay visually on top
   */
  zIndexDirection?: "new-on-top" | "old-on-top"
}

interface ImageTrailItemProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * HTML Tag
   */
  as?: ElementType

  /**
   * The content to be displayed
   */
  children: React.ReactNode
}

/**
 * Helper functions
 */
const MathUtils = {
  // linear interpolation
  lerp: (a: number, b: number, n: number) => (1 - n) * a + n * b,
  // distance between two points
  distance: (x1: number, y1: number, x2: number, y2: number) =>
    Math.hypot(x2 - x1, y2 - y1),
}

const ImageTrail = ({
  className,
  as = "div",
  children,
  containerTargetRef,
  shouldTrigger,
  threshold = 100,
  intensity = 0.3,
  keyframes,
  keyframesOptions,
  repeatChildren = 3,
  trailElementAnimationKeyframes = {
    x: { duration: 0.4, type: "tween", ease: "easeOut" },
    y: { duration: 0.4, type: "tween", ease: "easeOut" },
  },
  baseZIndex = 0,
  zIndexDirection = "new-on-top",
  ...props
}: ImageTrailProps) => {
  const allImages = useRef<HTMLElement[]>([])
  const itemSizes = useRef<{ width: number; height: number }[]>([])
  const currentId = useRef(0)
  const lastMousePos = useRef<{ x: number; y: number } | null>(null)
  const cachedMousePos = useRef<{ x: number; y: number } | null>(null)
  const [containerRef, animate] = useAnimate()
  const zCounterRef = useRef(0)

  const clampedIntensity = useMemo(
    () => Math.max(0.0001, Math.min(1, intensity)),
    [intensity]
  )

  const measureItems = useCallback(() => {
    const root = containerRef.current
    if (!root) return
    const items = Array.from(
      root.querySelectorAll(".image-trail-item")
    ) as HTMLElement[]
    allImages.current = items
    itemSizes.current = items.map((el) => ({
      width: el.offsetWidth || 144,
      height: el.offsetHeight || 180,
    }))
  }, [containerRef])

  useEffect(() => {
    measureItems()
    window.addEventListener("resize", measureItems, { passive: true })
    return () => window.removeEventListener("resize", measureItems)
  }, [measureItems, repeatChildren])

  const triggerAtPosition = useCallback(
    (clientX: number, clientY: number, rect: DOMRect) => {
      const mousePos = {
        x: clientX - rect.left,
        y: clientY - rect.top,
      }

      if (
        mousePos.x < 0 ||
        mousePos.y < 0 ||
        mousePos.x > rect.width ||
        mousePos.y > rect.height
      ) {
        lastMousePos.current = null
        cachedMousePos.current = null
        return
      }

      if (shouldTrigger && !shouldTrigger(mousePos.x, mousePos.y, rect)) {
        lastMousePos.current = null
        cachedMousePos.current = null
        return
      }

      if (!cachedMousePos.current) {
        cachedMousePos.current = { x: mousePos.x, y: mousePos.y }
      } else {
        cachedMousePos.current.x = MathUtils.lerp(
          cachedMousePos.current.x,
          mousePos.x,
          clampedIntensity
        )
        cachedMousePos.current.y = MathUtils.lerp(
          cachedMousePos.current.y,
          mousePos.y,
          clampedIntensity
        )
      }

      const distance = lastMousePos.current
        ? MathUtils.distance(
            mousePos.x,
            mousePos.y,
            lastMousePos.current.x,
            lastMousePos.current.y
          )
        : Infinity

      const items = allImages.current
      if (distance > threshold && items.length > 0) {
        const N = items.length
        const current = currentId.current % N
        const el = items[current]
        if (!el) return
        const size = itemSizes.current[current] ?? { width: 144, height: 180 }

        zCounterRef.current += 1
        el.style.zIndex = String(
          zIndexDirection === "new-on-top"
            ? baseZIndex + zCounterRef.current
            : baseZIndex - zCounterRef.current
        )

        const startX = cachedMousePos.current.x - size.width / 2
        const startY = cachedMousePos.current.y - size.height / 2
        const endX = mousePos.x - size.width / 2
        const endY = mousePos.y - size.height / 2

        animate(
          el,
          {
            x: [startX, endX],
            y: [startY, endY],
            ...keyframes,
          },
          {
            ...keyframesOptions,
            ...(trailElementAnimationKeyframes?.x
              ? { x: trailElementAnimationKeyframes.x }
              : {}),
            ...(trailElementAnimationKeyframes?.y
              ? { y: trailElementAnimationKeyframes.y }
              : {}),
          } as AnimationOptions
        )

        currentId.current = (current + 1) % N
        lastMousePos.current = { x: mousePos.x, y: mousePos.y }
      }
    },
    [
      animate,
      baseZIndex,
      clampedIntensity,
      keyframes,
      keyframesOptions,
      shouldTrigger,
      threshold,
      trailElementAnimationKeyframes,
      zIndexDirection,
    ]
  )

  useEffect(() => {
    const target = containerTargetRef?.current
    if (!target) return

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      const rect = target.getBoundingClientRect()
      if (
        e.clientY < Math.max(0, rect.top) ||
        e.clientY > Math.min(window.innerHeight, rect.bottom)
      ) {
        lastMousePos.current = null
        cachedMousePos.current = null
        return
      }
      triggerAtPosition(e.clientX, e.clientY, rect)
    }

    const handleMouseLeave = () => {
      lastMousePos.current = null
      cachedMousePos.current = null
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [containerTargetRef, triggerAtPosition])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerTargetRef) return
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    triggerAtPosition(e.clientX, e.clientY, rect)
  }

  const ElementTag = as ?? "div"

  return (
    <ElementTag
      className={cn("h-full w-full relative", className)}
      onMouseMove={containerTargetRef ? undefined : handleMouseMove}
      ref={containerRef}
      {...props}
    >
      {Array.from({ length: repeatChildren }).map((_, index) => (
        <React.Fragment key={index}>{children}</React.Fragment>
      ))}
    </ElementTag>
  )
}

export const ImageTrailItem = ({
  className,
  children,
  as = "div",
  ...props
}: ImageTrailItemProps) => {
  const ElementTag = as ?? "div"
  return (
    <ElementTag
      {...props}
      className={cn(
        "absolute top-0 left-0 will-change-transform opacity-0 pointer-events-none",
        className,
        "image-trail-item"
      )}
    >
      {children}
    </ElementTag>
  )
}

export default ImageTrail
