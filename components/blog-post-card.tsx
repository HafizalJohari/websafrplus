import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"

interface BlogPost {
  id: number
  slug?: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  category: string
  image: string
  featured?: boolean
}

interface BlogPostCardProps {
  post: BlogPost
  variant?: "featured" | "default"
}

export function BlogPostCard({ post, variant = "default" }: BlogPostCardProps) {
  const isFeatured = variant === "featured"
  
  return (
    <Card className={`group hover:shadow-lg transition-all duration-300 ${
      isFeatured 
        ? "bg-card" 
        : "bg-card"
    }`}>
      <div className="relative overflow-hidden rounded-t-lg">
        <img
          src={post.image}
          alt={post.title}
          className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
            isFeatured ? "h-48" : "h-40"
          }`}
        />
        <div className="absolute top-4 left-4">
          <Badge className={isFeatured ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"}>
            {post.category}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {post.author}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(post.date).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {post.readTime}
          </div>
        </div>
        <Link 
          href={post.slug ? `/blog/${post.slug}` : "#"}
        >
          <CardTitle className={`font-bold text-foreground group-hover:text-primary transition-colors cursor-pointer ${
            isFeatured ? "text-xl" : "text-lg line-clamp-2"
          }`}>
            {post.title}
          </CardTitle>
        </Link>
        <CardDescription className="text-muted-foreground line-clamp-3">
          {post.excerpt}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <Link href={post.slug ? `/blog/${post.slug}` : "#"}>
          <Button 
            variant="ghost" 
            className="p-0 h-auto text-primary hover:text-primary/80 group-hover:translate-x-1 transition-transform"
          >
            Read more
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
} 