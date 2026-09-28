import type { Metadata } from "next";
import { CatalogPage, type CatalogQuery } from "@/features/catalog/components/catalog-page";
import { listCatalogProducts } from "@/server/repositories/catalog";
export const metadata: Metadata = { title: "The Retro Vault", description: "Historic football shirts, heritage reissues and the stories behind them." };
export default async function RetroPage({ searchParams }: { searchParams: Promise<CatalogQuery> }) { const products = await listCatalogProducts(); return <CatalogPage title="The Retro Vault" eyebrow="THE SHIRTS / THE SEASONS / THE MOMENTS" description="Heritage reissues, historic-inspired shirts and collector pieces. Every item is clearly described as original, reissue or inspired product." items={products.filter((product) => product.kitType === "Retro")} query={await searchParams} accent="#4a3426" />; }
