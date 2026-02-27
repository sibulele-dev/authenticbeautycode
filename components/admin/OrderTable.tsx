// components/admin/OrderTable.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import Link from "next/link";
import { Eye, CheckCircle, XCircle } from "lucide-react"; // Import icons for view, approve, cancel
import { orderService } from "@/lib/order.service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

// Define a basic Order type for the table
interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  total_price: number;
  status: string; // e.g., pending, processing, completed, cancelled
  created_at: string;
}

interface OrderTableProps {
  orders: Order[];
}

export default function OrderTable({ orders: initialOrders = [] }: OrderTableProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const router = useRouter();

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    if (window.confirm(`Are you sure you want to change status of order ${orderId} to ${newStatus}?`)) {
      try {
        await orderService.updateOrderStatus(orderId, newStatus);
        setOrders(
          orders.map((order) =>
            order.id === orderId ? { ...order, status: newStatus } : order
          )
        );
        toast.success(`Order ${orderId} status updated to ${newStatus}.`);
        router.refresh();
      } catch (error) {
        console.error("Failed to update order status:", error);
        toast.error("Failed to update order status.");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Orders</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>
                {order.customer_name} <br /> {order.customer_email}
              </TableCell>
              <TableCell>R{order.total_price.toFixed(2)}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{new Date(order.created_at).toLocaleDateString()}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" asChild>
                    <Link href={`/admin/orders/${order.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleUpdateStatus(order.id, "completed")}
                    title="Mark as Completed"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleUpdateStatus(order.id, "cancelled")}
                    title="Mark as Cancelled"
                  >
                    <XCircle className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {orders.length === 0 && (
        <p className="text-center text-muted-foreground mt-4">No orders found.</p>
      )}
    </div>
  );
}
