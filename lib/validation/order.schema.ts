import { z } from "zod";

// Customer validation schema
export const customerSchema = z.object({
  fullName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  phone: z.string().regex(/^0[5-7][0-9]{8}$/, "Numéro de téléphone marocain invalide"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  address: z.string().min(10, "L'adresse doit contenir au moins 10 caractères"),
  city: z.string().min(1, "La ville est obligatoire"),
});

// Order item validation schema
export const orderItemSchema = z.object({
  productId: z.string().min(1, "ID produit requis"),
  quantity: z.number().int().min(1, "La quantité doit être au moins 1"),
  price: z.number().positive("Le prix doit être positif"),
});

// Order validation schema
export const orderSchema = z.object({
  customer: customerSchema,
  items: z.array(orderItemSchema).min(1, "Au moins un article est requis"),
  paymentMethod: z.enum(["CASH_ON_DELIVERY"], {
    errorMap: () => ({ message: "Méthode de paiement invalide" }),
  }),
  promoCode: z.string().optional(),
  notes: z.string().optional(),
});

// Order status update schema
export const orderStatusUpdateSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONFIRMED", 
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
    "REFUNDED"
  ]),
  notes: z.string().optional(),
  trackingNumber: z.string().optional(),
  estimatedDelivery: z.string().datetime().optional(),
});

// Promo code validation schema
export const promoCodeSchema = z.object({
  code: z.string().min(3, "Le code doit contenir au moins 3 caractères"),
  type: z.enum(["PERCENTAGE", "FIXED_AMOUNT"]),
  value: z.number().positive("La valeur doit être positive"),
  minOrderAmount: z.number().positive().optional(),
  maxUses: z.number().int().positive().optional(),
  validFrom: z.string().datetime(),
  validUntil: z.string().datetime().optional(),
  description: z.string().min(1, "Description requise"),
  descriptionAr: z.string().min(1, "Description arabe requise"),
});

// Contact form validation schema
export const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().regex(/^0[5-7][0-9]{8}$/, "Numéro de téléphone marocain invalide").optional(),
  subject: z.string().min(5, "Le sujet doit contenir au moins 5 caractères"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

// Newsletter subscription schema
export const newsletterSchema = z.object({
  email: z.string().email("Email invalide"),
  language: z.enum(["fr", "ar"]).default("fr"),
});

// Admin user schema
export const adminUserSchema = z.object({
  email: z.string().email("Email invalide"),
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
  role: z.enum(["SUPER_ADMIN", "ADMIN", "MODERATOR"]).default("ADMIN"),
});

// Product schema
export const productSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  nameAr: z.string().min(1, "Le nom arabe est requis"),
  description: z.string().min(10, "La description doit contenir au moins 10 caractères"),
  descriptionAr: z.string().min(10, "La description arabe doit contenir au moins 10 caractères"),
  price: z.number().positive("Le prix doit être positif"),
  originalPrice: z.number().positive().optional(),
  sku: z.string().min(1, "Le SKU est requis"),
  stock: z.number().int().min(0, "Le stock ne peut pas être négatif"),
  lowStockThreshold: z.number().int().min(0).default(10),
  isActive: z.boolean().default(true),
  images: z.string().optional(),
  weight: z.number().positive().optional(),
  dimensions: z.string().optional(),
});

// Type exports
export type CustomerInput = z.infer<typeof customerSchema>;
export type OrderItemInput = z.infer<typeof orderItemSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
export type OrderStatusUpdateInput = z.infer<typeof orderStatusUpdateSchema>;
export type PromoCodeInput = z.infer<typeof promoCodeSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type AdminUserInput = z.infer<typeof adminUserSchema>;
export type ProductInput = z.infer<typeof productSchema>;
