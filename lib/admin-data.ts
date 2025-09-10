import { getSavedDesigns, DEMO_USERS, type GeneratedDesign } from "./ai-generation"

export interface AdminStats {
  totalUsers: number
  totalDesigns: number
  pendingReviews: number
  approvedDesigns: number
  rejectedDesigns: number
  activeUsers: number
  revenue: number
  ordersThisMonth: number
}

export interface PendingDesign extends GeneratedDesign {
  reviewStatus: "pending" | "approved" | "rejected"
  reviewedBy?: string
  reviewedAt?: Date
  reviewNotes?: string
}

export interface Order {
  id: string
  designId: string
  userId: string
  userName: string
  designName: string
  quantity: number
  size: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  orderDate: Date
  shippingAddress: string
  totalAmount: number
}

export interface PlatformUser {
  id: string
  name: string
  email: string
  role: "admin" | "user"
  joinDate: Date
  designCount: number
  lastActive: Date
  status: "active" | "inactive" | "suspended"
}

// Get admin dashboard statistics
export function getAdminStats(): AdminStats {
  const designs = getSavedDesigns()
  const users = getAllUsers()

  return {
    totalUsers: users.length,
    totalDesigns: designs.length,
    pendingReviews: Math.floor(designs.length * 0.3), // Mock pending reviews
    approvedDesigns: Math.floor(designs.length * 0.6),
    rejectedDesigns: Math.floor(designs.length * 0.1),
    activeUsers: Math.floor(users.length * 0.8),
    revenue: 45670, // Mock revenue
    ordersThisMonth: 127, // Mock orders
  }
}

// Get all platform users
export function getAllUsers(): PlatformUser[] {
  const baseUsers = DEMO_USERS.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    joinDate: new Date(2024, 10, Math.floor(Math.random() * 30) + 1),
    designCount: Math.floor(Math.random() * 20) + 1,
    lastActive: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    status: Math.random() > 0.1 ? ("active" as const) : ("inactive" as const),
  }))

  // Add some mock users
  const mockUsers: PlatformUser[] = [
    {
      id: "3",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      role: "user",
      joinDate: new Date(2024, 9, 15),
      designCount: 8,
      lastActive: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      status: "active",
    },
    {
      id: "4",
      name: "Mike Chen",
      email: "mike@example.com",
      role: "user",
      joinDate: new Date(2024, 8, 22),
      designCount: 15,
      lastActive: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      status: "active",
    },
    {
      id: "5",
      name: "Emma Davis",
      email: "emma@example.com",
      role: "user",
      joinDate: new Date(2024, 7, 10),
      designCount: 3,
      lastActive: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      status: "inactive",
    },
  ]

  return [...baseUsers, ...mockUsers]
}

// Get pending designs for review
export function getPendingDesigns(): PendingDesign[] {
  const designs = getSavedDesigns()
  return designs.slice(0, 5).map((design) => ({
    ...design,
    reviewStatus: "pending" as const,
  }))
}

// Get recent orders
export function getRecentOrders(): Order[] {
  const designs = getSavedDesigns()
  const users = getAllUsers()

  return designs.slice(0, 8).map((design, index) => {
    const user = users[Math.floor(Math.random() * users.length)]
    return {
      id: `order-${index + 1}`,
      designId: design.id,
      userId: user.id,
      userName: user.name,
      designName: design.name,
      quantity: Math.floor(Math.random() * 3) + 1,
      size: ["US 8", "US 9", "US 10", "US 11", "US 12"][Math.floor(Math.random() * 5)],
      status: ["pending", "processing", "shipped", "delivered"][Math.floor(Math.random() * 4)] as Order["status"],
      orderDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      shippingAddress: "123 Main St, City, State 12345",
      totalAmount: Math.floor(Math.random() * 200) + 100,
    }
  })
}

// Approve design
export function approveDesign(designId: string, adminId: string, notes?: string): boolean {
  // In a real app, this would update the database
  console.log(`Design ${designId} approved by admin ${adminId}`, notes)
  return true
}

// Reject design
export function rejectDesign(designId: string, adminId: string, notes: string): boolean {
  // In a real app, this would update the database
  console.log(`Design ${designId} rejected by admin ${adminId}`, notes)
  return true
}

// Update user status
export function updateUserStatus(userId: string, status: PlatformUser["status"]): boolean {
  // In a real app, this would update the database
  console.log(`User ${userId} status updated to ${status}`)
  return true
}

// Update order status
export function updateOrderStatus(orderId: string, status: Order["status"]): boolean {
  // In a real app, this would update the database
  console.log(`Order ${orderId} status updated to ${status}`)
  return true
}
