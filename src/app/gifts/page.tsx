import { CatalogPage, type CatalogQuery } from "@/features/catalog/components/catalog-page";
import { listCatalogProducts } from "@/server/repositories/catalog";
export default async function GiftsPage({ searchParams }: { searchParams: Promise<CatalogQuery> }) { const products = await listCatalogProducts(); return <CatalogPage title="Football gifts" eyebrow="FOR SUPPORTERS / KIDS / COLLECTORS" description="Gift discovery is ready for configurable price bands, recipient guides, club collections, retro pieces and accessories." items={products} query={await searchParams} accent="#795b2e" />; }
