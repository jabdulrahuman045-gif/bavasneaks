"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2, Download, Share2, Heart } from "lucide-react"
import type { GeneratedDesign } from "@/lib/ai-generation"

interface DesignCanvasProps {
  design: GeneratedDesign | null
  isGenerating: boolean
  onSave?: (design: GeneratedDesign) => void
  onShare?: (design: GeneratedDesign) => void
}

export function DesignCanvas({ design, isGenerating, onSave, onShare }: DesignCanvasProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Design Preview</CardTitle>
          {design && <Badge variant={design.status === "completed" ? "default" : "secondary"}>{design.status}</Badge>}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Canvas Area */}
        <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden">
          {isGenerating ? (
            <div className="text-center space-y-4">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto" />
              <div className="space-y-2">
                <p className="font-medium text-gray-700">Generating your design...</p>
                <p className="text-sm text-gray-500">This may take a few moments</p>
              </div>
            </div>
          ) : design && design.imageUrl ? (
            <div className="relative w-full h-full">
              <img
                src={design.imageUrl || "/placeholder.svg"}
                alt={design.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=400&width=400&text=Failed+to+load"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
            </div>
          ) : (
            <div className="text-center space-y-4 p-8">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8 text-gray-400" />
              </div>
              <div className="space-y-2">
                <p className="font-medium text-gray-700">Ready to create?</p>
                <p className="text-sm text-gray-500">Describe your dream sneaker and watch AI bring it to life</p>
              </div>
            </div>
          )}
        </div>

        {/* Design Details */}
        {design && (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">{design.name}</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-600">Style:</span>
                  <p className="capitalize">{design.prompt.style}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Material:</span>
                  <p className="capitalize">{design.prompt.material}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Colors:</span>
                  <p className="capitalize">{design.prompt.colors}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Vibe:</span>
                  <p className="capitalize">{design.prompt.vibe}</p>
                </div>
              </div>
            </div>

            <div>
              <span className="font-medium text-gray-600 text-sm">Description:</span>
              <p className="text-sm text-gray-700 mt-1">{design.prompt.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4 border-t">
              <Button onClick={() => onSave?.(design)} className="flex-1" disabled={design.status !== "completed"}>
                <Download className="w-4 h-4 mr-2" />
                Save Design
              </Button>
              <Button variant="outline" onClick={() => onShare?.(design)} disabled={design.status !== "completed"}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
