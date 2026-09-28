import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";

const columns = [
  { title: "Shop", links: [["New 26/27", "/new"], ["Jerseys", "/search?q=jersey"], ["Training", "/training"], ["Retro", "/retro"], ["Kids", "/kids"], ["Women", "/women"], ["Accessories", "/accessories"], ["Gifts", "/gifts"], ["Sale", "/sale"]] },
  { title: "Leagues", links: [["Premier League", "/leagues/premier-league"], ["LaLiga", "/leagues/la-liga"], ["Serie A", "/leagues/serie-a"], ["Bundesliga", "/leagues/bundesliga"], ["Ligue 1", "/leagues/ligue-1"]] },
  { title: "Help", links: [["Contact", "/contact"], ["Shipping", "/shipping"], ["Returns", "/returns"], ["Size guide", "/size-guide"], ["Track order", "/track"], ["FAQ", "/faq"]] },
  { title: "About", links: [["Our story", "/about"], ["Authenticity", "/authenticity"], ["Privacy", "/privacy"], ["Terms", "/terms"]] },
];

export function SiteFooter() {
  const instagram = process.env.INSTAGRAM_URL;
  const whatsapp = process.env.WHATSAPP_SUPPORT_NUMBER;
  return <footer className="bg-ink text-white"><div className="container-shell py-14 md:py-20"><div className="grid gap-12 border-b border-white/20 pb-14 lg:grid-cols-[1.1fr_2fr]"><div><p className="font-display text-4xl font-bold">JERSEY KITS</p><p className="mt-4 max-w-sm text-pretty text-sm leading-6 text-white/65">Every club. Every kit. Every fan. A football-first store built for matchdays and every day.</p>{instagram || whatsapp ? <div className="mt-6 flex gap-2">{instagram ? <a href={instagram} className="flex size-11 items-center justify-center rounded-full border border-white/30" aria-label="Instagram"><Instagram className="size-4" /></a> : null}{whatsapp ? <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} className="flex size-11 items-center justify-center rounded-full border border-white/30" aria-label="WhatsApp support"><MessageCircle className="size-4" /></a> : null}</div> : null}</div><div className="grid grid-cols-2 gap-9 sm:grid-cols-4">{columns.map((column) => <div key={column.title}><h2 className="mb-5 text-xs font-bold text-white/45">{column.title}</h2><ul className="space-y-3">{column.links.map(([label, href]) => <li key={href}><Link href={href} className="text-sm text-white/75 hover:text-white">{label}</Link></li>)}</ul></div>)}</div></div><div className="flex flex-col gap-3 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Jersey Kits. All rights reserved.</p><p>Independent retailer · Licensed claims shown only when verified</p></div></div></footer>;
}
