import type { Metadata } from "next";

import { WishlistPage } from "@/features/wishlist/components/wishlist-page";
import { listCatalogProducts } from "@/server/repositories/catalog";

export const metadata: Metadata = { title: "Wishlist" };

export default async function Page() {
  return <WishlistPage products={await listCatalogProducts()} />;
}
