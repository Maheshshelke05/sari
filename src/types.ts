export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  fabric: string;
  color: string;
  blouse_info: string;
  stock: number;
  images: string[];
  is_sold_out: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id?: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  total_amount: number;
  items: CartItem[];
  payment_method: string;
}
