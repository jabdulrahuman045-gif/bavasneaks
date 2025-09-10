"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { StyleSelector } from "@/components/design-studio/style-selector"
import { DesignCanvas } from "@/components/design-studio/design-canvas"
import { AuthModal } from "@/components/auth/auth-modal"
import { UserMenu } from "@/components/auth/user-menu"
import {
  STYLE_OPTIONS,
  MATERIAL_OPTIONS,
  COLOR_OPTIONS,
  VIBE_OPTIONS,
  generateSneakerImage,
  saveDesign,
  getSavedDesigns,
  type DesignPrompt,
  type GeneratedDesign,
} from "@/lib/ai-generation"
import { Sparkles, Wand2, ArrowLeft, Lightbulb, Palette } from "lucide-react"
import { useRouter } from "next/navigation"

export default function StudioPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [authModalOpen, setAuthModalOpen] = useState(false)

  // Design state
  const [description, setDescription] = useState("")
  const [designName, setDesignName] = useState("")
  const [selectedStyle, setSelectedStyle] = useState("high-top")
  const [selectedMaterial, setSelectedMaterial] = useState("leather")
  const [selectedColors, setSelectedColors] = useState<string[]>(["black"])
  const [selectedVibe, setSelectedVibe] = useState("futuristic")

  // Generation state
  const [currentDesign, setCurrentDesign] = useState<GeneratedDesign | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState("")
  const [savedDesigns, setSavedDesigns] = useState<GeneratedDesign[]>([])

  // Load saved designs on mount
  useEffect(() => {
    setSavedDesigns(getSavedDesigns())
  }, [])

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      setAuthModalOpen(true)
    }
  }, [user])

  const handleGenerate = async () => {
    if (!user) {
      setAuthModalOpen(true)
      return
    }

    if (!description.trim()) {
      setError("Please describe your sneaker design")
      return
    }

    setError("")
    setIsGenerating(true)

    const prompt: DesignPrompt = {
      description: description.trim(),
      style: selectedStyle,
      material: selectedMaterial,
      colors: selectedColors.join(", "),
      vibe: selectedVibe,
    }

    const newDesign: GeneratedDesign = {
      id: Date.now().toString(),
      name: designName.trim() || `${selectedVibe} ${selectedStyle} sneaker`,
      prompt,
      imageUrl: "",
      createdAt: new Date(),
      status: "generating",
      userId: user.id,
    }

    setCurrentDesign(newDesign)

    try {
      const imageUrl = await generateSneakerImage(prompt)
      const completedDesign = { ...newDesign, imageUrl, status: "completed" as const }
      setCurrentDesign(completedDesign)
    } catch (err) {
      console.error("Generation failed:", err)
      setCurrentDesign({ ...newDesign, status: "failed" })
      setError("Failed to generate design. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveDesign = (design: GeneratedDesign) => {
    if (!user) return

    saveDesign(design)
    setSavedDesigns(getSavedDesigns())

    // Show success message (you could add a toast here)
    setError("")
  }

  const handleShareDesign = (design: GeneratedDesign) => {
    // Simple share functionality
    if (navigator.share) {
      navigator.share({
        title: `Check out my ${design.name}!`,
        text: `I created this amazing sneaker design using BavaSneaks AI: ${design.prompt.description}`,
        url: window.location.href,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `Check out my ${design.name}! Created with BavaSneaks AI: ${design.prompt.description}`,
      )
    }
  }

  const fillExamplePrompt = () => {
    setDescription(
      "A futuristic high-top sneaker with LED accents, holographic panels, and a sleek metallic finish. The sole should glow with neon blue light and have a transparent air cushion system visible from the side.",
    )
    setSelectedStyle("high-top")
    setSelectedMaterial("synthetic")
    setSelectedColors(["blue", "black"])
    setSelectedVibe("futuristic")
    setDesignName("Cyber Runner Pro")
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle>Access Required</CardTitle>
            <CardDescription>Please sign in to use the AI Design Studio</CardDescription>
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
              Back
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">AI Design Studio</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant="secondary">{user.role}</Badge>
            <UserMenu />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Design Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Welcome Section */}
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Wand2 className="w-6 h-6 mr-2" />
                  Welcome to AI Design Studio
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Describe your dream sneaker and watch our AI bring it to life in seconds
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Design Description */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center">
                      <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
                      Describe Your Design
                    </CardTitle>
                    <CardDescription>
                      Be as creative and detailed as possible. The more specific, the better!
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={fillExamplePrompt}>
                    Try Example
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="design-name">Design Name (Optional)</Label>
                  <Input
                    id="design-name"
                    placeholder="e.g., Cyber Runner Pro"
                    value={designName}
                    onChange={(e) => setDesignName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Design Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your sneaker design in detail... What style, colors, materials, and special features do you want?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Style Customization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Palette className="w-5 h-5 mr-2 text-purple-500" />
                  Style Customization
                </CardTitle>
                <CardDescription>Fine-tune your design with these style options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <StyleSelector
                    title="Sneaker Style"
                    options={STYLE_OPTIONS}
                    selected={selectedStyle}
                    onSelect={setSelectedStyle}
                  />
                  <StyleSelector
                    title="Material"
                    options={MATERIAL_OPTIONS}
                    selected={selectedMaterial}
                    onSelect={setSelectedMaterial}
                  />
                </div>

                <StyleSelector
                  title="Colors"
                  options={COLOR_OPTIONS}
                  selected=""
                  onSelect={() => {}}
                  multiSelect
                  selectedMultiple={selectedColors}
                  onSelectMultiple={setSelectedColors}
                />

                <StyleSelector
                  title="Vibe & Aesthetic"
                  options={VIBE_OPTIONS}
                  selected={selectedVibe}
                  onSelect={setSelectedVibe}
                />
              </CardContent>
            </Card>

            {/* Generate Button */}
            <Card>
              <CardContent className="pt-6">
                {error && (
                  <Alert variant="destructive" className="mb-4">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || !description.trim()}
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg py-6"
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                      Generating Design...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5 mr-2" />
                      Generate AI Design
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Design Canvas */}
          <div className="space-y-6">
            <DesignCanvas
              design={currentDesign}
              isGenerating={isGenerating}
              onSave={handleSaveDesign}
              onShare={handleShareDesign}
            />

            {/* Recent Designs */}
            {savedDesigns.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Designs</CardTitle>
                  <CardDescription>Your latest creations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {savedDesigns
                      .slice(-3)
                      .reverse()
                      .map((design) => (
                        <div
                          key={design.id}
                          className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 cursor-pointer"
                          onClick={() => setCurrentDesign(design)}
                        >
                          <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                            <img
                              src={design.imageUrl || "/placeholder.svg?height=48&width=48"}
                              alt={design.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{design.name}</p>
                            <p className="text-xs text-gray-500 capitalize">
                              {design.prompt.style} • {design.prompt.vibe}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
