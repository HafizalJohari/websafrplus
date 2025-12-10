import { MetadataRoute } from 'next'

// Required for static export
export const dynamic = 'force-static'

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://safrplus.dev'

// Blog post slugs - extracted from blogPosts object
const blogPostSlugs = [
  'safr-tronius-trl-level-5-6-achievement',
  'future-of-ai-in-software-development',
  'building-scalable-web-applications-nextjs-14',
  'devops-best-practices-modern-teams',
  'optimizing-database-performance-production',
  'security-best-practices-web-applications',
  'microservices-architecture-when-how',
  'react-performance-optimization-techniques',
  'api-design-principles-modern-applications',
  'cloud-migration-strategies-legacy-applications',
]

// Changelog project slugs
const changelogSlugs = [
  'safr-trionus',
  'branchly',
  'lclv',
  'ambitionos',
  'ai-school-scheduler',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date()

  // Static pages with high priority
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/projects/`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/changelog/`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy/`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms/`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // Blog post pages
  const blogPages: MetadataRoute.Sitemap = blogPostSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}/`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Changelog project pages
  const changelogPages: MetadataRoute.Sitemap = changelogSlugs.map((slug) => ({
    url: `${baseUrl}/changelog/${slug}/`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...blogPages, ...changelogPages]
}

