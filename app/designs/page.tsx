"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserMenu } from "@/components/auth/user-menu"
import { DesignGrid } from "@/components/design-management/design-grid"
import { DesignFilters } from "@/components/design-management/design-filters"
import {
  getFilteredDesigns,
  getPublicDesigns,
  getTrendingDesigns,
  likeDesign,
  shareDesign,
  placeOrder,
  getDesignStats,
  type DesignFilter,
  type DesignWithStatus,
  type OrderRequest,
} from "@/lib/design-management"
import { Sparkles, ArrowLeft, Battery as Gallery, TrendingUp, User, Plus } from "lucide-react"

export default function DesignsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [authModalOpen, setAuthModalOpen] = useState(false)
  
  // Design data
  const [allDesigns, setAllDesigns] = useState<DesignWithStatus[]>([])
  const [myDesigns, setMyDesigns] = useState<DesignWithStatus[]>([])
  const [publicDesigns, setPublicDesigns] = useState<DesignWithStatus[]>([])
  const [trendingDesigns, setTrendingDesigns] = useState<DesignWithStatus[]>([])
  
  // UI state
  const [selectedDesign, setSelectedDesign] = useState<DesignWithStatus | null>(null)
  const [filter, setFilter] = useState<DesignFilter>({})
  const [activeTab, setActiveTab] = useState("all")

  // Load designs
  useEffect(() => {
    const loadDesigns = () => {
      const filtered = getFilteredDesigns(filter)
      setAllDesigns(filtered)
      
      if (user) {
        const userFiltered = getFilteredDesigns({ ...filter, userId: user.id })
        setMyDesigns(userFiltered)
      }
      
      setPublicDesigns(getPublicDesigns())
      setTrendingDesigns(getTrendingDesigns())
    }

    loadDesigns()
  }, [filter, user])

  // Redirect if not authenticated for certain tabs
  useEffect(() => {
    if (!user && (activeTab === "my-designs")) {
      setAuthModalOpen(true)
    }
  }, [user, activeTab])

  const handleViewDesign = (design: DesignWithStatus) => {
    setSelectedDesign(design)
  }

  const handleLikeDesign = (designId: string) => {
    if (!user) {
      setAuthModalOpen(true)
      return
    }
    
    likeDesign(designId)
    // Update local state
    const updateDesigns = (designs: DesignWithStatus[]) =>
      designs.map(d => d.id === designId ? { ...d, likes: d.likes + 1 } : d)
    
    setAllDesigns(updateDesigns)
    setMyDesigns(updateDesigns)
    setPublicDesigns(updateDesigns)
    setTrendingDesigns(updateDesigns)
  }

  const handleShareDesign = (design: DesignWithStatus) => {
    shareDesign(design)
  }

  const handleOrderDesign = (design: DesignWithStatus) => {
    if (!user) {
      setAuthModalOpen(true)
      return
    }
    setSelectedDesign(design)
  }

  const handlePlaceOrder = (orderRequest: OrderRequest) => {
    if (placeOrder(orderRequest)) {
      // Show success message or redirect
      console.log("Order placed successfully!")
    }
  }

  const getCurrentDesigns = () => {
    switch (activeTab) {
      case "my-designs":
        return myDesigns
      case "public":
        return publicDesigns
      case "trending":
        return trendingDesigns
      default:
        return allDesigns
    }
  }

  const getDesignStatsForTab = () => {
    const designs = getCurrentDesigns()
    return getDesignStats(designs)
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
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Gallery className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Design Gallery</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button onClick={() => router.push("/studio")} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Create Design
            </Button>
            {user ? (
              <div className="flex items-center space-x-4">
                <Badge variant={user.role === "admin" ? "default" : "secondary"}>{user.role}</Badge>
                <UserMenu />
              </div>
            ) : (
              <Button onClick={() => setAuthModalOpen(true)}>Sign In</Button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Sneaker Design Gallery</h2>
          <p className="text-muted-foreground">Explore amazing AI-generated sneaker designs from our community.</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <DesignFilters
              filter={filter}
              onFilterChange={setFilter}
              designStats={getDesignStatsForTab()}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all" className="flex items-center">
                  <Gallery className="w-4 h-4 mr-2" />
                  All Designs
                </TabsTrigger>
                <TabsTrigger value="trending" className="flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="public" className="flex items-center">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Public
                </TabsTrigger>
                <TabsTrigger value="my-designs" className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  My Designs
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>All Designs</CardTitle>
                    <CardDescription>Browse all sneaker designs on the platform</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <DesignGrid
                      designs={allDesigns}
                      onViewDesign={handleViewDesign}
                      onLikeDesign={handleLikeDesign}
                      onShareDesign={handleShareDesign}
                      onOrderDesign={handleOrderDesign}
                      showUserInfo
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="trending" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Trending Designs</CardTitle>
                    <CardDescription>Most popular designs this week</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <DesignGrid
                      designs={trendingDesigns}
                      onViewDesign={handleViewDesign}
                      onLikeDesign={handleLikeDesign}
                      onShareDesign={handleShareDesign}
                      onOrderDesign={handleOrderDesign}
                      showUserInfo
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="public" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Public Gallery</CardTitle>
                    <CardDescription>Approved designs shared by the community</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <DesignGrid
                      designs={publicDesigns}
                      onViewDesign={handleViewDesign}
                      onLikeDesign={handleLikeDesign}
                      onShareDesign={handleShareDesign}
                      onOrderDesign={handleOrderDesign}
                      showUserInfo
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="my-designs" className="space-y-6">
                {user ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>My Designs</CardTitle>
                      <CardDescription>Your personal sneaker design collection</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <DesignGrid
                        designs={myDesigns}
                        onViewDesign={handleViewDesign}
                        onLikeDesign={handleLikeDesign}
                        onShareDesign={handleShareDesign}
                        onOrderDesign={handleOrderDesign}
                      />
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="text-center py-12">
                      <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Sign in to view your designs</h3>
                      <p className="text-muted-foreground mb-4">Create an account to save\
