import { getSavedDesigns, type GeneratedDesign } from "./ai-generation"

export interface DesignWithStatus extends GeneratedDesign {
  reviewStatus: "pending" | "approved" | "rejected" | "in_review"
  reviewedBy?: string
  reviewedAt?: Date
  reviewNotes?: string
  isPublic: boolean
  likes: number
  views: number
  orderCount: number
}

export interface DesignFilter {
  status?: string
  style?: string
  material?: string
  vibe?: string
  userId?: string
  search?: string
}

export interface OrderRequest {
  designId: string
  quantity: number
  size: string
  shippingAddress: string
  specialInstructions?: string
}

// Get all designs with extended status information
export function getAllDesignsWithStatus(): DesignWithStatus[] {
  const designs = getSavedDesigns()

  return designs.map((design) => ({
    ...design,
    reviewStatus: getRandomStatus(),
    reviewedBy: Math.random() > 0.5 ? "admin" : undefined,
    reviewedAt: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) : undefined,
    reviewNotes: Math.random() > 0.7 ? "Great design! Approved for production." : undefined,
    isPublic: Math.random() > 0.3,
    likes: Math.floor(Math.random() * 50) + 1,
    views: Math.floor(Math.random() * 200) + 10,
    orderCount: Math.floor(Math.random() * 15),
  }))
}

// Get filtered designs
export function getFilteredDesigns(filter: DesignFilter): DesignWithStatus[] {
  let designs = getAllDesignsWithStatus()

  if (filter.userId) {
    designs = designs.filter((d) => d.userId === filter.userId)
  }

  if (filter.status && filter.status !== "all") {
    designs = designs.filter((d) => d.reviewStatus === filter.status)
  }

  if (filter.style && filter.style !== "all") {
    designs = designs.filter((d) => d.prompt.style === filter.style)
  }

  if (filter.material && filter.material !== "all") {
    designs = designs.filter((d) => d.prompt.material === filter.material)
  }

  if (filter.vibe && filter.vibe !== "all") {
    designs = designs.filter((d) => d.prompt.vibe === filter.vibe)
  }

  if (filter.search) {
    const searchLower = filter.search.toLowerCase()
    designs = designs.filter(
      (d) =>
        d.name.toLowerCase().includes(searchLower) ||
        d.prompt.description.toLowerCase().includes(searchLower) ||
        d.prompt.style.toLowerCase().includes(searchLower) ||
        d.prompt.vibe.toLowerCase().includes(searchLower),
    )
  }

  return designs.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

// Get public designs for gallery
export function getPublicDesigns(): DesignWithStatus[] {
  return getAllDesignsWithStatus()
    .filter((d) => d.isPublic && d.reviewStatus === "approved")
    .sort((a, b) => b.likes - a.likes)
}

// Get trending designs
export function getTrendingDesigns(): DesignWithStatus[] {
  return getAllDesignsWithStatus()
    .filter((d) => d.isPublic && d.reviewStatus === "approved")
    .sort((a, b) => b.likes + b.views - (a.likes + a.views))
    .slice(0, 12)
}

// Like a design
export function likeDesign(designId: string): boolean {
  // In a real app, this would update the database
  console.log(`Design ${designId} liked`)
  return true
}

// Share design
export function shareDesign(design: DesignWithStatus): string {
  const shareUrl = `${window.location.origin}/designs/${design.id}`
  const shareText = `Check out this amazing sneaker design: "${design.name}" created with BavaSneaks AI!`

  if (navigator.share) {
    navigator.share({
      title: design.name,
      text: shareText,
      url: shareUrl,
    })
  } else {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`)
  }

  return shareUrl
}

// Place order for design
export function placeOrder(orderRequest: OrderRequest): boolean {
  // In a real app, this would create an order in the database
  console.log("Order placed:", orderRequest)
  return true
}

// Helper function to get random status for demo
function getRandomStatus(): "pending" | "approved" | "rejected" | "in_review" {
  const statuses = ["pending", "approved", "rejected", "in_review"]
  const weights = [0.2, 0.6, 0.1, 0.1] // More approved designs

  const random = Math.random()
  let sum = 0

  for (let i = 0; i < statuses.length; i++) {
    sum += weights[i]
    if (random <= sum) {
      return statuses[i] as any
    }
  }

  return "approved"
}

// Get design statistics
export function getDesignStats(designs: DesignWithStatus[]) {
  return {
    total: designs.length,
    approved: designs.filter((d) => d.reviewStatus === "approved").length,
    pending: designs.filter((d) => d.reviewStatus === "pending").length,
    rejected: designs.filter((d) => d.reviewStatus === "rejected").length,
    inReview: designs.filter((d) => d.reviewStatus === "in_review").length,
    totalLikes: designs.reduce((sum, d) => sum + d.likes, 0),
    totalViews: designs.reduce((sum, d) => sum + d.views, 0),
  }
}
