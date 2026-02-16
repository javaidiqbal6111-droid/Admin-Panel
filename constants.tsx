
import { OrderStatus, ProductStatus, Product, Order, SiteContent, StoreSettings, Employee } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'P-001',
    name: 'MacBook Pro 16" M3 Max',
    description: 'The ultimate pro laptop. With the M3 Max chip, it handles the most demanding workflows with ease.',
    price: 3499.99,
    stock: 15,
    category: 'Laptops',
    images: ['https://picsum.photos/seed/macbookpro/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-002',
    name: 'Dell XPS 15 OLED',
    description: 'Stunning 3.5K OLED touch display with 13th Gen Intel Core processors. Minimalist and powerful.',
    price: 2199.00,
    stock: 8,
    category: 'Laptops',
    images: ['https://picsum.photos/seed/dellxps/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-003',
    name: 'ASUS ROG Zephyrus G14',
    description: 'The world\'s most powerful 14-inch gaming laptop. High-performance gaming on the go.',
    price: 1599.99,
    stock: 22,
    category: 'Laptops',
    images: ['https://picsum.photos/seed/zephyrus/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-004',
    name: 'ThinkPad X1 Carbon Gen 11',
    description: 'The gold standard of business laptops. Lightweight, durable, and legendary keyboard.',
    price: 1899.00,
    stock: 30,
    category: 'Laptops',
    images: ['https://picsum.photos/seed/thinkpad/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-005',
    name: 'NVIDIA GeForce RTX 4090',
    description: 'The ultimate GeForce GPU. It brings an enormous leap in performance, efficiency, and AI-powered graphics.',
    price: 1599.00,
    stock: 4,
    category: 'Hardware',
    images: ['https://picsum.photos/seed/rtx4090/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-006',
    name: 'Samsung Odyssey G9 49"',
    description: '1000R curved screen with Dual QHD resolution. The ultimate gaming monitor experience.',
    price: 1299.99,
    stock: 12,
    category: 'Monitors',
    images: ['https://picsum.photos/seed/odyssey/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-007',
    name: 'Logitech G Pro X Superlight',
    description: 'Designed with pros. Engineered to win. The ultimate lightweight gaming mouse.',
    price: 149.00,
    stock: 55,
    category: 'Peripherals',
    images: ['https://picsum.photos/seed/logitech/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-008',
    name: 'Framework Laptop 13',
    description: 'A thin, light, high-performance 13.5” laptop that is designed to be upgraded, customized, and repaired.',
    price: 1049.00,
    stock: 18,
    category: 'Laptops',
    images: ['https://picsum.photos/seed/framework/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-009',
    name: 'AMD Ryzen 9 7950X',
    description: '16 Cores and 32 processing threads. The best for creators and gamers alike.',
    price: 549.00,
    stock: 25,
    category: 'Hardware',
    images: ['https://picsum.photos/seed/ryzen9/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-010',
    name: 'Corsair Vengeance RGB 64GB DDR5',
    description: 'Optimized for Intel motherboards. High-performance memory with dynamic RGB lighting.',
    price: 229.99,
    stock: 40,
    category: 'Hardware',
    images: ['https://picsum.photos/seed/corsair/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-011',
    name: 'Keychron Q1 Pro Wireless',
    description: 'A fully customizable mechanical keyboard with QMK/VIA support and full aluminum body.',
    price: 199.00,
    stock: 15,
    category: 'Peripherals',
    images: ['https://picsum.photos/seed/keychron/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-012',
    name: 'Synology DiskStation DS923+',
    description: 'A powerful and compact 4-bay NAS solution for home and small business data management.',
    price: 599.00,
    stock: 9,
    category: 'Storage',
    images: ['https://picsum.photos/seed/synology/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'P-013',
    name: 'Razer Blade 18 (2024)',
    description: 'Desktop-grade power in a laptop. Featuring the world\'s first 18” 4K 165Hz display.',
    price: 4499.99,
    stock: 3,
    category: 'Laptops',
    images: ['https://picsum.photos/seed/razerblade/600/600'],
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-001',
    name: 'Sarah Chen',
    email: 'sarah@nova.com',
    username: 'sarah_nova',
    role: 'admin',
    status: 'active',
    lastLogin: new Date().toISOString()
  },
  {
    id: 'EMP-002',
    name: 'Marcus Wright',
    email: 'marcus@nova.com',
    username: 'marcus_w',
    role: 'employee',
    status: 'active',
    lastLogin: new Date().toISOString()
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Doe',
    customerEmail: 'john@example.com',
    customerPhone: '+1 234 567 890',
    address: '123 Main St, New York, NY',
    items: [{ productId: 'P-001', productName: 'MacBook Pro 16" M3 Max', quantity: 1, price: 3499.99 }],
    totalAmount: 3499.99,
    status: OrderStatus.PENDING,
    createdAt: new Date().toISOString()
  },
  {
    id: 'ORD-002',
    customerName: 'Jane Smith',
    customerEmail: 'jane@example.com',
    customerPhone: '+1 987 654 321',
    address: '456 Oak Ave, Los Angeles, CA',
    items: [{ productId: 'P-003', productName: 'ASUS ROG Zephyrus G14', quantity: 1, price: 1599.99 }],
    totalAmount: 1599.99,
    status: OrderStatus.SHIPPED,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_CONTENT: SiteContent = {
  homeBannerText: 'Next-Generation Computing',
  homeBannerSubtext: 'Empower your workflow with the most advanced hardware on the planet.',
  homeBannerImage: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=1200',
  aboutText: 'Nova is a premium retailer of high-performance computing equipment. We specialize in laptops, desktops, and custom workstations for professionals, gamers, and developers.',
  contactEmail: 'support@novastore.com',
  contactPhone: '+1 800 NOVA-PRO',
  contactAddress: '789 Tech Boulevard, San Francisco, CA',
  footerText: '© 2024 Nova Computing. High-Performance Hardware for the Modern Era.'
};

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'Nova Computing',
  adminEmail: 'admin@nova.com'
};
