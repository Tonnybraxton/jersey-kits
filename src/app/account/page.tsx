import { cookies } from "next/headers";
import Link from "next/link";
import { Heart, MapPin, Package, Shirt, UserRound } from "lucide-react";
import { SESSION_COOKIE, verifySessionToken } from "@/server/auth/session";

const sections = [["Orders", "/account/orders", Package], ["Wishlist", "/wishlist", Heart], ["Addresses", "/account/addresses", MapPin], ["Football ID", "/account/football-id", Shirt], ["Profile", "/account/profile", UserRound]] as const;
export default async function AccountPage() { const token = (await cookies()).get(SESSION_COOKIE)?.value; const session = token ? await verifySessionToken(token) : null; return <div className="container-shell py-12 md:py-20"><p className="mb-3 text-xs font-black text-muted">FOOTBALL ID</p><h1 className="font-display text-balance text-5xl">Welcome back.</h1><p className="mt-3 text-sm text-muted">{session?.email}</p><div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{sections.map(([label, href, Icon]) => <Link key={href} href={href} className="rounded-2xl bg-paper p-6 hover:shadow-card"><Icon className="mb-8 size-5" /><h2 className="text-lg font-bold">{label}</h2><p className="mt-1 text-xs text-muted">Manage your {label.toLowerCase()}</p></Link>)}</div></div>; }
