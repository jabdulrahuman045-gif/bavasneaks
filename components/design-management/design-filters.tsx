"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, X } from "lucide-react"
import { STYLE_OPTIONS, MATERIAL_OPTIONS, VIBE_OPTIONS } from "@/lib/ai-generation"
import type { DesignFilter } from "@/lib/design-management"

interface DesignFiltersProps {
  filter: DesignFilter
  onFilterChange: (filter: DesignFilter) => void
  designStats?: {
    total: number
    approved: number
    pending: number
    rejected: number
    inReview: number
  }
}

export function DesignFilters({ filter, onFilterChange, designStats }: DesignFiltersProps) {
  const updateFilter = (key: keyof DesignFilter, value: string) => {
    onFilterChange({
      ...filter,
      [key]: value === "all" ? undefined : value,
    })
  }

  const clearFilters = () => {
    onFilterChange({})
  }

  const hasActiveFilters = Object.values(filter).some((value) => value && value !== "all")

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </CardTitle>
            <CardDescription>Filter and search designs</CardDescription>
          </div>
          {hasActiveFilters && (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              <X className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search">Search Designs</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              id="search"
              placeholder="Search by name, description, or style..."
              value={filter.search || ""}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={filter.status || "all"} onValueChange={(value) => updateFilter("status", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_review">In Review</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Style Filter */}
        <div className="space-y-2">
          <Label>Style</Label>
          <Select value={filter.style || "all"} onValueChange={(value) => updateFilter("style", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All styles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Styles</SelectItem>
              {STYLE_OPTIONS.map((style) => (
                <SelectItem key={style.value} value={style.value}>
                  {style.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Material Filter */}
        <div className="space-y-2">
          <Label>Material</Label>
          <Select value={filter.material || "all"} onValueChange={(value) => updateFilter("material", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All materials" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Materials</SelectItem>
              {MATERIAL_OPTIONS.map((material) => (
                <SelectItem key={material.value} value={material.value}>
                  {material.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Vibe Filter */}
        <div className="space-y-2">
          <Label>Vibe</Label>
          <Select value={filter.vibe || "all"} onValueChange={(value) => updateFilter("vibe", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All vibes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Vibes</SelectItem>
              {VIBE_OPTIONS.map((vibe) => (
                <SelectItem key={vibe.value} value={vibe.value}>
                  {vibe.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Design Stats */}
        {designStats && (
          <div className="space-y-3 pt-4 border-t">
            <Label>Design Statistics</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-center p-2 bg-gray-50 rounded">
                <div className="font-bold text-lg">{designStats.total}</div>
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
              <div className="text-center p-2 bg-green-50 rounded">
                <div className="font-bold text-lg text-green-600">{designStats.approved}</div>
                <div className="text-xs text-muted-foreground">Approved</div>
              </div>
              <div className="text-center p-2 bg-yellow-50 rounded">
                <div className="font-bold text-lg text-yellow-600">{designStats.pending}</div>
                <div className="text-xs text-muted-foreground">Pending</div>
              </div>
              <div className="text-center p-2 bg-blue-50 rounded">
                <div className="font-bold text-lg text-blue-600">{designStats.inReview}</div>
                <div className="text-xs text-muted-foreground">In Review</div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
