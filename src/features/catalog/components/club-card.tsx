import Image from "next/image";
import Link from "next/link";

import type { Club } from "@/data/types";

export function ClubCard({ club }: { club: Club }) {
  return (
    <Link
      href={`/clubs/${club.slug}`}
      className="group bg-paper hover:shadow-card flex min-w-[9rem] flex-col items-center rounded-2xl p-5 text-center transition-shadow duration-150 sm:min-w-0"
    >
      <div className="relative mb-4 aspect-square w-20 transition-transform duration-150 group-hover:scale-[1.04]">
        <Image
          src={club.crest}
          alt={`${club.name} original development badge`}
          fill
          sizes="80px"
          unoptimized
          className="object-contain"
        />
      </div>
      <h3 className="text-sm font-bold text-balance">{club.name}</h3>
      <p className="text-muted mt-1 text-[11px]">17 products · 5 seasons</p>
    </Link>
  );
}
