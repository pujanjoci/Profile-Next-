'use client'

import Image, { type StaticImageData } from 'next/image'
import defaultProfileImage from '@/public/chatgpt-headshot.webp'
import { EditorialReveal } from './editorial/EditorialMotion'

export interface AboutProps {
  id?: string
  name?: string
  bio?: string
  skills?: string[]
  profileImage?: string | StaticImageData
  headingLevel?: 'h1' | 'h2'
  showExtendedBio?: boolean
}

export default function About({
  id = 'about',
  name = 'Pujan Joshi',
  bio,
  profileImage = defaultProfileImage,
  headingLevel = 'h2',
}: AboutProps) {
  const HeadingTag = headingLevel
  const displayName = name === 'Pujan' ? 'Pujan Joshi' : name

  return (
    <section
      id={id}
      className="editorial-section relative w-full overflow-hidden py-24 sm:py-28 md:py-36 border-t border-[var(--ed-border)] bg-[#fafafa] dark:bg-[var(--ed-bg)] transition-colors duration-300"
    >
      <div className="relative max-w-5xl mx-auto px-6 sm:px-10">
        {/* Subtle Oversized Background Watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-10 sm:-bottom-14 md:-bottom-20 left-1/2 -translate-x-1/2 z-0 font-display font-extrabold tracking-[-0.04em] leading-none whitespace-nowrap text-[clamp(5.25rem,17vw,12.5rem)] text-neutral-900/[0.045] dark:text-white/[0.04]"
        >
          About me.
        </span>

        {/* Two-Column Minimal Editorial Layout */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 lg:gap-20 items-center md:items-start">
          {/* Left Column: Framed Portrait */}
          <div className="md:col-span-6 lg:col-span-5 flex justify-center md:justify-end">
            <EditorialReveal className="w-full max-w-[360px] sm:max-w-[390px]">
              <figure className="bg-white dark:bg-neutral-900 p-2.5 sm:p-3 ring-1 ring-black/[0.04] dark:ring-white/10 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.22)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-neutral-800">
                  <Image
                    src={profileImage}
                    alt="Pujan Joshi, freelance web designer and frontend developer in Nepal"
                    fill
                    sizes="(max-width: 768px) 90vw, 400px"
                    className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
              </figure>
            </EditorialReveal>
          </div>

          {/* Right Column: Greeting & Bio */}
          <div className="md:col-span-6 lg:col-span-7 md:pt-8 lg:pt-12 max-w-md mx-auto md:mx-0">
            <EditorialReveal delay={0.08}>
              <HeadingTag className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.08] text-neutral-900 dark:text-neutral-50">
                <span className="block">Hello I&apos;m</span>
                <span className="font-custom block text-violet-700/45 dark:text-orange-400">{displayName}</span>
              </HeadingTag>

              <div className="mt-7 space-y-5 type-body text-neutral-600 dark:text-neutral-400">
                <p>
                  {bio ||
                    "I'm a freelance web designer and frontend developer based in Bhaktapur, Nepal, building fast, thoughtful websites and web apps with Next.js, React, TypeScript, and Tailwind CSS."}
                </p>
                <p>
                  With a background bridging frontend engineering and visual communication, I craft digital products ranging from interactive browser experiences and real-time apps to clean, high-converting corporate portals.
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
