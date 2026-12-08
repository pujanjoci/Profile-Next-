'use client'

import dynamic from 'next/dynamic'
import About from './About'

const Projects = dynamic(() => import('./Projects'), {
  ssr: true,
})

const SkillsSection = dynamic(() => import('./SkillsSection'), {
  ssr: true,
})

const ServicesSection = dynamic(() => import('./ServicesSection'), {
  ssr: true,
})

const PortfolioExperiences = dynamic(() => import('./PortfolioExperiences'), {
  ssr: true,
})

const Testimonials = dynamic(() => import('./Testimonials'), {
  ssr: true,
})

export default function LazyHomeSections() {
  return (
    <>
      <About
        id="about"
        name="Pujan Joshi"
        bio="I'm a freelance web designer and frontend developer based in Bhaktapur, Nepal, building fast, thoughtful websites and web apps with Next.js, React, TypeScript, and Tailwind CSS."
        skills={[
          'React',
          'Next.js',
          'TypeScript',
          'Tailwind CSS',
          'HTML',
          'CSS',
          'JS',
          'MySQL',
          'Supabase',
          'Figma',
          'Git/GitHub',
          'Canva',
          'Photoshop',
        ]}
      />

      <Projects id="projects" />

      <SkillsSection id="skills" />

      <ServicesSection id="services" />

      <PortfolioExperiences id="experiences" />

      <Testimonials id="testimonials" />
    </>
  )
}
