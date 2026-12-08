'use client'

import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'

export default function ContactPage() {
  return (
    <main className="min-h-screen editorial-section overflow-x-hidden transition-colors duration-300">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <Header />
      <div className="pt-28 pb-2 editorial-container">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[var(--ed-muted)]">
            <li>
              <Link href="/" className="hover:text-purple-500 transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-purple-500 font-semibold">
              Contact
            </li>
          </ol>
        </nav>
      </div>
      <ContactSection headingLevel="h1" />
      <Footer />
    </main>
  )
}
