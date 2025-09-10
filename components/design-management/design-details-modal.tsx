"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Share2, ShoppingCart, Download, Calendar } from "lucide-react"
import type { DesignWithStatus, OrderRequest } from "@/lib/design-management"
import { formatDistanceToNow } from "date-fns"

interface DesignDetailsModalProps {
  design: DesignWithStatus | null
  isOpen: boolean
  onClose: () => void
  onLike: (designId: string) => void
  onShare: (design: DesignWithStatus) => void
  onOrder?: (orderRequest: OrderRequest) => void
  canOrder?: boolean
}

export function DesignDetailsModal({
  design,
  isOpen,
  onClose,
  onLike,
  onShare,
  onOrder,
  canOrder = true,
}: DesignDetailsModalProps) {
  const [showOrderForm, setShowOrderForm] = useState(false)
  const [orderForm, setOrderForm] = useState({
    quantity: 1,
    size: "",
    shippingAddress: "",
    specialInstructions: "",
  })

  if (!design) return null

  const handleOrder = () => {
    if (!onOrder || !orderForm.size || !orderForm.shippingAddress) return

    onOrder({
      designId: design.id,
      quantity: orderForm.quantity,
      size: orderForm.size,
      shippingAddress: orderForm.shippingAddress,
      specialInstructions: orderForm.specialInstructions,
    })

    setShowOrderForm(false)
    setOrderForm({
      quantity: 1,
      size: "",
      shippingAddress: "",
      specialInstructions: "",
    })
    onClose()
  }

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = design.imageUrl
    link.download = `${design.name}.png`
    link.click()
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">{design.name}</DialogTitle>
              <DialogDescription>
                Created {formatDistanceToNow(new Date(design.createdAt), { addSuffix: true })}
              </DialogDescription>
            </div>
            <Badge className={getStatusColor(design.reviewStatus)}>{design.reviewStatus.replace("_", " ")}</Badge>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Design Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={design.imageUrl || "/placeholder.svg?height=500&width=500"}
                alt={design.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={() => onLike(design.id)} variant="outline" className="flex-1">
                <Heart className="w-4 h-4 mr-2" />
                Like ({design.likes})
              </Button>
              <Button onClick={() => onShare(design)} variant="outline" className="flex-1">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button onClick={handleDownload} variant="outline">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Design Details */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="font-bold text-xl">{design.likes}</div>
                <div className="text-sm text-muted-foreground">Likes</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="font-bold text-xl">{design.views}</div>
                <div className="text-sm text-muted-foreground">Views</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="font-bold text-xl">{design.orderCount}</div>
                <div className="text-sm text-muted-foreground">Orders</div>
              </div>
            </div>

            {/* Design Specifications */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Design Specifications</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Style</Label>
                  <p className="capitalize">{design.prompt.style}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Material</Label>
                  <p className="capitalize">{design.prompt.material}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Colors</Label>
                  <p className="capitalize">{design.prompt.colors}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Vibe</Label>
                  <p className="capitalize">{design.prompt.vibe}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Description</Label>
              <p className="text-sm leading-relaxed">{design.prompt.description}</p>
            </div>

            {/* Review Information */}
            {design.reviewedBy && (
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Review Information</Label>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Reviewed by Admin</span>
                    <span className="text-xs text-muted-foreground flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {design.reviewedAt && formatDistanceToNow(new Date(design.reviewedAt), { addSuffix: true })}
                    </span>
                  </div>
                  {design.reviewNotes && <p className="text-sm text-muted-foreground">{design.reviewNotes}</p>}
                </div>
              </div>
            )}

            {/* Order Section */}
            {canOrder && design.reviewStatus === "approved" && onOrder && (
              <div className="space-y-4 pt-4 border-t">
                {!showOrderForm ? (
                  <Button
                    onClick={() => setShowOrderForm(true)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Order This Design
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <h4 className="font-semibold">Place Your Order</h4>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input
                          id="quantity"
                          type="number"
                          min="1"
                          max="10"
                          value={orderForm.quantity}
                          onChange={(e) =>
                            setOrderForm((prev) => ({ ...prev, quantity: Number.parseInt(e.target.value) || 1 }))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="size">Size</Label>
                        <Select
                          value={orderForm.size}
                          onValueChange={(value) => setOrderForm((prev) => ({ ...prev, size: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="US 7">US 7</SelectItem>
                            <SelectItem value="US 8">US 8</SelectItem>
                            <SelectItem value="US 9">US 9</SelectItem>
                            <SelectItem value="US 10">US 10</SelectItem>
                            <SelectItem value="US 11">US 11</SelectItem>
                            <SelectItem value="US 12">US 12</SelectItem>
                            <SelectItem value="US 13">US 13</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Shipping Address</Label>
                      <Textarea
                        id="address"
                        placeholder="Enter your complete shipping address..."
                        value={orderForm.shippingAddress}
                        onChange={(e) => setOrderForm((prev) => ({ ...prev, shippingAddress: e.target.value }))}
                        rows={3}
                      />
                    </div>

                    <div>
                      <Label htmlFor="instructions">Special Instructions (Optional)</Label>
                      <Textarea
                        id="instructions"
                        placeholder="Any special requests or instructions..."
                        value={orderForm.specialInstructions}
                        onChange={(e) => setOrderForm((prev) => ({ ...prev, specialInstructions: e.target.value }))}
                        rows={2}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={handleOrder}
                        disabled={!orderForm.size || !orderForm.shippingAddress}
                        className="flex-1"
                      >
                        Place Order
                      </Button>
                      <Button onClick={() => setShowOrderForm(false)} variant="outline">
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
