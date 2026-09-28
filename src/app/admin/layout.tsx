import Link from "next/link";
import { redirect } from "next/navigation";

import { currentStaffSession } from "@/server/auth/current-session";

const adminNavigation = [
  ["Dashboard", "/admin"], ["Products", "/admin/products"], ["Categories", "/admin/categories"], ["Leagues", "/admin/leagues"], ["Clubs", "/admin/clubs"], ["Players", "/admin/players"], ["Seasons", "/admin/seasons"], ["Manufacturers", "/admin/manufacturers"], ["Collections", "/admin/collections"], ["Inventory", "/admin/inventory"], ["Orders", "/admin/orders"], ["Customers", "/admin/customers"], ["Badges", "/admin/badges"], ["Reviews", "/admin/reviews"], ["Returns", "/admin/returns"], ["Content", "/admin/content"], ["SEO", "/admin/seo"], ["Settings", "/admin/settings"],
] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await currentStaffSession();
  if (!session) redirect("/login?next=/admin");
  return <div className="container-shell grid gap-8 py-6 lg:grid-cols-[13rem_1fr]"><aside className="h-fit rounded-2xl bg-ink p-4 text-white lg:sticky lg:top-40"><p className="px-3 py-3 text-xs font-black text-white/45">ADMINISTRATION</p><nav className="scrollbar-none flex gap-2 overflow-x-auto lg:block lg:max-h-[calc(100dvh-13rem)] lg:overflow-y-auto" aria-label="Admin navigation">{adminNavigation.map(([label, href]) => <Link key={href} href={href} className="block shrink-0 rounded-lg px-3 py-2.5 text-xs font-bold text-white/70 hover:bg-white/10 hover:text-white">{label}</Link>)}</nav></aside><div className="min-w-0">{children}</div></div>;
}
