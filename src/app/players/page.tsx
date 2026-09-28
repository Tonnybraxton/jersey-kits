import type { Metadata } from "next";
import { players } from "@/data/catalog";
import { PlayerCard } from "@/features/catalog/components/player-card";
export const metadata: Metadata = { title: "Shop by player" };
export default function PlayersPage() {
  return (
    <div className="container-shell py-12 md:py-20">
      <p className="text-muted mb-3 text-xs font-black">
        ICONS / NUMBERS / ERAS
      </p>
      <h1 className="font-display text-5xl text-balance md:text-7xl">
        The legends archive
      </h1>
      <p className="text-muted mt-4 max-w-xl text-sm leading-6 text-pretty">
        Recognised club icons paired with original editorial silhouettes and
        heritage kit collections. Artwork is celebratory and does not imply
        endorsement.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}
