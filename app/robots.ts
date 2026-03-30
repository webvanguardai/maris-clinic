import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: 'https://maris-clinic.vercel.app/sitemap.xml',
    host: 'https://maris-clinic.vercel.app',
  }
}
