"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Package, Truck, CheckCircle } from "lucide-react"
import type { Order } from "@/lib/admin-data"
import { formatDistanceToNow } from "date-fns"

interface OrderManagementProps {
  orders: Order[]
  onUpdateOrderStatus: (orderId: string, status: Order["status"]) => void
}

export function OrderManagement({ orders, onUpdateOrderStatus }: OrderManagementProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
      case "processing":
        return "bg-blue-100 text-blue-700 hover:bg-blue-200"
      case "shipped":
        return "bg-purple-100 text-purple-700 hover:bg-purple-200"
      case "delivered":
        return "bg-green-100 text-green-700 hover:bg-green-200"
      case "cancelled":
        return "bg-red-100 text-red-700 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Package className="w-3 h-3 mr-1" />
      case "shipped":
        return <Truck className="w-3 h-3 mr-1" />
      case "delivered":
        return <CheckCircle className="w-3 h-3 mr-1" />
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Management</CardTitle>
        <CardDescription>Track and manage customer orders</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Design</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-mono text-sm">#{order.id.slice(-6)}</TableCell>
                <TableCell>
                  <div className="font-medium">{order.userName}</div>
                  <div className="text-sm text-muted-foreground">{order.size}</div>
                </TableCell>
                <TableCell>
                  <div className="font-medium">{order.designName}</div>
                </TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>${order.totalAmount}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(order.status)}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell>{formatDistanceToNow(new Date(order.orderDate), { addSuffix: true })}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {order.status === "pending" && (
                        <DropdownMenuItem onClick={() => onUpdateOrderStatus(order.id, "processing")}>
                          <Package className="w-4 h-4 mr-2" />
                          Start Processing
                        </DropdownMenuItem>
                      )}
                      {order.status === "processing" && (
                        <DropdownMenuItem onClick={() => onUpdateOrderStatus(order.id, "shipped")}>
                          <Truck className="w-4 h-4 mr-2" />
                          Mark as Shipped
                        </DropdownMenuItem>
                      )}
                      {order.status === "shipped" && (
                        <DropdownMenuItem onClick={() => onUpdateOrderStatus(order.id, "delivered")}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark as Delivered
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
