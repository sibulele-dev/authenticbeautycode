export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  provider: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}
