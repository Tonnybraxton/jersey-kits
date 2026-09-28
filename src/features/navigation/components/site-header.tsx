"use client";

import {
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { clubs, leagues } from "@/data/catalog";
import { useCartStore } from "@/features/cart/store";
import { useWishlistStore } from "@/features/wishlist/store";
import { SearchDialog } from "@/features/search/components/search-dialog";
import { cn } from "@/shared/lib/utils";

const primaryLinks = [
  { label: "New 26/27", href: "/new" },
  { label: "Retro", href: "/retro" },
  { label: "Players", href: "/players" },
  { label: "Kids", href: "/kids" },
  { label: "Lifestyle", href: "/lifestyle" },
  { label: "Sale", href: "/sale" },
];

function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex items-baseline gap-2"
      aria-label="Jersey Kits home"
    >
      <span className="font-display text-2xl font-bold">JERSEY</span>
      <span className="bg-accent rounded-full px-2 py-1 text-[10px] font-black">
        KITS
      </span>
    </Link>
  );
}

function ClubMenuItem({
  clubSlug,
  onSelect,
}: {
  clubSlug: string;
  onSelect: () => void;
}) {
  const club = clubs.find((item) => item.slug === clubSlug);
  if (!club) return null;
  return (
    <Link
      href={`/clubs/${club.slug}`}
      onClick={() => window.setTimeout(onSelect, 0)}
      className="group/club hover:border-line hover:bg-paper focus-visible:border-line focus-visible:bg-paper flex min-w-0 items-center gap-3 rounded-xl border border-transparent p-2"
    >
      <span className="relative size-10 shrink-0">
        <Image
          src={club.crest}
          alt=""
          fill
          sizes="40px"
          unoptimized
          className="object-contain"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-bold">{club.name}</span>
        <span className="text-muted mt-1 block text-[9px] font-bold tracking-wider">
          CURRENT + RETRO
        </span>
      </span>
      <span className="relative h-10 w-8 shrink-0 opacity-80 transition-transform group-hover/club:-translate-y-0.5">
        <Image
          src={`/art/kits/${club.slug}/heritage/retro/front`}
          alt=""
          fill
          sizes="32px"
          unoptimized
          className="object-cover object-top"
        />
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeLeague, setActiveLeague] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lines = useCartStore((state) => state.lines);
  const setCartOpen = useCartStore((state) => state.setOpen);
  const wishlistCount = useWishlistStore((state) => state.productIds.length);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const selectedLeague = leagues.find((league) => league.slug === activeLeague);
  const selectedClubs = clubs.filter(
    (club) => club.leagueSlug === activeLeague,
  );

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      )
        setActiveLeague(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveLeague(null);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="border-line bg-canvas/95 sticky top-0 z-30 border-b"
    >
      <div className="bg-ink hidden py-2 text-white md:block">
        <div className="container-shell flex items-center justify-between text-[11px]">
          <p>Nairobi same-day delivery available</p>
          <nav className="flex gap-6" aria-label="Utility">
            <Link href="/shipping">Delivery & returns</Link>
            <Link href="/authenticity">Authenticity</Link>
            <Link href="/contact">Support</Link>
          </nav>
        </div>
      </div>
      <div className="container-shell flex h-[4.5rem] items-center justify-between gap-4">
        <button
          onClick={() => setMenuOpen(true)}
          className="flex size-11 items-center justify-center lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
        <Brand />
        <button
          onClick={() => setSearchOpen(true)}
          className="bg-paper text-muted hidden min-h-11 flex-1 items-center gap-3 rounded-full px-5 text-left text-sm sm:flex lg:max-w-sm"
          aria-label="Search store"
        >
          <Search className="size-4" /> Search 96 clubs, kits and icons
        </button>
        <div className="flex items-center gap-0 sm:gap-1">
          <button
            onClick={() => setSearchOpen(true)}
            className="flex size-11 items-center justify-center sm:hidden"
            aria-label="Search"
          >
            <Search className="size-5" />
          </button>
          <Link
            href="/account"
            className="hidden size-11 items-center justify-center sm:flex"
            aria-label="Account"
          >
            <UserRound className="size-5" />
          </Link>
          <Link
            href="/wishlist"
            className="xs:flex relative hidden size-11 items-center justify-center"
            aria-label={`Wishlist with ${wishlistCount} items`}
          >
            <Heart className="size-5" />
            {wishlistCount ? (
              <span className="bg-accent absolute top-0.5 right-0.5 flex size-5 items-center justify-center rounded-full text-[10px] font-bold tabular-nums">
                {wishlistCount}
              </span>
            ) : null}
          </Link>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex size-11 items-center justify-center"
            aria-label={`Shopping bag with ${itemCount} items`}
          >
            <ShoppingBag className="size-5" />
            {itemCount ? (
              <span className="bg-accent absolute top-0.5 right-0.5 flex size-5 items-center justify-center rounded-full text-[10px] font-bold tabular-nums">
                {itemCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
      <nav
        className="container-shell hidden h-12 scrollbar-none items-center gap-6 overflow-x-auto text-xs font-bold lg:flex"
        aria-label="Main navigation"
      >
        <Link href="/new" className="shrink-0 py-4 hover:underline">
          New 26/27
        </Link>
        {leagues.map((league) => (
          <button
            key={league.id}
            type="button"
            onClick={() =>
              setActiveLeague((current) =>
                current === league.slug ? null : league.slug,
              )
            }
            aria-expanded={activeLeague === league.slug}
            aria-controls="league-club-menu"
            className={cn(
              "flex shrink-0 items-center gap-1.5 py-4",
              activeLeague === league.slug && "underline underline-offset-4",
            )}
          >
            <span>{league.name}</span>
            <ChevronDown
              className={cn(
                "size-3 transition-transform",
                activeLeague === league.slug && "rotate-180",
              )}
            />
          </button>
        ))}
        {primaryLinks.slice(1).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setActiveLeague(null)}
            className="shrink-0 py-4 hover:underline"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {selectedLeague ? (
        <div
          id="league-club-menu"
          className="border-line bg-canvas shadow-card absolute inset-x-0 top-full hidden border-y lg:block"
        >
          <div className="container-shell grid max-h-[calc(100vh-9rem)] grid-cols-[15rem_1fr] gap-8 overflow-y-auto py-7">
            <aside
              className="flex flex-col justify-between rounded-2xl p-6 text-white"
              style={{ backgroundColor: selectedLeague.accent }}
            >
              <div>
                <p className="text-[10px] font-black tracking-[.2em] text-white/60">
                  {selectedLeague.country.toUpperCase()} ·{" "}
                  {selectedClubs.length} CLUBS
                </p>
                <h2 className="font-display mt-3 text-4xl">
                  {selectedLeague.name}
                </h2>
                <p className="mt-4 text-xs leading-5 text-white/70">
                  Choose a club to load its colours, badge banner, all seasonal
                  kits and heritage icons.
                </p>
              </div>
              <Link
                href={`/leagues/${selectedLeague.slug}`}
                onClick={() => setActiveLeague(null)}
                className="mt-8 flex items-center justify-between border-t border-white/20 pt-4 text-xs font-bold"
              >
                View the whole league <ArrowUpRight className="size-4" />
              </Link>
            </aside>
            <div className="grid grid-cols-4 gap-1 xl:grid-cols-5">
              {selectedClubs.map((club) => (
                <ClubMenuItem
                  key={club.id}
                  clubSlug={club.slug}
                  onSelect={() => setActiveLeague(null)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {menuOpen ? (
        <div className="bg-canvas fixed inset-0 z-50 overflow-y-auto px-5 pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))] lg:hidden">
          <div className="mb-7 flex items-center justify-between">
            <Brand />
            <button
              onClick={() => setMenuOpen(false)}
              className="flex size-11 items-center justify-center"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>
          <button
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
            className="bg-paper text-muted mb-6 flex min-h-12 w-full items-center gap-3 rounded-full px-5 text-sm"
          >
            <Search className="size-4" /> Search the store
          </button>
          <nav aria-label="Mobile navigation">
            <Link
              href="/new"
              onClick={() => setMenuOpen(false)}
              className="border-line flex border-y py-4 text-xl font-bold"
            >
              New 26/27
            </Link>
            {leagues.map((league) => (
              <details key={league.id} className="border-line border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-xl font-bold">
                  {league.name}
                  <ChevronDown className="size-4" />
                </summary>
                <div className="grid grid-cols-2 gap-1 pb-5">
                  {clubs
                    .filter((club) => club.leagueSlug === league.slug)
                    .map((club) => (
                      <ClubMenuItem
                        key={club.id}
                        clubSlug={club.slug}
                        onSelect={() => setMenuOpen(false)}
                      />
                    ))}
                  <Link
                    href={`/leagues/${league.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="bg-ink col-span-2 mt-2 flex items-center justify-between rounded-xl p-4 text-xs font-bold text-white"
                  >
                    View all {league.name} kits{" "}
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </details>
            ))}
            <ul className="divide-line divide-y">
              {primaryLinks.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex py-4 text-xl font-bold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
