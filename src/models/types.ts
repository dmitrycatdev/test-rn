

export interface Product {
  id: string;
  name: string;

  price: number;

  stock: number;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;

  selected: boolean;
}

export interface OrderOption {
  id: string;
  label: string;
}

export type AnalyticsEventType = 'cart_changed';

export interface AnalyticsEventItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface AnalyticsEvent {
  id: string;
  type: AnalyticsEventType;

  timestamp: number;
  items: AnalyticsEventItem[];

  options: string[];
  total: number;
}

export type DeliveryStatus = 'idle' | 'sending' | 'success' | 'error';

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  items: OrderItem[];
  options: string[];
  total: number;
}
