"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wand2, Battery as Gallery, TrendingUp, Lightbulb } from "lucide-react"

interface QuickActionsProps {
  onCreateDesign?: () => void
  onViewGallery?: () => void
  onViewTrends?: () => void
  onGetInspiration?: () => void
}

export function QuickActions({ onCreateDesign, onViewGallery, onViewTrends, onGetInspiration }: QuickActionsProps) {
  const actions = [
    {
      title: "Create New Design",
      description: "Start designing with AI",
      icon: <Wand2 className="w-5 h-5" />,
      onClick: onCreateDesign,
      primary: true,
    },
    {
      title: "Browse Gallery",
      description: "View all your designs",
      icon: <Gallery className="w-5 h-5" />,
      onClick: onViewGallery,
    },
    {
      title: "Design Trends",
      description: "See what's popular",
      icon: <TrendingUp className="w-5 h-5" />,
      onClick: onViewTrends,
    },
    {
      title: "Get Inspiration",
      description: "Explore design ideas",
      icon: <Lightbulb className="w-5 h-5" />,
      onClick: onGetInspiration,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Jump into your most common tasks</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.primary ? "default" : "outline"}
              className={`h-auto p-4 flex flex-col items-start text-left ${
                action.primary
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  : ""
              }`}
              onClick={action.onClick}
            >
              <div className="flex items-center space-x-2 mb-2">
                {action.icon}
                <span className="font-medium">{action.title}</span>
              </div>
              <span className="text-xs opacity-80">{action.description}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
