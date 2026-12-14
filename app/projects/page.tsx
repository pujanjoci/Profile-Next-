import Header from '../components/Header'
import Footer from '../components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import GooglePhotosProjects from './components/GooglePhotosProjects'

export default function ProjectsPage() {
  return (
    <div className="min-h-screen w-full bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />
      <Header />

      <main>
        <GooglePhotosProjects />
      </main>

      <Footer />
    </div>
  )
}
