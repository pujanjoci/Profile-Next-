'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import { GALLERY_POSTS, type GalleryPost } from '@/app/data/gallery'
import InstagramProfile from './components/InstagramProfile'
import PostModal from './components/PostModal'

export default function GalleryPage() {
  const [likedIds, setLikedIds] = useState<Set<string>>(() => new Set())
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set())
  const [activePostIndex, setActivePostIndex] = useState<number | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
    }, 2200)
  }, [])

  const handleToggleLike = useCallback((postId: string, forceLike = false) => {
    setLikedIds((prev) => {
      const next = new Set(prev)
      if (forceLike) {
        next.add(postId)
      } else if (next.has(postId)) {
        next.delete(postId)
      } else {
        next.add(postId)
      }
      return next
    })
  }, [])

  const handleToggleSave = useCallback((postId: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev)
      if (next.has(postId)) {
        next.delete(postId)
      } else {
        next.add(postId)
      }
      return next
    })
  }, [])

  const handleSharePost = useCallback(
    (post: GalleryPost) => {
      const shareUrl = `${window.location.origin}/gallery#post-${post.id}`
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(shareUrl).catch(() => {})
      }
      showToast('Link copied to clipboard')
    },
    [showToast]
  )

  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />
      <Header />

      <InstagramProfile
        posts={GALLERY_POSTS}
        likedIds={likedIds}
        savedIds={savedIds}
        onOpenPost={(idx) => setActivePostIndex(idx)}
      />

      <PostModal
        posts={GALLERY_POSTS}
        activeIndex={activePostIndex}
        likedIds={likedIds}
        savedIds={savedIds}
        onClose={() => setActivePostIndex(null)}
        onChangeIndex={(idx) => setActivePostIndex(idx)}
        onToggleLike={handleToggleLike}
        onToggleSave={handleToggleSave}
        onSharePost={handleSharePost}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      <Footer />
    </main>
  )
}
