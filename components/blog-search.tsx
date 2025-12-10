"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, Filter, X } from "lucide-react"

interface BlogSearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCategory: string
  onCategoryChange: (category: string) => void
  categories: string[]
  totalResults: number
}

export function BlogSearch({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  totalResults
}: BlogSearchProps) {
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-4 py-3"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            onClick={() => onSearchChange("")}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Results Count */}
      <div className="text-center text-muted-foreground">
        {totalResults} article{totalResults !== 1 ? 's' : ''} found
        {(searchQuery || selectedCategory !== "All") && (
          <Button
            variant="ghost"
            size="sm"
            className="ml-2 text-primary hover:text-primary/80"
            onClick={() => {
              onSearchChange("")
              onCategoryChange("All")
            }}
          >
            Clear filters
          </Button>
        )}
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((category) => (
          <Badge 
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            className="cursor-pointer transition-colors"
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </Badge>
        ))}
      </div>
    </div>
  )
} 