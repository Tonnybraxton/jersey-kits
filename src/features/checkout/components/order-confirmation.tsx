"use client";

import { CheckCircle2, PackageCheck } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";

import { formatMoney } from "@/shared/lib/utils";

interface StoredOrder { order: { number: string; status: string; subtotal: number; shipping: number; total: number; currency: string }; payment: { status: string; customerMessage: string } }

export function OrderConfirmation({ number }: { number: string }) {
  const raw = useSyncExternalStore(() => () => undefined, () => sessionStorage.getItem(`order:${number}`), () => null);
  const result = raw ? JSON.parse(raw) as StoredOrder : null;
  if (!result) return <div className="rounded-3xl bg-paper p-8 text-center"><PackageCheck className="mx-auto mb-5 size-10" /><h1 className="font-display text-balance text-4xl">Order details unavailable</h1><p className="mt-3 text-pretty text-sm leading-6 text-muted">This development confirmation is stored only in the browser session. Use order tracking after the database is configured.</p><Link href="/track" className="mt-6 inline-block text-sm font-bold underline">Track an order</Link></div>;
  return <div className="overflow-hidden rounded-3xl border border-line"><div className="bg-accent p-8 sm:p-12"><CheckCircle2 className="mb-6 size-10" /><p className="mb-3 text-xs font-black">SANDBOX CHECKOUT COMPLETE</p><h1 className="font-display text-balance text-5xl">Your order simulation is recorded.</h1><p className="mt-4 max-w-xl text-pretty text-sm leading-6">{result.payment.customerMessage}</p></div><div className="grid gap-8 p-8 sm:p-12 md:grid-cols-2"><div><h2 className="text-sm font-bold">Order</h2><dl className="mt-4 space-y-3 text-sm"><div className="flex justify-between"><dt>Number</dt><dd className="font-bold tabular-nums">{result.order.number}</dd></div><div className="flex justify-between"><dt>Status</dt><dd className="font-bold">{result.order.status.replaceAll("_", " ")}</dd></div><div className="flex justify-between"><dt>Payment</dt><dd className="font-bold">{result.payment.status.replaceAll("_", " ")}</dd></div></dl></div><div><h2 className="text-sm font-bold">Total</h2><p className="mt-4 text-3xl font-bold tabular-nums">{formatMoney(result.order.total, result.order.currency)}</p><p className="mt-2 text-xs text-muted">Includes {formatMoney(result.order.shipping)} delivery</p></div></div></div>;
}
