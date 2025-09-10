"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CheckCircle, XCircle, Eye } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { PendingDesign } from "@/lib/admin-data"
import { formatDistanceToNow } from "date-fns"

interface DesignReviewCardProps {
  design: PendingDesign
  onApprove: (designId: string, notes?: string) => void
  onReject: (designId: string, notes: string) => void
}

export function DesignReviewCard({ design, onApprove, onReject }: DesignReviewCardProps) {
  const [reviewNotes, setReviewNotes] = useState("")
  const [isReviewing, setIsReviewing] = useState(false)

  const handleApprove = () => {
    setIsReviewing(true)
    onApprove(design.id, reviewNotes)
    setReviewNotes("")
    setIsReviewing(false)
  }

  const handleReject = () => {
    if (!reviewNotes.trim()) {
      alert("Please provide rejection notes")
      return
    }
    setIsReviewing(true)
    onReject(design.id, reviewNotes)
    setReviewNotes("")
    setIsReviewing(false)
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">{design.name}</CardTitle>
            <CardDescription>
              Created {formatDistanceToNow(new Date(design.createdAt), { addSuffix: true })}
            </CardDescription>
          </div>
          <Badge variant="secondary">{design.reviewStatus}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Design Preview */}
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={design.imageUrl || "/placeholder.svg?height=200&width=200"}
            alt={design.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Design Details */}
        <div className="space-y-2">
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
          <div>
            <span className="font-medium text-gray-600 text-sm">Description:</span>
            <p className="text-sm text-gray-700 mt-1">{design.prompt.description}</p>
          </div>
        </div>

        {/* Review Actions */}
        <div className="space-y-3 pt-4 border-t">
          <div>
            <Label htmlFor={`notes-${design.id}`}>Review Notes</Label>
            <Textarea
              id={`notes-${design.id}`}
              placeholder="Add your review comments..."
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleApprove} disabled={isReviewing} className="flex-1 bg-green-600 hover:bg-green-700">
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve
            </Button>
            <Button onClick={handleReject} disabled={isReviewing} variant="destructive" className="flex-1">
              <XCircle className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon">
                  <Eye className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{design.name}</DialogTitle>
                  <DialogDescription>Full design details and preview</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <img
                    src={design.imageUrl || "/placeholder.svg?height=400&width=400"}
                    alt={design.name}
                    className="w-full rounded-lg"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Design Specifications</h4>
                      <div className="space-y-1 text-sm">
                        <p>
                          <strong>Style:</strong> {design.prompt.style}
                        </p>
                        <p>
                          <strong>Material:</strong> {design.prompt.material}
                        </p>
                        <p>
                          <strong>Colors:</strong> {design.prompt.colors}
                        </p>
                        <p>
                          <strong>Vibe:</strong> {design.prompt.vibe}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Description</h4>
                      <p className="text-sm text-gray-700">{design.prompt.description}</p>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
