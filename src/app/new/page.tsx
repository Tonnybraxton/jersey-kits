import type { Metadata } from "next";
import { CatalogPage, type CatalogQuery } from "@/features/catalog/components/catalog-page";
import { listCatalogProducts } from "@/server/repositories/catalog";

export const metadata: Metadata = { title: "New 2026/27 football kits", description: "Shop the latest 2026/27 football shirts and kits." };
export default async function NewPage({ searchParams }: { searchParams: Promise<CatalogQuery> }) { const products = await listCatalogProducts(); return <CatalogPage title="New 2026/27" eyebrow="THE SEASON STARTS HERE" description="Fresh home, away and third shirts for the new campaign, with every available version and size clearly labelled." items={products.filter((product) => product.season === "2026/27")} query={await searchParams} />; }
