import { z } from "zod";

export const checkoutLineSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
  personalization: z.object({ mode: z.enum(["player", "custom"]), name: z.string().max(12), number: z.number().int().min(0).max(99), price: z.number().nonnegative() }).optional(),
  badgeId: z.string().optional(),
});

export const checkoutSchema = z.object({
  email: z.email("Enter a valid email address"),
  phone: z.string().trim().min(9, "Enter a valid phone number").max(20),
  firstName: z.string().trim().min(2).max(50),
  lastName: z.string().trim().min(2).max(50),
  address: z.string().trim().min(5).max(150),
  city: z.string().trim().min(2).max(80),
  county: z.string().trim().min(2).max(80),
  countryCode: z.string().length(2).default("KE"),
  shippingMethod: z.enum(["NAIROBI_SAME_DAY", "KENYA_STANDARD", "PICKUP"]),
  paymentMethod: z.enum(["MPESA", "CARD", "MOCK"]),
  lines: z.array(checkoutLineSchema).min(1, "Your bag is empty").max(40),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
