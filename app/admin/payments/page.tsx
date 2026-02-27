"use client";

import PaymentTable from "@/components/admin/PaymentTable";
import { usePayments } from "@/hooks/usePayments";
import { Spinner } from "@/components/ui/spinner";

export default function AdminPaymentsPage() {
  const { payments, loading, error } = usePayments();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-500">
        <p>Error loading payments: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Payments</h1>
      <PaymentTable payments={payments} />
    </div>
  );
}
