"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, XCircle, Share2 } from "lucide-react"
import type { RecentActivity } from "@/lib/dashboard-data"
import { formatDistanceToNow } from "date-fns"

interface ActivityFeedProps {
  activities: RecentActivity[]
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "design_created":
        return <Clock className="w-4 h-4 text-blue-500" />
      case "design_approved":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "design_rejected":
        return <XCircle className="w-4 h-4 text-red-500" />
      case "design_shared":
        return <Share2 className="w-4 h-4 text-purple-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "design_created":
        return "bg-blue-100 text-blue-700"
      case "design_approved":
        return "bg-green-100 text-green-700"
      case "design_rejected":
        return "bg-red-100 text-red-700"
      case "design_shared":
        return "bg-purple-100 text-purple-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest design activities</CardDescription>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No recent activity</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">{getActivityIcon(activity.type)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </p>
                </div>
                <Badge variant="secondary" className={getActivityColor(activity.type)}>
                  {activity.type.replace("_", " ")}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
