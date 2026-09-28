import type { Product } from "@/data/types";
import type { CheckoutInput } from "@/features/checkout/schema";
import { db } from "@/server/db/client";
import type { PaymentResult } from "@/server/services/payments/types";

export interface PricedCheckoutLine {
  input: CheckoutInput["lines"][number];
  product: Product;
  sku: string;
  size: string;
  unitPrice: number;
  total: number;
  badge?: { id: string; name: string; price: number };
}

export async function persistPendingOrder(input: CheckoutInput, lines: PricedCheckoutLine[], summary: { number: string; subtotal: number; shipping: number; total: number; currency: string }, payment: PaymentResult) {
  if (!process.env.DATABASE_URL) return { persisted: false, id: undefined };
  const result = await db.$transaction(async (tx) => {
    const address = await tx.address.create({ data: { type: "SHIPPING", firstName: input.firstName, lastName: input.lastName, phone: input.phone, line1: input.address, city: input.city, county: input.county, countryCode: input.countryCode } });
    const resolved = await Promise.all(lines.map(async (line) => {
      const product = await tx.product.findUnique({ where: { slug: line.product.slug } });
      const variant = await tx.productVariant.findUnique({ where: { sku: line.sku }, include: { inventory: true } });
      if (!product || !variant?.inventory) throw new Error(`${line.product.name} is not synchronized with the database catalog.`);
      if (variant.inventory.stockQuantity - variant.inventory.reservedQuantity < line.input.quantity) throw new Error(`${line.product.name} in size ${line.size} no longer has sufficient available stock.`);
      await tx.inventory.update({ where: { variantId: variant.id }, data: { reservedQuantity: { increment: line.input.quantity } } });
      return { line, productId: product.id, variantId: variant.id };
    }));
    const order = await tx.order.create({
      data: {
        number: summary.number, email: input.email, phone: input.phone, shippingAddressId: address.id, currency: summary.currency,
        subtotal: summary.subtotal, shippingTotal: summary.shipping, total: summary.total,
        items: { create: resolved.map(({ line, productId, variantId }) => ({ productId, variantId, sku: line.sku, name: line.product.name, size: line.size, quantity: line.input.quantity, unitPrice: line.unitPrice, total: line.total, personalization: line.input.personalization ?? undefined, badgeSelection: line.badge ?? undefined, productSnapshot: { slug: line.product.slug, name: line.product.name, image: line.product.images[0], version: line.product.version, season: line.product.season } })) },
        payments: { create: { provider: payment.provider, method: input.paymentMethod, providerReference: payment.reference, status: "PENDING", amount: summary.total, currency: summary.currency, metadata: { sandboxStatus: payment.status } } },
      },
    });
    return order.id;
  }, { isolationLevel: "Serializable" });
  return { persisted: true, id: result };
}
