import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion'],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'pujan-joshi.com.np',
          },
        ],
        destination: 'https://www.pujan-joshi.com.np/:path*',
        statusCode: 301,
      },
      {
        source: '/example',
        destination: '/',
        permanent: true,
      },
      {
        source: '/example/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index.html',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/contact.html',
        destination: '/contact',
        statusCode: 301,
      },
      {
        source: '/sitemap.html',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/SRC/pages/gallery.html',
        destination: '/gallery',
        statusCode: 301,
      },
      {
        source: '/SRC/pages/contact.html',
        destination: '/contact',
        statusCode: 301,
      },
      {
        source: '/SRC/pages/career.html',
        destination: '/resume',
        statusCode: 301,
      },
      {
        source: '/SRC/pages/education.html',
        destination: '/resume',
        statusCode: 301,
      },
      {
        source: '/SRC/pages/skills.html',
        destination: '/#skills',
        statusCode: 301,
      },
      {
        source: '/SRC/pages/hobbies.html',
        destination: '/about',
        statusCode: 301,
      },
      {
        source: '/SRC/pages/testimonials.html',
        destination: '/#testimonials',
        statusCode: 301,
      },
      {
        source: '/SRC/:path*',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/Assets/resume/resume.pdf',
        destination: '/resume/Resume_Pujan-Joshi.pdf',
        statusCode: 301,
      },
    ]
  },
};

export default nextConfig;
