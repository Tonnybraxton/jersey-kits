import { Heart, MapPin, Package, Shirt, UserRound } from "lucide-react";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/shared/components/ui/button";
import { titleFromSlug } from "@/shared/lib/utils";

const sections = ["orders", "addresses", "football-id", "profile", "returns", "support", "recently-viewed"];

export default async function AccountSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!sections.includes(section)) notFound();
  const Icon = section === "orders" ? Package : section === "addresses" ? MapPin : section === "football-id" ? Shirt : section === "profile" ? UserRound : Heart;
  const title = titleFromSlug(section);
  return <div className="container-shell py-12 md:py-20"><p className="mb-3 text-xs font-black text-muted">YOUR ACCOUNT</p><h1 className="font-display text-balance text-5xl">{title}</h1><div className="mt-10 flex min-h-[22rem] max-w-2xl flex-col items-center justify-center rounded-3xl bg-paper p-8 text-center"><Icon className="mb-5 size-10 text-muted" /><h2 className="text-xl font-bold">No {title.toLowerCase()} yet</h2><p className="mt-2 max-w-sm text-pretty text-sm leading-6 text-muted">This section is connected to the account data model and will populate from PostgreSQL after setup.</p><ButtonLink href="/new" className="mt-6">Explore new kits</ButtonLink></div></div>;
}
