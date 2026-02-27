"use client";

import React, { useEffect, useState } from "react";
import { orderService } from "@/lib/order.service";
import { notFound, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"; // Assuming these exist
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"; // Ensure Table is imported

interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_address: string;
  total_price: number;
  status: string;
  created_at: string;
  items: Array<{
    product_id: string;
    product_name: string;
    shade?: string;
    quantity: number;
    price: number;
  }>;
}

interface OrderDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const router = useRouter();
  const { id: orderId } = React.use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const fetchedOrder = await orderService.getOrderById(orderId);
        setOrder(fetchedOrder);
        setSelectedStatus(fetchedOrder.status);
      } catch (error: any) {
        if (error.response?.status === 404) {
          notFound(); // Next.js notFound equivalent
        }
        toast.error("Failed to fetch order details.");
        console.error("Error fetching order:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const handleStatusChange = async (newStatus: string) => {
    setIsUpdatingStatus(true);
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setOrder((prevOrder) => (prevOrder ? { ...prevOrder, status: newStatus } : null));
      toast.success(`Order status updated to ${newStatus}.`);
    } catch (error) {
      toast.error("Failed to update order status.");
      console.error("Error updating order status:", error);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Spinner />
      </div>
    );
  }

  if (!order) {
    return <p className="text-center">Order not found.</p>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-3xl font-bold">Order Details: #{order.id}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Information */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Order Information</h2>
          <div className="space-y-3">
            <p>
              <span className="font-semibold">Customer:</span> {order.customer_name} (
              {order.customer_email})
            </p>
            <p>
              <span className="font-semibold">Shipping Address:</span> {order.customer_address}
            </p>
            <p>
              <span className="font-semibold">Order Date:</span>{" "}
              {new Date(order.created_at).toLocaleString()}
            </p>
            <p>
              <span className="font-semibold">Total Amount:</span> R{order.total_price.toFixed(2)}
            </p>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Status:</span>
              <Select value={selectedStatus} onValueChange={handleStatusChange} disabled={isUpdatingStatus}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              {isUpdatingStatus && <Spinner size="small" />}
            </div>
          </div>

          <h3 className="text-xl font-bold mt-8 mb-4">Items</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Shade</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Subtotal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.product_name}</TableCell>
                  <TableCell>{item.shade || "N/A"}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>R{item.price.toFixed(2)}</TableCell>
                  <TableCell>R{(item.quantity * item.price).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Placeholder for other order related info */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Actions & History</h2>
          <p className="text-gray-500">
            {/* Future development: add order history, notes, etc. */}
            No additional actions or history available yet.
          </p>
        </div>
      </div>
    </div>
  );
}
