import Header from '../components/Header'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import GooglePdfViewer from './components/GooglePdfViewer'

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#0E0E10] print:bg-white print:text-black">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Resume', path: '/resume' },
        ])}
      />
      <div className="print:hidden">
        <Header />
      </div>

      <section aria-label="Resume PDF Viewer">
        <GooglePdfViewer />
      </section>
    </main>
  )
}
