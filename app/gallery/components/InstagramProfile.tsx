'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  BadgeCheck,
  Bookmark,
  Grid3X3,
  Heart,
  Link as LinkIcon,
} from 'lucide-react'
import {
  GALLERY_HIGHLIGHTS,
  GALLERY_PROFILE,
  type GalleryPost,
} from '@/app/data/gallery'

interface InstagramProfileProps {
  posts: GalleryPost[]
  likedIds: Set<string>
  savedIds: Set<string>
  onOpenPost: (index: number) => void
}

export default function InstagramProfile({
  posts,
  likedIds,
  savedIds,
  onOpenPost,
}: InstagramProfileProps) {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts')

  const displayedPosts =
    activeTab === 'posts'
      ? posts.map((post, idx) => ({ post, originalIndex: idx }))
      : posts
          .map((post, idx) => ({ post, originalIndex: idx }))
          .filter(({ post }) => savedIds.has(post.id))

  return (
    <div className="max-w-[935px] mx-auto px-3 sm:px-6 pt-24 pb-20">
      <h1 className="sr-only">
        Design Gallery: UI, Branding &amp; Graphic Work by Pujan Joshi
      </h1>
      {/* Profile Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 mb-8 sm:mb-10 px-1">
        <div className="flex items-center gap-5 sm:block">
          <div className="relative h-20 w-20 sm:h-36 sm:w-36 rounded-full p-[3px] bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 shrink-0">
            <div className="relative h-full w-full rounded-full overflow-hidden ring-4 ring-white dark:ring-neutral-950">
              <Image
                src={GALLERY_PROFILE.avatar}
                alt={GALLERY_PROFILE.name}
                fill
                sizes="(max-width: 640px) 80px, 144px"
                priority
                className="object-cover"
              />
            </div>
          </div>

          {/* Mobile Title & Actions */}
          <div className="sm:hidden space-y-2.5">
            <div className="flex items-center gap-1.5">
              <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {GALLERY_PROFILE.username}
              </p>
              <BadgeCheck
                size={16}
                className="text-sky-500 fill-sky-500 stroke-white dark:stroke-neutral-950"
              />
            </div>
            <div className="flex items-center gap-2">
              <a
                href={GALLERY_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold transition-colors"
              >
                Follow
              </a>
              <Link
                href="/contact"
                className="px-4 py-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs font-semibold hover:opacity-85 transition-opacity"
              >
                Message
              </Link>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          {/* Desktop Title & Actions */}
          <div className="hidden sm:flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <p className="text-xl font-normal text-neutral-900 dark:text-neutral-100">
                {GALLERY_PROFILE.username}
              </p>
              <BadgeCheck
                size={18}
                className="text-sky-500 fill-sky-500 stroke-white dark:stroke-neutral-950"
              />
            </div>

            <div className="flex items-center gap-2">
              <a
                href={GALLERY_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-colors"
              >
                Follow
              </a>
              <Link
                href="/contact"
                className="px-5 py-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-sm font-semibold hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors"
              >
                Message
              </Link>
            </div>
          </div>

          {/* Bio */}
          <div className="text-sm space-y-1 text-neutral-800 dark:text-neutral-200">
            <p className="font-semibold text-neutral-900 dark:text-neutral-100">
              {GALLERY_PROFILE.name}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400 hover:underline pt-0.5"
            >
              <LinkIcon size={12} />
              <span>{GALLERY_PROFILE.websiteLabel}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Story Highlights */}
      <div className="flex items-center gap-5 sm:gap-8 overflow-x-auto pb-6 px-1">
        {GALLERY_HIGHLIGHTS.map((highlight) => {
          const targetIdx = posts.findIndex((p) => p.id === highlight.postId)
          return (
            <button
              key={highlight.id}
              type="button"
              onClick={() => {
                if (targetIdx >= 0) onOpenPost(targetIdx)
              }}
              className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
            >
              <span className="relative h-16 w-16 sm:h-[74px] sm:w-[74px] rounded-full p-[2px] border border-neutral-300 dark:border-neutral-700 group-hover:scale-105 transition-transform">
                <span className="block relative h-full w-full rounded-full overflow-hidden">
                  <Image
                    src={highlight.cover}
                    alt={highlight.label}
                    fill
                    sizes="74px"
                    className="object-cover"
                  />
                </span>
              </span>
              <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200">
                {highlight.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center justify-center gap-10 border-t border-neutral-200 dark:border-neutral-800 mb-3">
        <button
          type="button"
          onClick={() => setActiveTab('posts')}
          className={`flex items-center gap-1.5 py-3 text-xs font-semibold uppercase tracking-wider border-t-2 -mt-px transition-colors cursor-pointer ${
            activeTab === 'posts'
              ? 'border-neutral-900 dark:border-white text-neutral-900 dark:text-white'
              : 'border-transparent text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
          }`}
        >
          <Grid3X3 size={13} />
          <span>Posts</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('saved')}
          className={`flex items-center gap-1.5 py-3 text-xs font-semibold uppercase tracking-wider border-t-2 -mt-px transition-colors cursor-pointer ${
            activeTab === 'saved'
              ? 'border-neutral-900 dark:border-white text-neutral-900 dark:text-white'
              : 'border-transparent text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
          }`}
        >
          <Bookmark size={13} />
          <span>Saved ({savedIds.size})</span>
        </button>
      </div>

      {/* 3-Column Photo Grid */}
      {displayedPosts.length === 0 ? (
        <div className="py-16 text-center space-y-2 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-xl">
          <Bookmark size={28} className="mx-auto text-neutral-400" />
          <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            No saved photos yet
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Tap the bookmark icon on any post to collect it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1 sm:gap-1.5 md:gap-4">
          {displayedPosts.map(({ post, originalIndex }) => {
            const totalLikes = post.likes + (likedIds.has(post.id) ? 1 : 0)

            return (
              <button
                key={post.id}
                type="button"
                onClick={() => onOpenPost(originalIndex)}
                aria-label={`Open ${post.title}`}
                className="group relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-900 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <Image
                  src={post.src}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 33vw, 300px"
                  quality={75}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs sm:text-sm font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Heart size={18} className="fill-white" />
                    <span>{totalLikes}</span>
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
