export type Currency = "KES" | "USD" | "GBP" | "EUR";
export type ProductVersion =
  "Replica" | "Authentic" | "Fan" | "Match" | "Stadium";
export type KitType =
  "Home" | "Away" | "Third" | "Goalkeeper" | "Training" | "Lifestyle" | "Retro";
export type Audience = "Men" | "Women" | "Kids" | "Infant" | "Unisex";
export type InventoryStatus =
  "IN_STOCK" | "LOW_STOCK" | "PREORDER" | "OUT_OF_STOCK";
export type ProductBadge =
  | "NEW"
  | "BESTSELLER"
  | "AUTHENTIC"
  | "LIMITED"
  | "RESTOCKED"
  | "PREORDER"
  | "SALE";

export interface League {
  id: string;
  name: string;
  slug: string;
  country: string;
  accent: string;
  description: string;
  image: string;
}

export interface Club {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  leagueSlug: string;
  country: string;
  primaryColor: string;
  secondaryColor: string;
  tertiaryColor?: string;
  crest: string;
  featured: boolean;
  identity: string;
  heritageLabel: string;
}

export interface Player {
  id: string;
  name: string;
  slug: string;
  clubSlug: string;
  number: number;
  position: string;
  country: string;
  image: string;
  kind: "Current" | "Legend";
  era: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  stock: number;
  reserved: number;
  status: InventoryStatus;
  priceAdjustment?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  clubSlug?: string;
  leagueSlug?: string;
  season: string;
  manufacturer: string;
  category: string;
  productType: string;
  kitType: KitType;
  version: ProductVersion;
  audience: Audience;
  sleeve: "Short Sleeve" | "Long Sleeve" | "N/A";
  basePrice: number;
  salePrice?: number;
  currency: Currency;
  images: string[];
  badge?: ProductBadge;
  rating?: number;
  reviewCount?: number;
  featured: boolean;
  officiallyLicensedProduct: boolean;
  authorizedRetailer: boolean;
  authenticityNotes?: string;
  materialDescription: string;
  careInstructions: string;
  inventoryTier: "A" | "B" | "C";
  variants: ProductVariant[];
  personalization: boolean;
  compatibleBadges: string[];
}

export interface CompetitionBadge {
  id: string;
  name: string;
  price: number;
  currency: Currency;
  competition: string;
  eligibleLeagueSlugs: string[];
  eligibleSeasons: string[];
}
