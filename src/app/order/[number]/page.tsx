import type { Metadata } from "next";
import { OrderConfirmation } from "@/features/checkout/components/order-confirmation";
export const metadata: Metadata = { title: "Order confirmation", robots: { index: false, follow: false } };
export default async function OrderPage({ params }: { params: Promise<{ number: string }> }) { const { number } = await params; return <div className="container-shell py-12 md:py-20"><OrderConfirmation number={number} /></div>; }
