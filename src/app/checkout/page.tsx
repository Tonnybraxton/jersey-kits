import type { Metadata } from "next";
import { CheckoutForm } from "@/features/checkout/components/checkout-form";
export const metadata: Metadata = { title: "Secure checkout", robots: { index: false, follow: false } };
export default function CheckoutPage() { return <div className="container-shell py-10 md:py-16"><div className="mb-10"><p className="mb-3 text-xs font-black text-muted">GUEST CHECKOUT</p><h1 className="font-display text-balance text-5xl">Fast, secure checkout</h1></div><CheckoutForm /></div>; }
