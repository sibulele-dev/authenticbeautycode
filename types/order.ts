export interface OrderItem {
  id: number;
  product_id: string;
  quantity: number;
  price: number;
  product_name: string;
}

export interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  created_at: string;
}
