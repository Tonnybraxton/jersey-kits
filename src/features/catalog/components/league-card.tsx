import Image from "next/image";
import Link from "next/link";

import type { League } from "@/data/types";

export function LeagueCard({
  league,
  priority = false,
}: {
  league: League;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/leagues/${league.slug}`}
      className="group bg-paper relative aspect-[4/5] min-w-[76vw] overflow-hidden rounded-2xl sm:min-w-0"
    >
      <Image
        src={league.image}
        alt=""
        fill
        sizes="(max-width: 640px) 76vw, 33vw"
        priority={priority}
        className="object-cover transition-transform duration-150 group-hover:scale-[1.02]"
      />
      <div className="bg-ink/90 absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="mb-2 text-xs font-bold text-white/70">{league.country}</p>
        <h3 className="font-display text-3xl text-balance">{league.name}</h3>
        <span className="mt-4 inline-flex border-b border-white pb-1 text-xs font-bold">
          Shop league
        </span>
      </div>
    </Link>
  );
}
