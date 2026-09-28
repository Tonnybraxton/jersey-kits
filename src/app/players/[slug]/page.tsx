import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getClub, getPlayer, players } from "@/data/catalog";
import { ProductCard } from "@/features/catalog/components/product-card";
import { listCatalogProducts } from "@/server/repositories/catalog";

interface Props {
  params: Promise<{ slug: string }>;
}
export function generateStaticParams() {
  return players.map((player) => ({ slug: player.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const player = getPlayer((await params).slug);
  return player ? { title: `${player.name} heritage football shirts` } : {};
}

export default async function PlayerPage({ params }: Props) {
  const player = getPlayer((await params).slug);
  if (!player) notFound();
  const club = getClub(player.clubSlug);
  const catalog = await listCatalogProducts();
  const products = catalog
    .filter(
      (product) =>
        product.clubSlug === player.clubSlug &&
        (product.kitType === "Retro" || product.season === "2022/23"),
    )
    .slice(0, 8);
  return (
    <div className="container-shell py-7 md:py-12">
      <section className="bg-ink grid overflow-hidden rounded-3xl text-white md:grid-cols-2">
        <div className="relative aspect-[4/5] md:aspect-auto">
          <Image
            src={player.image}
            alt={`Original silhouette artwork celebrating ${player.name}`}
            fill
            priority
            sizes="50vw"
            unoptimized
            className="object-cover"
          />
        </div>
        <div
          className="flex flex-col justify-end p-8 md:p-12"
          style={{
            background: `linear-gradient(145deg, ${club?.primaryColor ?? "#111"}, #111 82%)`,
          }}
        >
          <p className="mb-4 text-xs font-black tracking-[.2em] text-white/60">
            {club?.name} · {player.position} · {player.era}
          </p>
          <h1 className="font-display text-6xl text-balance md:text-8xl">
            {player.name}
          </h1>
          <p className="mt-5 text-lg font-bold">
            Number {player.number} · heritage icon
          </p>
          <p className="mt-3 text-sm leading-6 text-pretty text-white/65">
            This page celebrates a recognised club icon using original
            silhouette artwork. It does not claim a photographic likeness or
            player endorsement.
          </p>
          {club ? (
            <Link
              href={`/clubs/${club.slug}`}
              className="text-ink mt-7 self-start rounded-full bg-white px-5 py-3 text-xs font-bold"
            >
              Enter the {club.name} store
            </Link>
          ) : null}
        </div>
      </section>
      <section className="py-16">
        <p className="text-muted text-xs font-black">
          ICONIC COLOURS / HERITAGE ERA
        </p>
        <h2 className="font-display mt-2 text-4xl text-balance">
          The {player.name} edit
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
