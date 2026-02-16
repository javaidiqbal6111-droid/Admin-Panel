
export enum OrderStatus {
  PENDING = 'pending',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

export enum ProductStatus {
  ACTIVE = 'active',
  HIDDEN = 'hidden'
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'employee';
  name: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  username: string;
  password?: string;
  role: 'admin' | 'employee';
  status: 'active' | 'suspended';
  lastLogin?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  status: ProductStatus;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

export interface SiteContent {
  homeBannerText: string;
  homeBannerSubtext: string;
  homeBannerImage: string;
  aboutText: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  footerText: string;
}

export interface StoreSettings {
  storeName: string;
  adminEmail: string;
}
