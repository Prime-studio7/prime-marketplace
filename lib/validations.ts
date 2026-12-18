import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const checkoutSchema = z.object({
  email: z.string().email("Invalid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State/Province is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
  country: z.string().min(1, "Country is required"),
  discountCode: z.string().optional(),
});

export const supportTicketSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  category: z.enum(["ORDER", "PAYMENT", "TECHNICAL", "GENERAL"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
  orderId: z.string().optional(),
});

export const reviewSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  rating: z.number().min(1).max(5),
  title: z.string().optional(),
  comment: z.string().min(10, "Comment must be at least 10 characters"),
});

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  shortDescription: z.string().optional(),
  price: z.string().min(1, "Price is required"),
  comparePrice: z.string().optional(),
  categoryId: z.string().min(1, "Category is required"),
  isESX: z.boolean().default(false),
  isQBCore: z.boolean().default(false),
  isQBox: z.boolean().default(false),
  isStandalone: z.boolean().default(false),
  frameworks: z.string().optional(),
  images: z.string().default("[]"),
  thumbnail: z.string().optional(),
  downloadUrl: z.string().optional(),
  fileSize: z.string().optional(),
  version: z.string().optional(),
  stock: z.number().default(-1),
  isDigital: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isTopSeller: z.boolean().default(false),
  isActive: z.boolean().default(true),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
});

export const discountSchema = z.object({
  code: z.string().min(1, "Code is required").toUpperCase(),
  type: z.enum(["PERCENTAGE", "FIXED"]),
  value: z.string().min(1, "Value is required"),
  minPurchase: z.string().optional(),
  maxDiscount: z.string().optional(),
  usageLimit: z.string().optional(),
  expiresAt: z.string().optional(),
  appliesToAll: z.boolean().default(true),
  categories: z.string().optional(),
});
