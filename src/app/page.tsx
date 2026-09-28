import {
  BadgeCheck,
  CreditCard,
  Headphones,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

import { clubs, leagues, players } from "@/data/catalog";
import { ClubCard } from "@/features/catalog/components/club-card";
import { LeagueCard } from "@/features/catalog/components/league-card";
import { PlayerCard } from "@/features/catalog/components/player-card";
import { ProductCard } from "@/features/catalog/components/product-card";
import { Newsletter } from "@/features/home/components/newsletter";
import { ButtonLink } from "@/shared/components/ui/button";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { listCatalogProducts } from "@/server/repositories/catalog";

const trust = [
  {
    icon: ShieldCheck,
    title: "Authenticity controls",
    body: "Licensing claims only appear after admin verification.",
  },
  {
    icon: CreditCard,
    title: "Secure checkout",
    body: "M-Pesa and card-ready payment architecture.",
  },
  {
    icon: RotateCcw,
    title: "Easy returns",
    body: "Clear terms before you personalize or purchase.",
  },
  {
    icon: Headphones,
    title: "Human support",
    body: "Email, phone and WhatsApp support channels.",
  },
  {
    icon: PackageCheck,
    title: "Order tracking",
    body: "Follow every step from packing to delivery.",
  },
];

export default async function HomePage() {
  const products = await listCatalogProducts();
  return (
    <>
      <section className="container-shell py-4 md:py-6">
        <div className="bg-ink relative min-h-[42rem] overflow-hidden rounded-3xl md:min-h-[45rem]">
          <Image
            src="/images/hero-season.svg"
            alt="Original editorial artwork showing unbranded new-season football shirts"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_center] md:object-center"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10 md:max-w-4xl md:p-14">
            <p className="mb-4 text-xs font-black">2026/27 COLLECTION</p>
            <h1 className="font-display text-5xl leading-[0.95] text-balance sm:text-7xl md:text-8xl">
              THE NEW SEASON HAS ARRIVED
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-6 text-pretty text-white/80 sm:text-base">
              Discover the latest football shirts, training wear, lifestyle
              collections and fan essentials.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/new" variant="accent" size="lg">
                Shop 26/27
              </ButtonLink>
              <ButtonLink
                href="/clubs"
                variant="outline"
                size="lg"
                className="hover:text-ink border-white text-white hover:bg-white"
              >
                Explore clubs
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-16 md:py-24">
        <SectionHeading
          eyebrow="THE BIG FIVE"
          title="Shop by league"
          description="From North London to Milan, discover club collections shaped by the culture around the game."
          href="/leagues"
        />
        <div className="flex snap-x scrollbar-none gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {leagues.map((league, index) => (
            <LeagueCard key={league.id} league={league} priority={index < 2} />
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-white md:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="FOLLOW YOUR COLOURS"
            title="Trending clubs"
            description="Find the current collection, player shirts, kids kits and heritage pieces from your club."
            href="/clubs"
            tone="dark"
          />
          <div className="flex scrollbar-none gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 lg:grid-cols-6">
            {clubs
              .filter((club) => club.featured)
              .slice(0, 12)
              .map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-16 md:py-24">
        <SectionHeading
          eyebrow="JUST LANDED"
          title="New kits"
          description="The first shirts of 2026/27, ready for matchday and every day."
          href="/new"
        />
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {products
            .filter((product) => product.featured)
            .slice(0, 8)
            .map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="ICONS / NUMBERS / ERAS"
            title="The legends archive"
            description="Club icons in original editorial silhouettes, paired with the shirts and seasons supporters remember."
            href="/players"
          />
          <div className="flex snap-x scrollbar-none gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4">
            {players.slice(0, 4).map((player) => (
              <PlayerCard key={player.id} player={player} priority />
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-16 md:py-24">
        <div className="border-line grid overflow-hidden rounded-3xl border lg:grid-cols-2">
          <div className="bg-canvas p-7 sm:p-10 md:p-14">
            <p className="text-muted mb-4 text-xs font-black">
              FIND YOUR VERSION
            </p>
            <h2 className="font-display text-4xl text-balance md:text-6xl">
              Replica or authentic?
            </h2>
            <p className="text-muted mt-4 max-w-lg text-sm leading-6 text-pretty">
              Both are legitimate product versions. The right choice depends on
              how you want it to fit, feel and perform.
            </p>
            <ButtonLink href="/size-guide" variant="outline" className="mt-7">
              Compare every detail
            </ButtonLink>
          </div>
          <div className="grid sm:grid-cols-2">
            <div className="border-line border-t p-7 sm:border-r lg:border-t-0">
              <span className="bg-paper mb-5 flex size-10 items-center justify-center rounded-full text-sm font-bold">
                01
              </span>
              <h3 className="text-xl font-bold">Replica</h3>
              <ul className="text-muted mt-4 space-y-3 text-sm">
                <li>Everyday comfort</li>
                <li>Standard supporter fit</li>
                <li>Lower price point</li>
              </ul>
            </div>
            <div className="border-line bg-ink border-t p-7 text-white lg:border-t-0">
              <span className="bg-accent text-ink mb-5 flex size-10 items-center justify-center rounded-full text-sm font-bold">
                02
              </span>
              <h3 className="text-xl font-bold">Authentic</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/65">
                <li>Performance construction</li>
                <li>Athletic fit when specified</li>
                <li>Premium product version</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#4a3426] py-16 text-[#f2eadb] md:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-black text-[#d1b99f]">
              HERITAGE / REISSUES / ORIGINALS
            </p>
            <h2 className="font-display text-6xl leading-none text-balance md:text-8xl">
              THE RETRO VAULT
            </h2>
            <p className="mt-5 text-xl font-bold">
              The shirts. The seasons. The moments.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-pretty text-[#d1b99f]">
              Discover historic colourways and football stories, with every
              original, reissue and inspired piece clearly labelled.
            </p>
            <ButtonLink
              href="/retro"
              className="mt-7 bg-[#f2eadb] text-[#4a3426] hover:bg-white"
            >
              Enter the vault
            </ButtonLink>
          </div>
          <ProductCard
            product={
              products.find((product) => product.kitType === "Retro") ??
              products[0]
            }
          />
        </div>
      </section>

      <section className="container-shell py-16 md:py-24">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="editorial-grid bg-accent flex min-h-[31rem] flex-col justify-end rounded-3xl p-7 sm:p-10">
            <p className="mb-3 text-xs font-black">YOUNG SUPPORTERS</p>
            <h2 className="font-display text-5xl text-balance md:text-6xl">
              Kits for the next generation.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-pretty">
              Mini kits, kids shirts, infant sets, tracksuits and gifts with
              straightforward sizing.
            </p>
            <ButtonLink href="/kids" className="mt-7 self-start">
              Shop kids
            </ButtonLink>
          </div>
          <div className="flex min-h-[31rem] flex-col justify-end rounded-3xl bg-[#d6d8d4] p-7 sm:p-10">
            <p className="text-muted mb-3 text-xs font-black">BEYOND THE 90</p>
            <h2 className="font-display text-5xl text-balance md:text-6xl">
              Training meets the street.
            </h2>
            <p className="text-muted mt-4 max-w-md text-sm leading-6 text-pretty">
              Performance layers, track jackets, hoodies and football culture
              built for daily rotation.
            </p>
            <ButtonLink href="/lifestyle" className="mt-7 self-start">
              Shop lifestyle
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-line bg-paper border-y">
        <div className="container-shell divide-line grid divide-y py-2 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
          {trust.map(({ icon: Icon, title, body }) => (
            <div key={title} className="p-6">
              <Icon className="mb-5 size-5" aria-hidden="true" />
              <h3 className="text-sm font-bold">{title}</h3>
              <p className="text-muted mt-2 text-xs leading-5 text-pretty">
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>
      <Newsletter />
      <section className="container-shell text-muted flex items-center gap-3 py-5 text-xs">
        <BadgeCheck className="size-4" aria-hidden="true" />
        <p>
          Development catalog uses original placeholders. Product licensing
          status is shown only from verified product data.
        </p>
      </section>
    </>
  );
}
