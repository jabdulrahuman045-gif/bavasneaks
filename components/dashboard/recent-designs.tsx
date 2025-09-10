"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Eye, Share2, Download } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { GeneratedDesign } from "@/lib/ai-generation"
import { formatDistanceToNow } from "date-fns"

interface RecentDesignsProps {
  designs: GeneratedDesign[]
  onViewDesign?: (design: GeneratedDesign) => void
  onShareDesign?: (design: GeneratedDesign) => void
  onDownloadDesign?: (design: GeneratedDesign) => void
}

export function RecentDesigns({ designs, onViewDesign, onShareDesign, onDownloadDesign }: RecentDesignsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 hover:bg-green-200"
      case "generating":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
      case "failed":
        return "bg-red-100 text-red-700 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-200"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Designs</CardTitle>
        <CardDescription>Your latest sneaker creations</CardDescription>
      </CardHeader>
      <CardContent>
        {designs.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No designs yet</p>
            <Button>Create Your First Design</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {designs.slice(0, 5).map((design) => (
              <div key={design.id} className="flex items-center space-x-4 p-4 rounded-lg border hover:bg-gray-50">
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={design.imageUrl || "/placeholder.svg?height=64&width=64"}
                    alt={design.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium truncate">{design.name}</h4>
                    <Badge className={getStatusColor(design.status)}>{design.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate mb-1">{design.prompt.description}</p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <span className="capitalize">{design.prompt.style}</span>
                    <span className="mx-1">•</span>
                    <span className="capitalize">{design.prompt.vibe}</span>
                    <span className="mx-1">•</span>
                    <span>{formatDistanceToNow(new Date(design.createdAt), { addSuffix: true })}</span>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDesign?.(design)}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onShareDesign?.(design)}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Design
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDownloadDesign?.(design)}>
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
