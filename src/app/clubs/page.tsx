import type { Metadata } from "next";
import { clubs, leagues } from "@/data/catalog";
import { ClubCard } from "@/features/catalog/components/club-card";
export const metadata: Metadata = { title: "Football clubs" };
export default function ClubsPage() {
  return (
    <div className="container-shell py-12 md:py-20">
      <p className="text-muted mb-3 text-xs font-black">
        EVERY CLUB / EVERY FAN
      </p>
      <h1 className="font-display text-5xl text-balance md:text-7xl">
        Find your club
      </h1>
      {leagues.map((league) => {
        const items = clubs.filter((club) => club.leagueSlug === league.slug);
        return (
          <section key={league.id} className="border-line mt-14 border-t pt-8">
            <h2 className="mb-6 text-2xl font-bold">{league.name}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {items.map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
