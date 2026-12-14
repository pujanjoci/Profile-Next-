'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import {
  BadgeCheck,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Send,
  X,
} from 'lucide-react'
import { GALLERY_PROFILE, type GalleryPost } from '@/app/data/gallery'

interface PostModalProps {
  posts: GalleryPost[]
  activeIndex: number | null
  likedIds: Set<string>
  savedIds: Set<string>
  onClose: () => void
  onChangeIndex: (index: number) => void
  onToggleLike: (postId: string, forceLike?: boolean) => void
  onToggleSave: (postId: string) => void
  onSharePost: (post: GalleryPost) => void
}

export default function PostModal({
  posts,
  activeIndex,
  likedIds,
  savedIds,
  onClose,
  onChangeIndex,
  onToggleLike,
  onToggleSave,
  onSharePost,
}: PostModalProps) {
  useEffect(() => {
    if (activeIndex === null) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % posts.length)
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + posts.length) % posts.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, onChangeIndex, onClose, posts.length])

  if (activeIndex === null) return null
  const post = posts[activeIndex]
  if (!post) return null

  const isLiked = likedIds.has(post.id)
  const isSaved = savedIds.has(post.id)
  const totalLikes = post.likes + (isLiked ? 1 : 0)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close post"
        className="fixed top-4 right-4 z-[110] h-10 w-10 rounded-full bg-black/60 text-white hover:bg-black/85 flex items-center justify-center cursor-pointer transition-colors"
      >
        <X size={20} />
      </button>

      {/* Prev / Next Navigation */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onChangeIndex((activeIndex - 1 + posts.length) % posts.length)
        }}
        aria-label="Previous post"
        className="hidden sm:flex fixed left-4 top-1/2 -translate-y-1/2 z-[110] h-10 w-10 rounded-full bg-white/90 dark:bg-neutral-800/90 text-neutral-900 dark:text-white shadow-lg items-center justify-center hover:scale-105 transition-transform cursor-pointer"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onChangeIndex((activeIndex + 1) % posts.length)
        }}
        aria-label="Next post"
        className="hidden sm:flex fixed right-4 top-1/2 -translate-y-1/2 z-[110] h-10 w-10 rounded-full bg-white/90 dark:bg-neutral-800/90 text-neutral-900 dark:text-white shadow-lg items-center justify-center hover:scale-105 transition-transform cursor-pointer"
      >
        <ChevronRight size={20} />
      </button>

      {/* Split Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[92vh] bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-[minmax(0,1.35fr)_360px] shadow-2xl"
      >
        {/* Left: Full Uncropped Media Stage */}
        <div
          onDoubleClick={() => onToggleLike(post.id, true)}
          className="relative bg-black min-h-[300px] h-[44vh] md:h-[78vh] flex items-center justify-center"
        >
          <Image
            src={post.src}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 95vw, 680px"
            quality={80}
            priority
            className="object-contain"
          />
        </div>

        {/* Right: Instagram Info Panel */}
        <div className="flex flex-col justify-between max-h-[46vh] md:max-h-[78vh] border-t md:border-t-0 md:border-l border-neutral-200 dark:border-neutral-800">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center gap-3 min-w-0">
              <span className="relative h-8 w-8 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 shrink-0">
                <span className="block relative h-full w-full rounded-full overflow-hidden ring-2 ring-white dark:ring-neutral-950">
                  <Image
                    src={GALLERY_PROFILE.avatar}
                    alt={GALLERY_PROFILE.name}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </span>
              </span>
              <div className="min-w-0">
                <span className="flex items-center gap-1 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {GALLERY_PROFILE.username}
                  <BadgeCheck
                    size={14}
                    className="text-sky-500 fill-sky-500 stroke-white dark:stroke-neutral-950"
                  />
                </span>
                <span className="flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                  <MapPin size={10} />
                  <span>{post.location}</span>
                </span>
              </div>
            </div>

            <span className="text-xs text-neutral-400 dark:text-neutral-500 shrink-0">
              {activeIndex + 1} / {posts.length}
            </span>
          </div>

          {/* Caption */}
          <div className="flex-1 overflow-y-auto px-4 py-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="relative h-8 w-8 rounded-full overflow-hidden shrink-0">
                <Image
                  src={GALLERY_PROFILE.avatar}
                  alt={GALLERY_PROFILE.name}
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-neutral-900 dark:text-neutral-100 leading-snug">
                  <span className="font-semibold mr-1.5">
                    {GALLERY_PROFILE.username}
                  </span>
                  <span className="text-neutral-800 dark:text-neutral-200">
                    {post.caption}
                  </span>
                </p>
                <span className="block text-xs text-neutral-400 dark:text-neutral-500">
                  {post.postedAt}
                </span>
              </div>
            </div>
          </div>

          {/* Actions & Likes */}
          <div className="border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  aria-label={isLiked ? 'Unlike post' : 'Like post'}
                  className="hover:opacity-70 active:scale-90 transition-all cursor-pointer"
                >
                  <Heart
                    size={22}
                    className={
                      isLiked
                        ? 'text-[#ff3040] fill-[#ff3040]'
                        : 'text-neutral-900 dark:text-neutral-100'
                    }
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onSharePost(post)}
                  aria-label="Share post"
                  className="hover:opacity-70 active:scale-90 transition-all cursor-pointer text-neutral-900 dark:text-neutral-100"
                >
                  <Send size={20} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(post.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save post'}
                className="hover:opacity-70 active:scale-90 transition-all cursor-pointer text-neutral-900 dark:text-neutral-100"
              >
                <Bookmark
                  size={21}
                  className={isSaved ? 'fill-neutral-900 dark:fill-neutral-100' : ''}
                />
              </button>
            </div>

            <p className="text-xs text-neutral-900 dark:text-neutral-100">
              Liked by <span className="font-semibold">{post.likedBy}</span> and{' '}
              <span className="font-semibold">
                {(totalLikes - 1).toLocaleString()} others
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
