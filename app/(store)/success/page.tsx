"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useCart } from "@/hooks/useCart";
import { Spinner } from "@/components/ui/spinner";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "@/lib/axios"; // Assuming you need to verify payment via backend

export default function PaymentSuccessPage() {
  const { clearCart } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [verificationStatus, setVerificationStatus] = useState<
    "idle" | "verifying" | "success" | "failed"
  >("verifying");
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    const paymentId = searchParams.get("payment_id"); // Example: PayFast might return a payment_id or token
    const orderRef = searchParams.get("order_ref"); // Your internal order reference
    setOrderId(orderRef);

    const verifyPayment = async () => {
      if (!paymentId || !orderRef) {
        setVerificationStatus("failed");
        toast.error("Payment verification failed: Missing parameters.");
        return;
      }

      try {
        // Assuming your backend has an endpoint to verify PayFast payment
        const response = await axiosInstance.post("/payment/verify", {
          payment_id: paymentId,
          order_ref: orderRef,
        });

        if (response.data.success) {
          setVerificationStatus("success");
          clearCart(); // Clear cart only on successful verification
          toast.success("Payment verified and order confirmed!");
        } else {
          setVerificationStatus("failed");
          toast.error("Payment verification failed: " + response.data.message);
        }
      } catch (error) {
        console.error("Error verifying payment:", error);
        setVerificationStatus("failed");
        toast.error("An error occurred during payment verification.");
      }
    };

    verifyPayment();
  }, [searchParams, clearCart]);

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      {verificationStatus === "verifying" && (
        <>
          <Spinner className="mx-auto h-24 w-24 text-primary mb-6" />
          <h1 className="text-3xl font-bold mb-4">Verifying your payment...</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Please do not close this page.
          </p>
        </>
      )}

      {verificationStatus === "success" && (
        <>
          <CheckCircle className="mx-auto h-24 w-24 text-green-500 mb-6" />
          <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Thank you for your purchase. Your order #{orderId || "N/A"} has been confirmed.
          </p>
          <div className="space-x-4">
            <Button asChild>
              <Link href="/products">Continue Shopping</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/account/orders">View Order</Link> {/* Link to user's order history */}
            </Button>
          </div>
        </>
      )}

      {verificationStatus === "failed" && (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="mx-auto h-24 w-24 text-red-500 mb-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.174 3.35 1.9 3.35h13.713c1.726 0 2.766-1.85 1.9-3.35L13.737 2.72a1.75 1.75 0 00-3.474 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            />
          </svg>
          <h1 className="text-3xl font-bold mb-4">Payment Failed</h1>
          <p className="text-lg text-muted-foreground mb-8">
            There was an issue processing your payment or verifying your order. Please try again or contact support.
          </p>
          <div className="space-x-4">
            <Button onClick={() => router.push("/checkout")}>
              Try Again
            </Button>
            <Button asChild variant="outline">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
