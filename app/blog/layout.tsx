import { Metadata } from "next"

export const metadata: Metadata = {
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

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 