import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLeague, leagues } from "@/data/catalog";
import { CatalogPage, type CatalogQuery } from "@/features/catalog/components/catalog-page";
import { listCatalogProducts } from "@/server/repositories/catalog";

interface Props { params: Promise<{ slug: string }>; searchParams: Promise<CatalogQuery> }
export function generateStaticParams() { return leagues.map((league) => ({ slug: league.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const league = getLeague((await params).slug); return league ? { title: `${league.name} football shirts`, description: league.description, alternates: { canonical: `/leagues/${league.slug}` } } : {}; }
export default async function LeaguePage({ params, searchParams }: Props) { const league = getLeague((await params).slug); if (!league) notFound(); const products = await listCatalogProducts(); return <CatalogPage title={league.name} eyebrow={`${league.country.toUpperCase()} / CLUBS / KITS`} description={league.description} items={products.filter((product) => product.leagueSlug === league.slug)} query={await searchParams} accent={league.accent} />; }
