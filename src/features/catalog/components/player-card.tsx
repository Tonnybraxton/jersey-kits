import Image from "next/image";
import Link from "next/link";

import { getClub } from "@/data/catalog";
import type { Player } from "@/data/types";

export function PlayerCard({
  player,
  priority = false,
}: {
  player: Player;
  priority?: boolean;
}) {
  const club = getClub(player.clubSlug);
  return (
    <Link
      href={`/players/${player.slug}`}
      className="group bg-paper relative aspect-[3/4] min-w-[70vw] overflow-hidden rounded-2xl sm:min-w-0"
    >
      <Image
        src={player.image}
        alt={`Original editorial silhouette celebrating ${player.name}`}
        fill
        sizes="(max-width: 640px) 70vw, 25vw"
        priority={priority}
        unoptimized
        className="object-cover transition-transform duration-150 group-hover:scale-[1.02]"
      />
      <div className="bg-ink/90 absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="mb-1 text-[11px] font-bold text-white/60">
          {club?.name} · {player.position} · {player.era}
        </p>
        <h3 className="text-xl font-bold">{player.name}</h3>
        <p className="mt-2 text-xs text-white/70">
          Explore the number {player.number} archive
        </p>
      </div>
    </Link>
  );
}
