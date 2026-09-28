"use client";

import { CreditCard, LockKeyhole, Smartphone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { cartLineTotal, useCartStore } from "@/features/cart/store";
import { Button } from "@/shared/components/ui/button";
import { formatMoney } from "@/shared/lib/utils";

const inputClass = "min-h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm";
type ShippingMethod = "NAIROBI_SAME_DAY" | "KENYA_STANDARD" | "PICKUP";
type PaymentMethod = "MPESA" | "CARD" | "MOCK";

const shippingOptions: Array<{ value: ShippingMethod; label: string; price: number }> = [
  { value: "NAIROBI_SAME_DAY", label: "Nairobi same-day", price: 450 },
  { value: "KENYA_STANDARD", label: "Kenya standard", price: 650 },
  { value: "PICKUP", label: "Store pickup", price: 0 },
];

export function CheckoutForm() {
  const router = useRouter();
  const { lines, clear } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("NAIROBI_SAME_DAY");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("MOCK");
  const subtotal = lines.reduce((sum, line) => sum + cartLineTotal(line), 0);
  const shipping = shippingOptions.find((option) => option.value === shippingMethod)?.price ?? 0;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    const data = new FormData(event.currentTarget);
    const payload = {
      email: data.get("email"), phone: data.get("phone"), firstName: data.get("firstName"), lastName: data.get("lastName"),
      address: data.get("address"), city: data.get("city"), county: data.get("county"), countryCode: "KE", shippingMethod, paymentMethod,
      lines: lines.map((line) => ({ productId: line.productId, variantId: line.lineId.split(":")[1] ?? "", quantity: line.quantity, personalization: line.personalization, badgeId: line.badge?.id })),
    };
    const response = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) { setError(result.error ?? "Checkout could not continue."); setLoading(false); return; }
    sessionStorage.setItem(`order:${result.order.number}`, JSON.stringify(result));
    clear();
    router.push(`/order/${result.order.number}?sandbox=1`);
  };

  if (!lines.length) return <div className="rounded-2xl bg-paper p-8 text-center"><h1 className="text-xl font-bold">Your bag is empty</h1><p className="mt-2 text-sm text-muted">Add a product before starting checkout.</p></div>;

  return (
    <form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_24rem]">
      <div className="space-y-9">
        <fieldset><legend className="text-xl font-bold">1. Contact</legend><div className="mt-4 grid gap-3 sm:grid-cols-2"><Field label="Email"><input required name="email" type="email" autoComplete="email" className={inputClass} /></Field><Field label="Phone"><input required name="phone" type="tel" autoComplete="tel" className={inputClass} /></Field></div></fieldset>
        <fieldset><legend className="text-xl font-bold">2. Delivery address</legend><div className="mt-4 grid gap-3 sm:grid-cols-2"><Field label="First name"><input required name="firstName" autoComplete="given-name" className={inputClass} /></Field><Field label="Last name"><input required name="lastName" autoComplete="family-name" className={inputClass} /></Field><Field label="Street address" className="sm:col-span-2"><input required name="address" autoComplete="street-address" className={inputClass} /></Field><Field label="City"><input required name="city" autoComplete="address-level2" defaultValue="Nairobi" className={inputClass} /></Field><Field label="County"><input required name="county" autoComplete="address-level1" defaultValue="Nairobi" className={inputClass} /></Field></div></fieldset>
        <fieldset><legend className="text-xl font-bold">3. Shipping method</legend><div className="mt-4 space-y-2">{shippingOptions.map(({ value, label, price }) => <label key={value} className="flex cursor-pointer items-center justify-between rounded-xl border border-line p-4"><span className="flex items-center gap-3"><input type="radio" name="shipping" value={value} checked={shippingMethod === value} onChange={() => setShippingMethod(value)} className="size-4 accent-ink" /><span className="text-sm font-bold">{label}</span></span><span className="text-xs font-bold tabular-nums">{price ? formatMoney(price) : "Free"}</span></label>)}</div></fieldset>
        <fieldset><legend className="text-xl font-bold">4. Payment</legend><p className="mt-2 text-pretty text-xs leading-5 text-muted">Development defaults to a clearly labelled sandbox. M-Pesa and cards stay unavailable until credentials and approved provider adapters are configured.</p><div className="mt-4 grid gap-2 sm:grid-cols-3"><PaymentChoice value="MOCK" label="Sandbox" icon={LockKeyhole} selected={paymentMethod} setSelected={setPaymentMethod} /><PaymentChoice value="MPESA" label="M-Pesa" icon={Smartphone} selected={paymentMethod} setSelected={setPaymentMethod} /><PaymentChoice value="CARD" label="Card" icon={CreditCard} selected={paymentMethod} setSelected={setPaymentMethod} /></div></fieldset>
        {error ? <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-bold text-red-800" role="alert">{error}</div> : null}
      </div>
      <aside className="h-fit rounded-2xl bg-paper p-6 lg:sticky lg:top-40"><h2 className="text-lg font-bold">Order summary</h2><div className="mt-5 space-y-3">{lines.map((line) => <div key={line.lineId} className="flex justify-between gap-4 text-xs"><span className="line-clamp-2">{line.quantity} × {line.name} · {line.size}</span><span className="shrink-0 font-bold tabular-nums">{formatMoney(cartLineTotal(line))}</span></div>)}</div><div className="my-5 border-t border-line" /><div className="space-y-3 text-sm"><div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">{formatMoney(subtotal)}</span></div><div className="flex justify-between"><span>Shipping</span><span className="tabular-nums">{formatMoney(shipping)}</span></div><div className="flex justify-between pt-3 text-lg font-bold"><span>Total</span><span className="tabular-nums">{formatMoney(subtotal + shipping)}</span></div></div><Button type="submit" size="lg" disabled={loading} className="mt-6 w-full">{loading ? "Validating order…" : paymentMethod === "MOCK" ? "Run sandbox checkout" : "Continue to payment"}</Button><p className="mt-4 flex items-start gap-2 text-pretty text-xs leading-5 text-muted"><LockKeyhole className="mt-0.5 size-3 shrink-0" /> Raw card data is never collected by this application.</p></aside>
    </form>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) { return <label className={`text-xs font-bold ${className}`}>{label}<span className="mt-2 block">{children}</span></label>; }

function PaymentChoice({ value, label, icon: Icon, selected, setSelected }: { value: PaymentMethod; label: string; icon: typeof CreditCard; selected: PaymentMethod; setSelected: (value: PaymentMethod) => void }) { return <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line p-4"><input type="radio" name="payment" value={value} checked={selected === value} onChange={() => setSelected(value)} className="size-4 accent-ink" /><Icon className="size-4" /><span className="text-sm font-bold">{label}</span></label>; }
