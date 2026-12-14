import { SITE_URL } from '@/lib/seo'

export const RESUME_FILE = {
  filename: 'Resume_Pujan-Joshi.pdf',
  pdfUrl: '/resume/Resume_Pujan-Joshi.pdf',
  sizeLabel: '66 KB',
  pages: 2,
  format: 'A4 Portrait',
  updated: '2026',
} as const

export const RESUME_CONTACT = {
  name: 'Pujan Joshi',
  title: 'Web Designer & Full-Stack Developer',
  email: 'pujanjoci01@gmail.com',
  phone: '+977 9860928584',
  phoneHref: 'tel:+9779860928584',
  websiteLabel: 'www.pujan-joshi.com.np',
  websiteUrl: SITE_URL,
  githubLabel: 'github.com/pujanjoci',
  githubUrl: 'https://github.com/pujanjoci',
  location: 'Bhaktapur, Katunje — Nepal',
} as const

export const RESUME_SUMMARY =
  'Passionate, performance-focused Web Designer and Developer with over 5 years of hands-on coding experience. Specialized in architecting fast, mobile-first, and search-optimized web platforms utilizing React, Next.js (App Router), TypeScript, and Tailwind CSS. Proven track record of transforming client visions into high-resolution visual layouts, interactive web simulations, and robust full-stack applications.'

export interface ResumeExperience {
  role: string
  company: string
  period: string
  location: string
  details: string[]
}

export const RESUME_EXPERIENCES: ResumeExperience[] = [
  {
    role: 'Freelance Web Developer & UI Designer',
    company: 'Freelance Client Solutions',
    period: '2026 – Present',
    location: 'Remote',
    details: [
      'WhiteZebra Consulting Pvt Ltd — Designed and engineered corporate web application & brand system (https://whitezebraconsulting.com/).',
      'Credit Scoring Web App — Developed interactive Credit Scoring Appraisal Web Application (https://las-credit-appraisal.vercel.app/). (Internal company project — showing initial templates only).',
      'VAT & Inventory Dashboard — Architected fullstack inventory management and automated VAT calculation system (https://vat-inventory.vercel.app/dashboard). (Internal company project — showing initial templates only).',
    ],
  },
  {
    role: 'WEB & Graphic Designer',
    company: 'Professional Edge Global',
    period: 'May 2025 – June 2026',
    location: 'Nepal',
    details: [
      'Designed, developed, and maintained core corporate web portals for main enterprise and sister companies.',
      'Engineered responsive marketing collateral and visual campaign assets driving digital branding consistency.',
      'Managed internal IT infrastructure, serving as primary point of contact for system maintenance and technical operations.',
    ],
  },
  {
    role: 'Graphic & Motion Graphic Designer (Intern)',
    company: 'Chainge Digital',
    period: 'Nov 2024 – Feb 2025',
    location: 'Kathmandu, NP',
    details: [
      'Produced digital design assets and video graphics for online marketing campaigns and web interfaces.',
      'Utilized Adobe Photoshop, Illustrator, Premiere Pro, and After Effects for visual storytelling.',
      'Collaborated with cross-functional creative teams to maintain brand identity across all media.',
    ],
  },
  {
    role: 'Web Designer (Internship)',
    company: 'Bisava Technology',
    period: 'Jul 2024 – Sep 2024',
    location: 'Nepal',
    details: [
      'Formulated brand style guidelines and responsive website frameworks ensuring typography and color harmony.',
    ],
  },
]

export interface ResumeSkillCategory {
  title: string
  skills: string[]
}

export const RESUME_SKILL_CATEGORIES: ResumeSkillCategory[] = [
  {
    title: 'Frontend Engineering',
    skills: [
      'React',
      'Next.js (App Router)',
      'TypeScript',
      'Tailwind CSS',
      'JavaScript (ES6+)',
      'HTML5 / CSS3',
    ],
  },
  {
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express', 'MySQL', 'Supabase', 'Socket.io'],
  },
  {
    title: 'Design & Creative Tools',
    skills: [
      'Figma',
      'UI/UX Design',
      'Canva',
      'Adobe Photoshop',
      'Illustrator',
      'Wireframing & Prototyping',
    ],
  },
  {
    title: 'Core Professional Competencies',
    skills: [
      'Technical Problem Solving',
      'Project Management',
      'Client Communication',
      'SEO & Performance Optimization',
      'Git Version Control',
    ],
  },
]

export interface ResumeProject {
  title: string
  role: string
  description: string
  tech: string[]
  liveUrl: string
  repoUrl: string
}

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    title: 'Archio Designs',
    role: 'Full-Stack Developer & UI/UX Designer',
    description:
      'Built a modern architectural and interior design showcase platform featuring high-resolution galleries, project case studies, and interactive design services.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'UI/UX'],
    liveUrl: 'https://archiodesigns.vercel.app/',
    repoUrl: 'https://github.com/pujanjoci/archiodesigns',
  },
  {
    title: 'Windows 11 Simulation',
    role: 'Frontend Engineer & Interface Architect',
    description:
      'Interactive browser replication of Windows 11 featuring resizable windows, Start menu, apps, and Zustand desktop state management.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
    liveUrl: 'https://window.pujan-joshi.com.np/',
    repoUrl: 'https://github.com/pujanjoci/windows',
  },
  {
    title: 'Modern E-Commerce Storefront',
    role: 'Full-Stack Developer',
    description:
      'High-performance online storefront featuring dynamic shopping cart, checkout flows, catalog filters, and user account management.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    liveUrl: 'https://e-commerce-phi-rust-72.vercel.app/',
    repoUrl: 'https://github.com/pujanjoci/E-Commerce',
  },
  {
    title: 'Imposter Game',
    role: 'Game Developer & UI Designer',
    description:
      'Suspenseful real-time multiplayer social deduction web game with Socket.io server connection management and animated voting screens.',
    tech: ['Next.js', 'React', 'Socket.io', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://imposter-game-ten-kappa.vercel.app/',
    repoUrl: 'https://github.com/pujanjoci/imposter-game',
  },
]

export interface ResumeEducation {
  degree: string
  institution: string
  period: string
  details: string
}

export const RESUME_EDUCATION: ResumeEducation[] = [
  {
    degree: 'Bachelors in Information Management (BIM)',
    institution: 'Nepal Commerce Campus',
    period: 'Graduated',
    details:
      'Comprehensive degree covering Information Technology, System Analysis, Database Management, and Software Engineering.',
  },
  {
    degree: '+2 Higher Secondary (Computer Science Major)',
    institution: 'VS Niketan School',
    period: 'Completed',
    details:
      'Focused on Fundamentals of Computer Science, C/C++ Programming, Database Systems, and Web Foundations.',
  },
]

export interface ResumeBookmark {
  id: string
  label: string
  page: 1 | 2
}

export const RESUME_BOOKMARKS: ResumeBookmark[] = [
  { id: 'sec-profile', label: 'Profile Summary', page: 1 },
  { id: 'sec-experience', label: 'Work Experience', page: 1 },
  { id: 'sec-skills', label: 'Technical Skills', page: 2 },
  { id: 'sec-projects', label: 'Selected Projects', page: 2 },
  { id: 'sec-education', label: 'Education', page: 2 },
]

export const RESUME_SEARCHABLE_TEXT = [
  RESUME_CONTACT.name,
  RESUME_CONTACT.title,
  RESUME_CONTACT.email,
  RESUME_CONTACT.phone,
  RESUME_CONTACT.websiteLabel,
  RESUME_CONTACT.githubLabel,
  RESUME_CONTACT.location,
  RESUME_SUMMARY,
  ...RESUME_EXPERIENCES.flatMap((e) => [e.role, e.company, e.period, e.location, ...e.details]),
  ...RESUME_SKILL_CATEGORIES.flatMap((c) => [c.title, ...c.skills]),
  ...RESUME_PROJECTS.flatMap((p) => [p.title, p.role, p.description, ...p.tech]),
  ...RESUME_EDUCATION.flatMap((ed) => [ed.degree, ed.institution, ed.period, ed.details]),
].join('\n')
