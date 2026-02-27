"use client";

import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaymentCancelPage() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <XCircle className="mx-auto h-24 w-24 text-red-500 mb-6" />
      <h1 className="text-3xl font-bold mb-4">Payment Cancelled</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Your payment was cancelled or could not be processed. Your cart has been kept intact.
      </p>
      <div className="space-x-4">
        <Button asChild>
          <Link href="/cart">Back to Cart</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}
