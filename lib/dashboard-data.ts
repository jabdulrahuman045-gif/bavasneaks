import { getSavedDesigns, type GeneratedDesign } from "./ai-generation"

export interface DashboardStats {
  totalDesigns: number
  completedDesigns: number
  pendingDesigns: number
  approvedDesigns: number
  rejectedDesigns: number
  thisWeekDesigns: number
}

export interface RecentActivity {
  id: string
  type: "design_created" | "design_approved" | "design_rejected" | "design_shared"
  message: string
  timestamp: Date
  designId?: string
}

// Calculate dashboard statistics
export function getDashboardStats(userId: string): DashboardStats {
  const designs = getSavedDesigns().filter((d) => d.userId === userId)
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

  return {
    totalDesigns: designs.length,
    completedDesigns: designs.filter((d) => d.status === "completed").length,
    pendingDesigns: designs.filter((d) => d.status === "generating").length,
    approvedDesigns: Math.floor(designs.length * 0.7), // Mock approved designs
    rejectedDesigns: Math.floor(designs.length * 0.1), // Mock rejected designs
    thisWeekDesigns: designs.filter((d) => d.createdAt > oneWeekAgo).length,
  }
}

// Get recent activity for user
export function getRecentActivity(userId: string): RecentActivity[] {
  const designs = getSavedDesigns().filter((d) => d.userId === userId)
  const activities: RecentActivity[] = []

  // Generate mock activities based on designs
  designs.slice(-5).forEach((design, index) => {
    activities.push({
      id: `activity-${design.id}-created`,
      type: "design_created",
      message: `Created "${design.name}"`,
      timestamp: new Date(design.createdAt.getTime() + index * 1000),
      designId: design.id,
    })

    // Add some mock approval activities
    if (Math.random() > 0.5) {
      activities.push({
        id: `activity-${design.id}-approved`,
        type: "design_approved",
        message: `"${design.name}" was approved for production`,
        timestamp: new Date(design.createdAt.getTime() + (index + 1) * 1000),
        designId: design.id,
      })
    }
  })

  return activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 10)
}

// Get user's design collections
export function getUserDesigns(userId: string): GeneratedDesign[] {
  return getSavedDesigns()
    .filter((d) => d.userId === userId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

// Get trending design styles (mock data)
export function getTrendingStyles(): Array<{ style: string; count: number; growth: number }> {
  return [
    { style: "Futuristic", count: 1247, growth: 23 },
    { style: "Retro", count: 892, growth: 15 },
    { style: "Minimalist", count: 756, growth: 8 },
    { style: "Streetwear", count: 634, growth: 31 },
    { style: "Athletic", count: 523, growth: 12 },
  ]
}

// Get design inspiration prompts
export function getInspirationPrompts(): string[] {
  return [
    "A sleek running shoe with carbon fiber accents and LED heel lighting",
    "Vintage basketball high-tops with premium leather and gold details",
    "Eco-friendly sneakers made from recycled ocean plastic with wave patterns",
    "Cyberpunk-inspired boots with holographic panels and neon trim",
    "Minimalist white sneakers with subtle geometric perforations",
    "Retro 80s aerobics shoes with bright neon colors and metallic stripes",
  ]
}
