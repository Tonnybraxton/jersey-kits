import type { Metadata } from "next";
import { leagues } from "@/data/catalog";
import { LeagueCard } from "@/features/catalog/components/league-card";
export const metadata: Metadata = { title: "Football leagues" };
export default function LeaguesPage() { return <div className="container-shell py-12 md:py-20"><p className="mb-3 text-xs font-black text-muted">THE BIG FIVE</p><h1 className="font-display text-balance text-5xl md:text-7xl">Shop by league</h1><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{leagues.map((league) => <LeagueCard key={league.id} league={league} />)}</div></div>; }
