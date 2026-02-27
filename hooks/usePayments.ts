import { useState, useEffect } from "react";
import { paymentService } from "@/lib/payment.service";

export function usePayments() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchPayments() {
      try {
        setLoading(true);
        const response = await paymentService.getPayments();
        setPayments(response.data || response);
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPayments();
  }, []);

  return { payments, loading, error };
}
