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
import { RecentDesigns } from "@/components/dashboard/recent-designs"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { QuickActions } from "@/components/dashboard/quick-actions"
import {
  getDashboardStats,
  getRecentActivity,
  getUserDesigns,
  getTrendingStyles,
  getInspirationPrompts,
} from "@/lib/dashboard-data"
import type { GeneratedDesign } from "@/lib/ai-generation"
import { Sparkles, ArrowLeft, Palette, CheckCircle, TrendingUp, Users, Zap, Target, Calendar } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [stats, setStats] = useState(getDashboardStats(""))
  const [recentActivity, setRecentActivity] = useState(getRecentActivity(""))
  const [userDesigns, setUserDesigns] = useState<GeneratedDesign[]>([])
  const [trendingStyles] = useState(getTrendingStyles())
  const [inspirationPrompts] = useState(getInspirationPrompts())

  // Load user data when user changes
  useEffect(() => {
    if (user) {
      setStats(getDashboardStats(user.id))
      setRecentActivity(getRecentActivity(user.id))
      setUserDesigns(getUserDesigns(user.id))
    }
  }, [user])

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      setAuthModalOpen(true)
    }
  }, [user])

  const handleCreateDesign = () => {
    router.push("/studio")
  }

  const handleViewDesign = (design: GeneratedDesign) => {
    // Navigate to design details or open modal
    console.log("View design:", design)
  }

  const handleShareDesign = (design: GeneratedDesign) => {
    if (navigator.share) {
      navigator.share({
        title: `Check out my ${design.name}!`,
        text: `I created this amazing sneaker design: ${design.prompt.description}`,
        url: window.location.href,
      })
    }
  }

  const handleDownloadDesign = (design: GeneratedDesign) => {
    // Create download link
    const link = document.createElement("a")
    link.href = design.imageUrl
    link.download = `${design.name}.png`
    link.click()
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle>Access Required</CardTitle>
            <CardDescription>Please sign in to view your dashboard</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => setAuthModalOpen(true)}>Sign In to Continue</Button>
          </CardContent>
        </Card>
        <AuthModal isOpen={authModalOpen} onClose={() => router.push("/")} />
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
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Dashboard</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant={user.role === "admin" ? "default" : "secondary"}>{user.role}</Badge>
            <UserMenu />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
              <p className="text-muted-foreground">Here's what's happening with your sneaker designs today.</p>
            </div>
            <Button
              onClick={handleCreateDesign}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Create New Design
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Designs"
              value={stats.totalDesigns}
              description="All time creations"
              trend={{ value: 12, isPositive: true }}
              icon={<Palette className="w-4 h-4" />}
            />
            <StatsCard
              title="Completed"
              value={stats.completedDesigns}
              description="Ready for review"
              trend={{ value: 8, isPositive: true }}
              icon={<CheckCircle className="w-4 h-4" />}
            />
            <StatsCard
              title="This Week"
              value={stats.thisWeekDesigns}
              description="Recent activity"
              trend={{ value: 23, isPositive: true }}
              icon={<Calendar className="w-4 h-4" />}
            />
            <StatsCard
              title="Approved"
              value={stats.approvedDesigns}
              description="Production ready"
              trend={{ value: 15, isPositive: true }}
              icon={<Target className="w-4 h-4" />}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Designs */}
            <RecentDesigns
              designs={userDesigns}
              onViewDesign={handleViewDesign}
              onShareDesign={handleShareDesign}
              onDownloadDesign={handleDownloadDesign}
            />

            {/* Trending Styles */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
                  Trending Styles
                </CardTitle>
                <CardDescription>Popular design styles this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendingStyles.map((style, index) => (
                    <div key={style.style} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{style.style}</p>
                          <p className="text-sm text-muted-foreground">{style.count} designs</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                        <TrendingUp className="w-3 h-3 mr-1" />+{style.growth}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Design Inspiration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                  Design Inspiration
                </CardTitle>
                <CardDescription>Get inspired with these trending prompts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {inspirationPrompts.slice(0, 3).map((prompt, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg border hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => {
                        // Copy prompt and navigate to studio
                        navigator.clipboard.writeText(prompt)
                        router.push("/studio")
                      }}
                    >
                      <p className="text-sm">{prompt}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent" onClick={() => router.push("/studio")}>
                  Try These Prompts
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <QuickActions
              onCreateDesign={handleCreateDesign}
              onViewGallery={() => console.log("View gallery")}
              onViewTrends={() => console.log("View trends")}
              onGetInspiration={() => router.push("/studio")}
            />

            {/* Activity Feed */}
            <ActivityFeed activities={recentActivity} />

            {/* User Stats Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2 text-blue-500" />
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Designs Created</span>
                  <span className="font-medium">{stats.totalDesigns}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Success Rate</span>
                  <span className="font-medium">
                    {stats.totalDesigns > 0 ? Math.round((stats.approvedDesigns / stats.totalDesigns) * 100) : 0}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Member Since</span>
                  <span className="font-medium">Dec 2024</span>
                </div>
                <div className="pt-4 border-t">
                  <Badge className="w-full justify-center bg-gradient-to-r from-blue-600 to-purple-600">
                    {user.role === "admin" ? "Administrator" : "Pro Designer"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
