"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Eye, Share2, ShoppingCart, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { DesignWithStatus } from "@/lib/design-management"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"

interface DesignGridProps {
  designs: DesignWithStatus[]
  onViewDesign: (design: DesignWithStatus) => void
  onLikeDesign: (designId: string) => void
  onShareDesign: (design: DesignWithStatus) => void
  onOrderDesign?: (design: DesignWithStatus) => void
  showUserInfo?: boolean
}

export function DesignGrid({
  designs,
  onViewDesign,
  onLikeDesign,
  onShareDesign,
  onOrderDesign,
  showUserInfo = false,
}: DesignGridProps) {
  const [likedDesigns, setLikedDesigns] = useState<Set<string>>(new Set())

  const handleLike = (designId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    onLikeDesign(designId)
    setLikedDesigns((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(designId)) {
        newSet.delete(designId)
      } else {
        newSet.add(designId)
      }
      return newSet
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700 hover:bg-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
      case "rejected":
        return "bg-red-100 text-red-700 hover:bg-red-200"
      case "in_review":
        return "bg-blue-100 text-blue-700 hover:bg-blue-200"
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-200"
    }
  }

  if (designs.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Eye className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium mb-2">No designs found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or create a new design.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {designs.map((design) => (
        <Card
          key={design.id}
          className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
          onClick={() => onViewDesign(design)}
        >
          <div className="relative">
            {/* Design Image */}
            <div className="aspect-square bg-gray-100 overflow-hidden">
              <img
                src={design.imageUrl || "/placeholder.svg?height=300&width=300"}
                alt={design.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Overlay with actions */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-white/90 hover:bg-white"
                    onClick={(e) => {
                      e.stopPropagation()
                      onViewDesign(design)
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  {onOrderDesign && design.reviewStatus === "approved" && (
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={(e) => {
                        e.stopPropagation()
                        onOrderDesign(design)
                      }}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                <Badge className={getStatusColor(design.reviewStatus)}>{design.reviewStatus.replace("_", " ")}</Badge>
              </div>

              {/* Like Button */}
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                onClick={(e) => handleLike(design.id, e)}
              >
                <Heart
                  className={cn("w-4 h-4", likedDesigns.has(design.id) ? "fill-red-500 text-red-500" : "text-gray-600")}
                />
              </Button>
            </div>
          </div>

          <CardContent className="p-4">
            {/* Design Info */}
            <div className="space-y-2">
              <h3 className="font-semibold truncate">{design.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{design.prompt.description}</p>

              {/* Design Tags */}
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="text-xs">
                  {design.prompt.style}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {design.prompt.vibe}
                </Badge>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center">
                    <Heart className="w-3 h-3 mr-1" />
                    {design.likes}
                  </span>
                  <span className="flex items-center">
                    <Eye className="w-3 h-3 mr-1" />
                    {design.views}
                  </span>
                </div>
                <span>{formatDistanceToNow(new Date(design.createdAt), { addSuffix: true })}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex space-x-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation()
                      onShareDesign(design)
                    }}
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="ghost" onClick={(e) => e.stopPropagation()}>
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDesign(design)}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onShareDesign(design)}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Design
                    </DropdownMenuItem>
                    {onOrderDesign && design.reviewStatus === "approved" && (
                      <DropdownMenuItem onClick={() => onOrderDesign(design)}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Order Now
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
