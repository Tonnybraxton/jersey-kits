import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { clubs, getClub, getLeague, players } from "@/data/catalog";
import {
  CatalogPage,
  type CatalogQuery,
} from "@/features/catalog/components/catalog-page";
import { FootballFigures } from "@/features/editorial/components/football-figures";
import { listCatalogProducts } from "@/server/repositories/catalog";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<CatalogQuery>;
}
export function generateStaticParams() {
  return clubs.map((club) => ({ slug: club.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const club = getClub((await params).slug);
  return club
    ? {
        title: `${club.name} store`,
        description: `Shop ${club.name} home, away, third and heritage shirts from 2022/23 through 2026/27.`,
        alternates: { canonical: `/clubs/${club.slug}` },
      }
    : {};
}

function lightColor(hex: string) {
  const value = hex.replace("#", "");
  if (value.length !== 6) return false;
  const [r, g, b] = [0, 2, 4].map((offset) =>
    Number.parseInt(value.slice(offset, offset + 2), 16),
  );
  return (r * 299 + g * 587 + b * 114) / 1000 > 168;
}

export default async function ClubPage({ params, searchParams }: Props) {
  const club = getClub((await params).slug);
  if (!club) notFound();
  const league = getLeague(club.leagueSlug);
  const catalog = await listCatalogProducts();
  const clubProducts = catalog.filter(
    (product) => product.clubSlug === club.slug,
  );
  const legends = players
    .filter((player) => player.clubSlug === club.slug)
    .slice(0, 2);
  const foreground = lightColor(club.primaryColor) ? "#11110f" : "#ffffff";
  const mutedForeground = lightColor(club.primaryColor)
    ? "rgba(17,17,15,.62)"
    : "rgba(255,255,255,.68)";
  const queries = await searchParams;

  return (
    <div>
      <section
        className="relative min-h-[39rem] overflow-hidden"
        style={{ color: foreground, backgroundColor: club.primaryColor }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `linear-gradient(125deg, ${club.primaryColor} 0 38%, ${club.secondaryColor} 38% 53%, ${club.tertiaryColor ?? club.primaryColor} 53% 68%, ${club.primaryColor} 68%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        {legends.length ? (
          <div className="absolute inset-y-0 right-0 hidden w-[58%] md:block">
            {legends.map((legend, index) => (
              <div
                key={legend.id}
                className="absolute bottom-0 h-[94%] w-[62%]"
                style={{
                  right: `${index * 33}%`,
                  opacity: index === 0 ? 0.92 : 0.48,
                }}
              >
                <Image
                  src={legend.image}
                  alt={`Original silhouette artwork celebrating ${legend.name}`}
                  fill
                  priority={index === 0}
                  sizes="45vw"
                  unoptimized
                  className="object-cover object-top mix-blend-luminosity"
                />
              </div>
            ))}
          </div>
        ) : (
          <FootballFigures
            className="absolute right-0 bottom-0 hidden h-[85%] w-auto opacity-75 md:block"
            primary={club.secondaryColor}
            secondary={club.tertiaryColor ?? foreground}
          />
        )}
        <div className="container-shell relative z-10 flex min-h-[39rem] flex-col justify-between py-8 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <Link
              href={`/leagues/${club.leagueSlug}`}
              className="text-xs font-black tracking-widest hover:underline"
              style={{ color: mutedForeground }}
            >
              {league?.name.toUpperCase()} / {club.country.toUpperCase()}
            </Link>
            <p
              className="rounded-full border px-4 py-2 text-[10px] font-black tracking-widest"
              style={{ borderColor: mutedForeground }}
            >
              2022/23 — 2026/27
            </p>
          </div>
          <div className="max-w-3xl pb-5">
            <div className="relative mb-7 size-28 md:size-36">
              <Image
                src={club.crest}
                alt={`${club.name} original development badge`}
                fill
                sizes="144px"
                unoptimized
                className="object-contain drop-shadow-xl"
              />
            </div>
            <p
              className="text-xs font-black tracking-[.22em]"
              style={{ color: mutedForeground }}
            >
              {club.heritageLabel.toUpperCase()}
            </p>
            <h1 className="font-display mt-3 text-6xl leading-[.92] text-balance md:text-8xl">
              {club.name}
            </h1>
            <p
              className="mt-5 max-w-xl text-sm leading-6 text-pretty"
              style={{ color: mutedForeground }}
            >
              {club.identity}. Explore every home, away and third shirt from
              five seasons, plus the heritage icon edition.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Link
                href="?season=2026%2F27"
                className="rounded-full px-5 py-3 text-xs font-bold"
                style={{
                  color: club.primaryColor,
                  backgroundColor: club.secondaryColor,
                }}
              >
                Current kits
              </Link>
              <Link
                href="?season=2022%2F23"
                className="rounded-full border px-5 py-3 text-xs font-bold"
                style={{ borderColor: mutedForeground }}
              >
                22/23 archive
              </Link>
              <Link
                href="?kitType=Retro"
                className="rounded-full border px-5 py-3 text-xs font-bold"
                style={{ borderColor: mutedForeground }}
              >
                Heritage icon
              </Link>
            </div>
          </div>
        </div>
      </section>
      {legends.length ? (
        <section className="border-line bg-ink border-b py-8 text-white">
          <div className="container-shell flex flex-wrap items-center gap-6">
            <p className="mr-auto text-xs font-black tracking-[.2em] text-white/50">
              ICONS IN THE ARCHIVE
            </p>
            {legends.map((legend) => (
              <Link
                key={legend.id}
                href={`/players/${legend.slug}`}
                className="flex items-center gap-3"
              >
                <span className="flex size-9 items-center justify-center rounded-full border border-white/20 text-xs font-black">
                  {legend.number}
                </span>
                <span>
                  <span className="block text-sm font-bold">{legend.name}</span>
                  <span className="text-[10px] text-white/50">
                    {legend.era}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <CatalogPage
        title={club.name}
        eyebrow={`CLUB STORE / ${clubProducts.length} DESIGNS`}
        description={`Complete ${club.name} shirt archive.`}
        items={clubProducts}
        query={queries}
        hideHero
      />
    </div>
  );
}
