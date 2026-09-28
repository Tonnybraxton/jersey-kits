import { NextResponse } from "next/server";
import { z } from "zod";

import { currentStaffSession } from "@/server/auth/current-session";
import { db } from "@/server/db/client";
import { isSameOrigin } from "@/server/security/origin";

const productInput = z.object({
  name: z.string().trim().min(3).max(160),
  slug: z.string().trim().min(3).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(10).max(10000),
  shortDescription: z.string().trim().max(240).optional(),
  skuRoot: z.string().trim().min(3).max(80).regex(/^[A-Z0-9-]+$/),
  productType: z.string().trim().min(2).max(80),
  basePrice: z.coerce.number().nonnegative().max(100000000),
  currency: z.enum(["KES", "USD", "GBP", "EUR"]),
  status: z.enum(["DRAFT", "ACTIVE"]),
});

export async function GET() {
  if (!await currentStaffSession()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!process.env.DATABASE_URL) return NextResponse.json({ products: [], databaseConfigured: false });
  const products = await db.product.findMany({ where: { deletedAt: null }, select: { id: true, name: true, slug: true, skuRoot: true, basePrice: true, currency: true, status: true, updatedAt: true }, orderBy: { updatedAt: "desc" }, take: 100 });
  return NextResponse.json({ products, databaseConfigured: true });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  if (!await currentStaffSession()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "Configure DATABASE_URL before creating products." }, { status: 503 });
  const parsed = productInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check the product fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  try {
    const product = await db.product.create({ data: { ...parsed.data, audience: "Unisex", inventoryTier: "C", officiallyLicensedProduct: false, authorizedRetailer: false } });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error && error.message.includes("Unique constraint") ? "Slug or SKU root already exists." : "Product could not be created.";
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
