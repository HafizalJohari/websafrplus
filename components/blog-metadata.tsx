import { Metadata } from "next"

interface BlogMetadataProps {
  title: string
  description: string
  author?: string
  publishedTime?: string
  modifiedTime?: string
  tags?: string[]
  image?: string
  url?: string
}

export function generateBlogMetadata({
  title,
  description,
  author = "SAFR+ Team",
  publishedTime,
  modifiedTime,
  tags = [],
  image = "/placeholder.jpg",
  url
}: BlogMetadataProps): Metadata {
  return {
    title,
    description,
    authors: [{ name: author }],
    keywords: tags,
    openGraph: {
      title,
      description,
      type: "article",
      authors: [author],
      publishedTime,
      modifiedTime,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      url,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}

export function generateBlogListMetadata(): Metadata {
  return {
    title: "Blog & Insights | SAFR+",
    description: "Discover the latest trends, best practices, and insights in software development, AI automation, and digital transformation.",
    openGraph: {
      title: "Blog & Insights | SAFR+",
      description: "Discover the latest trends, best practices, and insights in software development, AI automation, and digital transformation.",
      type: "website",
      images: [
        {
          url: "/placeholder.jpg",
          width: 1200,
          height: 630,
          alt: "SAFR+ Blog",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Blog & Insights | SAFR+",
      description: "Discover the latest trends, best practices, and insights in software development, AI automation, and digital transformation.",
      images: ["/placeholder.jpg"],
    },
  }
} 