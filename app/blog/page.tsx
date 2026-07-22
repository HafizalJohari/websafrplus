"use client"

import Link from "next/link"
import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Calendar, Clock, User, Tag, Search } from "lucide-react"
import { BlogPostCard } from "@/components/blog-post-card"
import { BlogSearch } from "@/components/blog-search"
import { BlogNewsletter } from "@/components/blog-newsletter"

// Mock blog data - replace with real data from your CMS or API
const featuredPosts = [
  {
    id: -5,
    slug: "bila-sejarah-bertemu-teknologi",
    title: "Bila Sejarah Bertemu Teknologi: Bukan Sekadar Coding",
    excerpt: "Minggu lepas, team SAFR+ masuk ke bilik arkib sebuah agensi kerajaan. Klien tanya, 'Boleh ke AI baca tulisan tangan lama ni?' Kami guna OCR & AI Recognition untuk convert fail fizikal ke digital assets yang boleh dicari dalam 0.5 saat.",
    author: "SAFR+ Team",
    date: "2025-01-20",
    readTime: "5 min read",
    category: "AI & Innovation",
    image: "/archive.jpg",
    featured: true
  },
  {
    id: -4,
    slug: "midnight-automation-n8n-workflow",
    title: "PUKUL 3 PAGI: MASA ANDA TIDUR, 'STAF' NI TENGAH BUAT KERJA.",
    excerpt: "Suasana gelap, ofis sunyi. Tapi nampak tak cahaya biru kat skrin tu? Itu tandanya bisnes sedang berjalan autopilot. Dengan SAFR+ Automation, kami tukar 2 jam kerja manual jadi 2 saat kerja robot.",
    author: "SAFR+ Team",
    date: "2025-01-19",
    readTime: "4 min read",
    category: "AI & Innovation",
    image: "/n8n.jpg",
    featured: true
  },
  {
    id: -3,
    slug: "stop-burning-cash-automate-your-business",
    title: "STOP BURNING CASH. AUTOMATE YOUR BUSINESS.",
    excerpt: "Ramai CEO bangga cakap pakai Excel je untuk jimat kos. Tapi bila kira balik, kos manual mereka 3x ganda lebih mahal dari harga sistem automasi! SAFR+ Technology: AUTOMATE OR EVAPORATE.",
    author: "SAFR+ Team",
    date: "2025-01-18",
    readTime: "4 min read",
    category: "AI & Innovation",
    image: "/burn-cash.jpg",
    featured: true
  },
  {
    id: -2,
    slug: "safr-plus-chart-analyzer-free",
    title: "STOP TRADING BUTA TULI. BIAR AI BACA MARKET UNTUK ANDA.",
    excerpt: "Nak profit konsisten tapi selalu kecundang bila baca market sentiment? Gunakan SAFR+ Chart Analyzer - AI Co-Pilot yang memberi anda 'unfair advantage' sebenar dalam pasaran. Dan berita paling gila? IA PERCUMA.",
    author: "SAFR+ Team",
    date: "2025-01-17",
    readTime: "3 min read",
    category: "AI & Innovation",
    image: "/safr+ chart analyzer.png",
    featured: true
  },
  {
    id: -1,
    slug: "safr-plus-tronius-teaser-2",
    title: "SAFR+ TRIONUS Teaser 2",
    excerpt: "Aset syarikat berterabur? Data tak tally? Kami sedang siapkan solusi muktamad untuk Enterprise Asset Management. SAFR+ TRIONUS. Total Control. Zero Chaos.",
    author: "SAFR+ Team",
    date: "2025-01-16",
    readTime: "2 min read",
    category: "AI & Innovation",
    image: "/TRIONUS.jpg",
    featured: true
  },
  {
    id: 0,
    slug: "safr-plus-teaser",
    title: "SAFR+ Teaser",
    excerpt: "Sesuatu yang bakal mengubah cara organisasi anda bekerja sedang diibangunkan di lab SAFR+. Lupakan cara lama. Era automasi pintar bakal tiba.",
    author: "SAFR+ Team",
    date: "2025-01-15",
    readTime: "2 min read",
    category: "AI & Innovation",
    image: "/future-of-automation-teaser.jpg",
    featured: true
  },
  {
    id: 1,
    slug: "safr-tronius-trl-level-5-6-achievement",
    title: "SAFR+ TRIONUS Achieves TRL Level 5/6: A Major Milestone in AI Development",
    excerpt: "SAFR+ TRIONUS has successfully reached Technology Readiness Level 5/6, marking a significant advancement in our AI-powered software development platform.",
    author: "SAFR+ Team",
    date: "2025-07-23",
    readTime: "6 min read",
    category: "AI & Innovation",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.11.14%E2%80%AFPM-pwrs41VbilS6vcop6sxXhmobNr129G.png",
    featured: true
  },
  {
    id: 2,
    slug: "future-of-ai-in-software-development",
    title: "The Future of AI in Software Development",
    excerpt: "Exploring how artificial intelligence is revolutionizing the way we build and deploy software applications.",
    author: "SAFR+ Team",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "AI & Automation",
    image: "/placeholder.jpg",
    featured: true
  },
  {
    id: 3,
    slug: "building-scalable-web-applications-nextjs-14",
    title: "Building Scalable Web Applications with Next.js 14",
    excerpt: "A comprehensive guide to creating high-performance web applications using the latest Next.js features.",
    author: "SAFR+ Team",
    date: "2024-01-10",
    readTime: "8 min read",
    category: "Web Development",
    image: "/placeholder.jpg",
    featured: true
  }
]

const recentPosts = [
  {
    id: 4,
    slug: "devops-best-practices-modern-teams",
    title: "DevOps Best Practices for Modern Teams",
    excerpt: "Essential DevOps strategies and tools that every development team should implement for better collaboration.",
    author: "SAFR+ Team",
    date: "2024-01-05",
    readTime: "6 min read",
    category: "DevOps",
    image: "/placeholder.jpg",
    featured: false
  },
  {
    id: 5,
    slug: "optimizing-database-performance-production",
    title: "Optimizing Database Performance in Production",
    excerpt: "Learn the best practices for database optimization and monitoring in production environments.",
    author: "SAFR+ Team",
    date: "2024-01-03",
    readTime: "4 min read",
    category: "Database",
    image: "/placeholder.jpg",
    featured: false
  },
  {
    id: 6,
    slug: "security-best-practices-web-applications",
    title: "Security Best Practices for Web Applications",
    excerpt: "Essential security measures every developer should implement to protect their web applications.",
    author: "SAFR+ Team",
    date: "2023-12-28",
    readTime: "7 min read",
    category: "Security",
    image: "/placeholder.jpg",
    featured: false
  },
  {
    id: 7,
    slug: "microservices-architecture-when-how",
    title: "Microservices Architecture: When and How to Use It",
    excerpt: "Understanding when microservices make sense and how to implement them effectively.",
    author: "SAFR+ Team",
    date: "2023-12-20",
    readTime: "9 min read",
    category: "Architecture",
    image: "/placeholder.jpg",
    featured: false
  },
  {
    id: 8,
    slug: "react-performance-optimization-techniques",
    title: "React Performance Optimization Techniques",
    excerpt: "Advanced techniques to optimize React applications for better performance and user experience.",
    author: "SAFR+ Team",
    date: "2023-12-15",
    readTime: "6 min read",
    category: "Frontend",
    image: "/placeholder.jpg",
    featured: false
  },
  {
    id: 9,
    slug: "api-design-principles-modern-applications",
    title: "API Design Principles for Modern Applications",
    excerpt: "Best practices for designing clean, scalable, and maintainable APIs.",
    author: "SAFR+ Team",
    date: "2023-12-10",
    readTime: "5 min read",
    category: "API Design",
    image: "/placeholder.jpg",
    featured: false
  },
  {
    id: 10,
    slug: "cloud-migration-strategies-legacy-applications",
    title: "Cloud Migration Strategies for Legacy Applications",
    excerpt: "A step-by-step guide to migrating legacy applications to modern cloud platforms.",
    author: "SAFR+ Team",
    date: "2023-12-05",
    readTime: "8 min read",
    category: "Cloud",
    image: "/placeholder.jpg",
    featured: false
  }
]

const categories = [
  "All",
  "AI & Automation",
  "Web Development",
  "DevOps",
  "Database",
  "Security",
  "Architecture",
  "Frontend",
  "API Design",
  "Cloud"
]

// Combine all posts for filtering - moved outside component for static export compatibility
// Sort by date (newest first) to ensure latest posts appear first
const allPosts = [...featuredPosts, ...recentPosts].sort((a, b) => {
  const dateA = new Date(a.date).getTime()
  const dateB = new Date(b.date).getTime()
  return dateB - dateA // Newest first
})

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  // Filter posts based on search query and selected category
  const filteredPosts = useMemo(() => {
    return allPosts.filter(post => {
      const matchesSearch = searchQuery === "" || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
      
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  // Separate featured and regular posts from filtered results
  const filteredFeaturedPosts = filteredPosts.filter(post => post.featured).slice(0, 3)
  // Show all posts in recent section, excluding the 3 already shown in featured
  const featuredPostIds = filteredFeaturedPosts.map(post => post.id)
  const filteredRecentPosts = filteredPosts.filter(post => !featuredPostIds.includes(post.id))

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <Badge 
              variant="secondary" 
              className="mb-4 bg-primary/10 text-primary border-primary/20"
            >
              Blog & Insights
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Latest Insights from
              <span className="text-primary"> SAFR+</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Discover the latest trends, best practices, and insights in software development, 
              AI automation, and digital transformation.
            </p>
            
            {/* Search and Filters */}
            <BlogSearch
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              categories={categories}
              totalResults={filteredPosts.length}
            />
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {filteredFeaturedPosts.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Featured Articles
              </h2>
              <p className="text-muted-foreground">
                Our most popular and insightful articles
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {filteredFeaturedPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} variant="featured" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Posts */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {searchQuery || selectedCategory !== "All" ? "Search Results" : "Recent Articles"}
            </h2>
            <p className="text-muted-foreground">
              {searchQuery || selectedCategory !== "All" 
                ? `Found ${filteredRecentPosts.length} articles` 
                : "Stay updated with our latest insights and tutorials"
              }
            </p>
          </div>
          
          {filteredRecentPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRecentPosts.map((post) => (
                  <BlogPostCard key={post.id} post={post} variant="default" />
                ))}
              </div>
              
            </>
          ) : (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No articles found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search terms or category filter
                </p>
                <Button 
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All")
                  }}
                >
                  Clear filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <BlogNewsletter />
        </div>
      </section>
    </div>
  )
} 