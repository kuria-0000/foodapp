export interface FoodItem {
  id: string;
  name: string;
  price: number;
  description: string;
  vendor: string;
}

export interface Receipt {
  id: string;
  items: FoodItem[];
  total: number;
  date: string;
  transactionId: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface UserProfile {
  phoneNumber: string;
  balance: number;
}
