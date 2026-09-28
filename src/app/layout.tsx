import type { Metadata, Viewport } from "next";

import { CartDrawer } from "@/features/cart/components/cart-drawer";
import { SiteFooter } from "@/features/navigation/components/site-footer";
import { SiteHeader } from "@/features/navigation/components/site-header";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: { default: "Jersey Kits — Every club. Every kit. Every fan.", template: "%s | Jersey Kits" },
  description: "Shop new-season football shirts, retro classics, training wear and supporter essentials across Europe's top leagues.",
  openGraph: { title: "Jersey Kits", description: "Every club. Every kit. Every fan.", type: "website", locale: "en_KE" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#11110f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><SiteHeader /><main>{children}</main><SiteFooter /><CartDrawer /></body></html>;
}
