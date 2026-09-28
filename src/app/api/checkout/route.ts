import { NextResponse } from "next/server";

import { competitionBadges } from "@/data/catalog";
import { checkoutSchema } from "@/features/checkout/schema";
import { listCatalogProducts } from "@/server/repositories/catalog";
import { persistPendingOrder, type PricedCheckoutLine } from "@/server/repositories/orders";
import { getPaymentProvider } from "@/server/services/payments";

const shippingRates = { NAIROBI_SAME_DAY: 450, KENYA_STANDARD: 650, PICKUP: 0 } as const;

export async function POST(request: Request) {
  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check your checkout details.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  try {
    const products = await listCatalogProducts();
    let subtotal = 0;
    const pricedLines: PricedCheckoutLine[] = [];
    for (const line of parsed.data.lines) {
      const product = products.find((item) => item.id === line.productId);
      const variant = product?.variants.find((item) => item.id === line.variantId);
      if (!product || !variant) return NextResponse.json({ error: "A product in your bag is no longer available." }, { status: 409 });
      if (variant.stock - variant.reserved < line.quantity) return NextResponse.json({ error: `${product.name} in size ${variant.size} has insufficient available stock.` }, { status: 409 });
      const badge = line.badgeId ? competitionBadges.find((item) => item.id === line.badgeId && product.compatibleBadges.includes(item.id)) : undefined;
      if (line.badgeId && !badge) return NextResponse.json({ error: "A selected competition badge is not compatible with this shirt." }, { status: 409 });
      const unitPrice = (product.salePrice ?? product.basePrice) + (line.personalization ? 1800 : 0) + (badge?.price ?? 0);
      const total = unitPrice * line.quantity;
      subtotal += total;
      pricedLines.push({ input: line, product, sku: variant.sku, size: variant.size, unitPrice, total, badge });
    }
    const shipping = shippingRates[parsed.data.shippingMethod];
    const total = subtotal + shipping;
    const orderNumber = `PK-${new Date().toISOString().slice(2, 10).replaceAll("-", "")}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
    const provider = getPaymentProvider(parsed.data.paymentMethod);
    const payment = await provider.createPayment({ orderNumber, amount: total, currency: "KES", email: parsed.data.email, phone: parsed.data.phone });
    const persistence = await persistPendingOrder(parsed.data, pricedLines, { number: orderNumber, subtotal, shipping, total, currency: "KES" }, payment);
    return NextResponse.json({ order: { number: orderNumber, status: "PENDING_PAYMENT", subtotal, shipping, total, currency: "KES", persisted: persistence.persisted }, payment });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Payment could not be initialized.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
