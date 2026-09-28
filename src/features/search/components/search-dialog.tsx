"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { clubs, players } from "@/data/catalog";

const productPreviews = clubs.map((club) => ({
  id: `preview-${club.id}`,
  name: `${club.name} 2026/27 Home Jersey`,
  slug: `${club.slug}-2026-27-home-replica-jersey`,
  shortDescription: "2026/27 home concept shirt",
  season: "2026/27",
  kitType: "Home",
  audience: "Unisex",
  image: `/art/kits/${club.slug}/2026-27/home/front`,
}));

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const results = useMemo(
    () => ({
      products: normalized
        ? productPreviews
            .filter((product) =>
              [
                product.name,
                product.shortDescription,
                product.season,
                product.kitType,
                product.audience,
              ]
                .join(" ")
                .toLowerCase()
                .includes(normalized),
            )
            .slice(0, 4)
        : productPreviews
            .filter(
              (product) =>
                clubs.find(
                  (club) => club.id === product.id.replace("preview-", ""),
                )?.featured,
            )
            .slice(0, 4),
      clubs: normalized
        ? clubs
            .filter((club) => club.name.toLowerCase().includes(normalized))
            .slice(0, 4)
        : clubs.filter((club) => club.featured).slice(0, 4),
      players: normalized
        ? players
            .filter((player) => player.name.toLowerCase().includes(normalized))
            .slice(0, 3)
        : [],
    }),
    [normalized],
  );

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content className="bg-canvas fixed inset-x-0 top-0 z-50 max-h-dvh overflow-y-auto px-4 pt-4 pb-10 shadow-2xl sm:px-8">
          <Dialog.Title className="sr-only">Search the store</Dialog.Title>
          <div className="container-shell">
            <div className="border-ink flex items-center gap-3 border-b py-3">
              <Search className="size-5 shrink-0" aria-hidden="true" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search club, player, season or kit"
                aria-label="Search products, clubs and players"
                className="placeholder:text-muted min-w-0 flex-1 bg-transparent py-3 text-lg outline-none"
              />
              <Dialog.Close
                className="hover:bg-paper flex size-11 shrink-0 items-center justify-center rounded-full"
                aria-label="Close search"
              >
                <X className="size-5" />
              </Dialog.Close>
            </div>
            <div className="grid gap-10 pt-7 lg:grid-cols-[1.4fr_1fr]">
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-bold">
                    {normalized ? "Products" : "Popular now"}
                  </h2>
                  {normalized ? (
                    <Link
                      onClick={() => onOpenChange(false)}
                      href={`/search?q=${encodeURIComponent(query)}`}
                      className="flex items-center gap-2 text-xs font-bold"
                    >
                      See all <ArrowRight className="size-3" />
                    </Link>
                  ) : null}
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {results.products.map((product) => (
                    <Link
                      onClick={() => onOpenChange(false)}
                      href={`/products/${product.slug}`}
                      key={product.id}
                      className="group"
                    >
                      <div className="bg-paper relative aspect-[4/5] overflow-hidden rounded-lg">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 50vw, 20vw"
                          unoptimized
                          className="object-cover transition-transform duration-150 group-hover:scale-[1.02]"
                        />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-4 font-bold">
                        {product.name}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
              <div className="grid grid-cols-2 gap-8">
                <section>
                  <h2 className="mb-4 text-sm font-bold">Clubs</h2>
                  <ul className="space-y-3">
                    {results.clubs.map((club) => (
                      <li key={club.id}>
                        <Link
                          onClick={() => onOpenChange(false)}
                          href={`/clubs/${club.slug}`}
                          className="text-muted hover:text-ink text-sm"
                        >
                          {club.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2 className="mb-4 text-sm font-bold">Players</h2>
                  {results.players.length ? (
                    <ul className="space-y-3">
                      {results.players.map((player) => (
                        <li key={player.id}>
                          <Link
                            onClick={() => onOpenChange(false)}
                            href={`/players/${player.slug}`}
                            className="text-muted hover:text-ink text-sm"
                          >
                            {player.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted text-sm leading-6 text-pretty">
                      Type a player name to shop current shirts.
                    </p>
                  )}
                </section>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
