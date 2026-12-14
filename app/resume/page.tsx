import Header from '../components/Header'
import Footer from '../components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import AcrobatViewer from './components/AcrobatViewer'

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-neutral-100 dark:bg-neutral-950 transition-colors duration-300 print:bg-white print:text-black">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Resume', path: '/resume' },
        ])}
      />
      <div className="print:hidden">
        <Header />
      </div>

      <section
        aria-label="Resume PDF Viewer"
        className="pt-22 sm:pt-24 pb-16 px-2 sm:px-4 lg:px-6 max-w-[1400px] mx-auto print:p-0 print:max-w-none"
      >
        <AcrobatViewer />
      </section>

      <div className="print:hidden">
        <Footer />
      </div>
    </main>
  )
}
