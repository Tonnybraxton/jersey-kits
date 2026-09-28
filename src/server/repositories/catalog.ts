import type { Prisma } from "@prisma/client";

import { products as developmentProducts } from "@/data/catalog";
import type { Audience, InventoryStatus, KitType, Product, ProductBadge, ProductVersion } from "@/data/types";
import { db } from "@/server/db/client";

const productInclude = {
  club: true,
  league: true,
  season: true,
  manufacturer: true,
  category: true,
  images: { orderBy: { sortOrder: "asc" as const } },
  variants: { include: { size: true, inventory: true }, orderBy: { createdAt: "asc" as const } },
  badgeCompatibility: { include: { badge: true } },
  personalizationOptions: true,
} satisfies Prisma.ProductInclude;

type ProductRecord = Prisma.ProductGetPayload<{ include: typeof productInclude }>;

export async function listCatalogProducts(): Promise<Product[]> {
  if (!process.env.DATABASE_URL) return developmentProducts;
  try {
    const records = await db.product.findMany({ where: { status: "ACTIVE", deletedAt: null }, include: productInclude, orderBy: [{ featured: "desc" }, { releaseDate: "desc" }, { createdAt: "desc" }] });
    return records.map(mapProduct);
  } catch (error) {
    if (process.env.NODE_ENV === "production") throw error;
    return developmentProducts;
  }
}

export async function getCatalogProduct(slug: string): Promise<Product | undefined> {
  if (!process.env.DATABASE_URL) return developmentProducts.find((product) => product.slug === slug);
  try {
    const record = await db.product.findFirst({ where: { slug, status: "ACTIVE", deletedAt: null }, include: productInclude });
    return record ? mapProduct(record) : undefined;
  } catch (error) {
    if (process.env.NODE_ENV === "production") throw error;
    return developmentProducts.find((product) => product.slug === slug);
  }
}

function mapProduct(record: ProductRecord): Product {
  return {
    id: record.id,
    name: record.name,
    slug: record.slug,
    shortDescription: record.shortDescription ?? record.name,
    description: record.description,
    clubSlug: record.club?.slug,
    leagueSlug: record.league?.slug,
    season: record.season?.name ?? "Unspecified",
    manufacturer: record.manufacturer?.name ?? "Unspecified",
    category: record.category?.name ?? "Other",
    productType: record.productType,
    kitType: allowedKitType(record.kitType),
    version: allowedVersion(record.version),
    audience: allowedAudience(record.audience),
    sleeve: record.sleeveType === "Long Sleeve" ? "Long Sleeve" : record.sleeveType === "Short Sleeve" ? "Short Sleeve" : "N/A",
    basePrice: Number(record.basePrice),
    salePrice: record.salePrice ? Number(record.salePrice) : undefined,
    currency: allowedCurrency(record.currency),
    images: record.images.length ? record.images.map((image) => image.url) : ["/images/products/jersey-white.svg", "/images/products/jersey-white-back.svg"],
    badge: productBadge(record),
    featured: record.featured,
    officiallyLicensedProduct: record.officiallyLicensedProduct,
    authorizedRetailer: record.authorizedRetailer,
    authenticityNotes: record.authenticityNotes ?? undefined,
    materialDescription: record.materialDescription ?? "Material information has not been supplied.",
    careInstructions: record.careInstructions ?? "Follow the care label supplied with the product.",
    inventoryTier: record.inventoryTier,
    variants: record.variants.map((variant) => ({
      id: variant.id,
      sku: variant.sku,
      size: variant.size?.name ?? "One size",
      stock: variant.inventory?.stockQuantity ?? 0,
      reserved: variant.inventory?.reservedQuantity ?? 0,
      status: allowedInventoryStatus(variant.inventory?.status),
      priceAdjustment: Number(variant.priceAdjustment),
    })),
    personalization: record.personalizationOptions.some((option) => option.enabled),
    compatibleBadges: record.badgeCompatibility.map((rule) => rule.badge.slug),
  };
}

function productBadge(record: ProductRecord): ProductBadge | undefined {
  if (record.salePrice) return "SALE";
  if (record.limitedEdition) return "LIMITED";
  if (record.preorder) return "PREORDER";
  if (record.bestseller) return "BESTSELLER";
  if (record.restocked) return "RESTOCKED";
  if (record.isNew) return "NEW";
  if (record.version === "Authentic") return "AUTHENTIC";
  return undefined;
}

function allowedKitType(value: string | null): KitType { return ["Home", "Away", "Third", "Goalkeeper", "Training", "Lifestyle", "Retro"].includes(value ?? "") ? value as KitType : "Lifestyle"; }
function allowedVersion(value: string | null): ProductVersion { return ["Replica", "Authentic", "Fan", "Match", "Stadium"].includes(value ?? "") ? value as ProductVersion : "Fan"; }
function allowedAudience(value: string | null): Audience { return ["Men", "Women", "Kids", "Infant", "Unisex"].includes(value ?? "") ? value as Audience : "Unisex"; }
function allowedCurrency(value: string): "KES" | "USD" | "GBP" | "EUR" { return ["KES", "USD", "GBP", "EUR"].includes(value) ? value as "KES" | "USD" | "GBP" | "EUR" : "KES"; }
function allowedInventoryStatus(value?: string): InventoryStatus { return ["IN_STOCK", "LOW_STOCK", "PREORDER", "OUT_OF_STOCK"].includes(value ?? "") ? value as InventoryStatus : "OUT_OF_STOCK"; }
