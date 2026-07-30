export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  specs: { label: string; value: string }[];
  price: number;
  discountPrice: number | null;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  isNew: boolean;
  isBestSeller: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  color: string;
  size: string;
  qty: number;
}

export interface OrderItem {
  productId: number;
  name: string;
  image: string;
  price: number;
  color: string;
  size: string;
  qty: number;
}

export interface Order {
  id: number;
  trackingCode: string;
  firstName: string;
  lastName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  notes: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  paymentStatus: string;
  shippingStatus: string;
  receiptImage: string | null;
  userId: number | null;
  createdAt: string;
}

export const SHIPPING_STATUSES = [
  "در انتظار پرداخت",
  "در انتظار تایید",
  "آماده ارسال",
  "ارسال شد",
  "تحویل داده شد",
  "لغو شد",
] as const;

export const PAYMENT_STATUSES = [
  "در انتظار پرداخت",
  "در انتظار تایید",
  "پرداخت تایید شد",
  "لغو شد",
] as const;
