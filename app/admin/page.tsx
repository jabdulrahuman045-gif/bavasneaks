"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AuthModal } from "@/components/auth/auth-modal"
import { UserMenu } from "@/components/auth/user-menu"
import { StatsCard } from "@/components/dashboard/stats-card"
import { DesignReviewCard } from "@/components/admin/design-review-card"
import { UserManagementTable } from "@/components/admin/user-management-table"
import { OrderManagement } from "@/components/admin/order-management"
import {
  getAdminStats,
  getPendingDesigns,
  getAllUsers,
  getRecentOrders,
  approveDesign,
  rejectDesign,
  updateUserStatus,
  updateOrderStatus,
} from "@/lib/admin-data"
import { ArrowLeft, Shield, Users, Palette, CheckCircle, DollarSign, Package, TrendingUp } from "lucide-react"

export default function AdminPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [stats, setStats] = useState(getAdminStats())
  const [pendingDesigns, setPendingDesigns] = useState(getPendingDesigns())
  const [users, setUsers] = useState(getAllUsers())
  const [orders, setOrders] = useState(getRecentOrders())

  // Redirect if not authenticated or not admin
  useEffect(() => {
    if (!user) {
      setAuthModalOpen(true)
    } else if (user.role !== "admin") {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleApproveDesign = (designId: string, notes?: string) => {
    if (approveDesign(designId, user?.id || "", notes)) {
      setPendingDesigns((prev) => prev.filter((d) => d.id !== designId))
      setStats((prev) => ({
        ...prev,
        approvedDesigns: prev.approvedDesigns + 1,
        pendingReviews: prev.pendingReviews - 1,
      }))
    }
  }

  const handleRejectDesign = (designId: string, notes: string) => {
    if (rejectDesign(designId, user?.id || "", notes)) {
      setPendingDesigns((prev) => prev.filter((d) => d.id !== designId))
      setStats((prev) => ({
        ...prev,
        rejectedDesigns: prev.rejectedDesigns + 1,
        pendingReviews: prev.pendingReviews - 1,
      }))
    }
  }

  const handleUpdateUserStatus = (userId: string, status: "active" | "inactive" | "suspended") => {
    if (updateUserStatus(userId, status)) {
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status } : u)))
    }
  }

  const handleUpdateOrderStatus = (
    orderId: string,
    status: "pending" | "processing" | "shipped" | "delivered" | "cancelled",
  ) => {
    if (updateOrderStatus(orderId, status)) {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle>Admin Access Required</CardTitle>
            <CardDescription>Please sign in with admin credentials</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => setAuthModalOpen(true)}>Sign In to Continue</Button>
          </CardContent>
        </Card>
        <AuthModal isOpen={authModalOpen} onClose={() => router.push("/")} />
      </div>
    )
  }

  if (user.role !== "admin") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>This area is restricted to administrators only</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Home
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Admin Panel</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge className="bg-red-600 hover:bg-red-700">
              <Shield className="w-3 h-3 mr-1" />
              Administrator
            </Badge>
            <UserMenu />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Admin Dashboard</h2>
              <p className="text-muted-foreground">Manage platform operations and user activities.</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Users"
              value={stats.totalUsers}
              description="Platform members"
              trend={{ value: 8, isPositive: true }}
              icon={<Users className="w-4 h-4" />}
            />
            <StatsCard
              title="Total Designs"
              value={stats.totalDesigns}
              description="All time creations"
              trend={{ value: 15, isPositive: true }}
              icon={<Palette className="w-4 h-4" />}
            />
            <StatsCard
              title="Pending Reviews"
              value={stats.pendingReviews}
              description="Awaiting approval"
              icon={<CheckCircle className="w-4 h-4" />}
            />
            <StatsCard
              title="Monthly Revenue"
              value={`$${stats.revenue.toLocaleString()}`}
              description="This month's earnings"
              trend={{ value: 23, isPositive: true }}
              icon={<DollarSign className="w-4 h-4" />}
            />
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatsCard
              title="Approved Designs"
              value={stats.approvedDesigns}
              description="Production ready"
              icon={<CheckCircle className="w-4 h-4" />}
              className="border-green-200"
            />
            <StatsCard
              title="Active Users"
              value={stats.activeUsers}
              description="Last 30 days"
              icon={<TrendingUp className="w-4 h-4" />}
              className="border-blue-200"
            />
            <StatsCard
              title="Orders This Month"
              value={stats.ordersThisMonth}
              description="Customer orders"
              icon={<Package className="w-4 h-4" />}
              className="border-purple-200"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Pending Design Reviews */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Pending Design Reviews</h3>
            {pendingDesigns.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h4 className="text-lg font-medium mb-2">All caught up!</h4>
                  <p className="text-muted-foreground">No designs pending review at the moment.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pendingDesigns.map((design) => (
                  <DesignReviewCard
                    key={design.id}
                    design={design}
                    onApprove={handleApproveDesign}
                    onReject={handleRejectDesign}
                  />
                ))}
              </div>
            )}
          </div>

          {/* User Management */}
          <UserManagementTable users={users} onUpdateUserStatus={handleUpdateUserStatus} />

          {/* Order Management */}
          <OrderManagement orders={orders} onUpdateOrderStatus={handleUpdateOrderStatus} />
        </div>
      </div>
    </div>
  )
}
