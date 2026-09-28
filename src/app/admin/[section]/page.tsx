import { Database } from "lucide-react";
import { notFound } from "next/navigation";
import { titleFromSlug } from "@/shared/lib/utils";

const sections = ["categories", "leagues", "clubs", "players", "seasons", "manufacturers", "collections", "inventory", "orders", "customers", "badges", "reviews", "returns", "content", "seo", "settings"];
export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) { const { section } = await params; if (!sections.includes(section)) notFound(); const title = titleFromSlug(section); return <div className="py-6"><p className="mb-3 text-xs font-black text-muted">ADMINISTRATION</p><h1 className="font-display text-balance text-5xl">{title}</h1><div className="mt-8 flex min-h-[20rem] flex-col items-center justify-center rounded-2xl bg-paper p-8 text-center"><Database className="mb-5 size-10 text-muted" /><h2 className="text-xl font-bold">{title} data architecture is ready</h2><p className="mt-2 max-w-md text-pretty text-sm leading-6 text-muted">The normalized Prisma models, relations, indexes and role gate are in place. Connect PostgreSQL to populate this operational view.</p></div></div>; }
