
import { Product, Order, SiteContent, StoreSettings, Employee } from '../types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_CONTENT, INITIAL_SETTINGS, INITIAL_EMPLOYEES } from '../constants';

const KEYS = {
  PRODUCTS: 'nova_admin_products',
  ORDERS: 'nova_admin_orders',
  CONTENT: 'nova_admin_content',
  SETTINGS: 'nova_admin_settings',
  AUTH: 'nova_admin_auth',
  EMPLOYEES: 'nova_admin_employees'
};

const get = <T,>(key: string, initial: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : initial;
};

const set = <T,>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const storageService = {
  getProducts: () => get<Product[]>(KEYS.PRODUCTS, INITIAL_PRODUCTS),
  saveProducts: (products: Product[]) => set(KEYS.PRODUCTS, products),
  
  getOrders: () => get<Order[]>(KEYS.ORDERS, INITIAL_ORDERS),
  saveOrders: (orders: Order[]) => set(KEYS.ORDERS, orders),
  
  getContent: () => get<SiteContent>(KEYS.CONTENT, INITIAL_CONTENT),
  saveContent: (content: SiteContent) => set(KEYS.CONTENT, content),
  
  getSettings: () => get<StoreSettings>(KEYS.SETTINGS, INITIAL_SETTINGS),
  saveSettings: (settings: StoreSettings) => set(KEYS.SETTINGS, settings),

  getEmployees: () => get<Employee[]>(KEYS.EMPLOYEES, INITIAL_EMPLOYEES),
  saveEmployees: (employees: Employee[]) => set(KEYS.EMPLOYEES, employees),
  
  getAuth: () => get<{ isAuthenticated: boolean } | null>(KEYS.AUTH, null),
  saveAuth: (auth: { isAuthenticated: boolean }) => set(KEYS.AUTH, auth),
  clearAuth: () => localStorage.removeItem(KEYS.AUTH)
};
