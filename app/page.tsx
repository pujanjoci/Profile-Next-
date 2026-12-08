import Header from './components/Header'
import Hero from './components/Hero'
import LazyHomeSections from './components/LazyHomeSections'
import DepthFooterWrapper from './components/DepthFooterWrapper'
import ScrollToTop from './components/ScrollToTop'
import { Faq } from '@/components/Faq'
import { JsonLd } from '@/components/JsonLd'
import { projectsListSchema } from '@/lib/schema'

export default function Home() {
  return (
    <>
      <JsonLd data={projectsListSchema} />
      <ScrollToTop />
      <Header />
      <main className="relative">
        <Hero />
        <LazyHomeSections />
        <Faq />
        <DepthFooterWrapper contactId="contact" />
      </main>
    </>
  )
}
