// components/admin/PaymentTable.tsx
"use client";

import { useState } from "react";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { paymentService } from "@/lib/payment.service";

interface Payment {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string;
  method: string;
  transaction_id: string;
  created_at: string;
}

interface PaymentTableProps {
  payments: Payment[];
}

export default function PaymentTable({ payments: initialPayments = [] }: PaymentTableProps) {
  const [payments] = useState<Payment[]>(initialPayments); // Payments are typically view-only

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Payments</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Order ID</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Transaction ID</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell className="font-medium">{payment.id}</TableCell>
              <TableCell>{payment.order_id}</TableCell>
              <TableCell>{payment.currency} {payment.amount.toFixed(2)}</TableCell>
              <TableCell>{payment.status}</TableCell>
              <TableCell>{payment.method}</TableCell>
              <TableCell>{payment.transaction_id}</TableCell>
              <TableCell>{new Date(payment.created_at).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {payments.length === 0 && (
        <p className="text-center text-muted-foreground mt-4">No payments found.</p>
      )}
    </div>
  );
}
