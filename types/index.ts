export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  comparePrice?: number | null;
  categoryId: string;
  category?: Category;
  isESX: boolean;
  isQBCore: boolean;
  isQBox: boolean;
  isStandalone: boolean;
  frameworks?: string | null;
  images: string[];
  thumbnail?: string | null;
  downloadUrl?: string | null;
  fileSize?: string | null;
  version?: string | null;
  stock: number;
  isDigital: boolean;
  isFeatured: boolean;
  isTopSeller: boolean;
  isActive: boolean;
  metaTitle?: string | null;
  metaDescription?: string | null;
  rating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  image?: string | null;
  color?: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
}

export interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  role: string;
  avatar?: string | null;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: string;
  paymentStatus: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  createdAt: Date;
  orderItems: OrderItem[];
}

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  total: number;
}

export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  title?: string | null;
  comment: string;
  isVerifiedPurchase: boolean;
  isApproved: boolean;
  createdAt: Date;
  user?: User;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userId: string;
  subject: string;
  category: string;
  status: string;
  priority: string;
  orderId?: string | null;
  createdAt: Date;
  messages: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  senderId: string;
  message: string;
  isAdmin: boolean;
  createdAt: Date;
}

export interface Partner {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logo?: string | null;
  website?: string | null;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface Discount {
  id: string;
  code: string;
  type: string;
  value: number;
  minPurchase?: number | null;
  maxDiscount?: number | null;
  usageLimit?: number | null;
  usageCount: number;
  isActive: boolean;
  expiresAt?: Date | null;
  appliesToAll: boolean;
  categories?: string | null;
}
