"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { Check, ChevronDown, Info, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import type { CompetitionBadge, Player, Product } from "@/data/types";
import { useCartStore } from "@/features/cart/store";
import { personalizationSchema } from "@/features/personalization/schema";
import { Button } from "@/shared/components/ui/button";
import { cn, formatMoney } from "@/shared/lib/utils";

interface ProductPurchaseProps { product: Product; players: Player[]; badges: CompetitionBadge[] }

export function ProductPurchase({ product, players, badges }: ProductPurchaseProps) {
  const [size, setSize] = useState<string>();
  const [mode, setMode] = useState<"blank" | "player" | "custom">("blank");
  const [playerId, setPlayerId] = useState(players[0]?.id ?? "");
  const [customName, setCustomName] = useState("");
  const [customNumber, setCustomNumber] = useState("7");
  const [badgeId, setBadgeId] = useState("");
  const [attempted, setAttempted] = useState(false);
  const addLine = useCartStore((state) => state.addLine);
  const selectedPlayer = players.find((player) => player.id === playerId);
  const selectedBadge = badges.find((badge) => badge.id === badgeId);
  const personalizationPrice = mode === "blank" ? 0 : 1800;
  const price = product.salePrice ?? product.basePrice;
  const total = price + personalizationPrice + (selectedBadge?.price ?? 0);

  const personalization = useMemo(() => {
    if (mode === "blank") return { valid: true, name: "", number: 0, error: "" };
    if (mode === "player" && selectedPlayer) return { valid: true, name: selectedPlayer.name.split(" ").at(-1)?.toUpperCase() ?? selectedPlayer.name.toUpperCase(), number: selectedPlayer.number, error: "" };
    const result = personalizationSchema.safeParse({ name: customName, number: customNumber });
    return result.success ? { valid: true, ...result.data, error: "" } : { valid: false, name: customName, number: Number(customNumber), error: result.error.issues[0]?.message ?? "Check the print details" };
  }, [customName, customNumber, mode, selectedPlayer]);

  const addToBag = () => {
    setAttempted(true);
    const variant = product.variants.find((item) => item.size === size);
    if (!variant || !personalization.valid) return;
    const personalizationPayload = mode === "blank" ? undefined : { mode, name: personalization.name, number: personalization.number, price: personalizationPrice };
    const lineId = [product.id, variant.id, mode, personalization.name, personalization.number, badgeId].join(":");
    addLine({ lineId, productId: product.id, slug: product.slug, name: product.name, image: product.images[0], size: variant.size, sku: variant.sku, price, currency: product.currency, quantity: 1, personalization: personalizationPayload, badge: selectedBadge ? { id: selectedBadge.id, name: selectedBadge.name, price: selectedBadge.price } : undefined });
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-5"><div><p className="mb-2 text-xs font-bold text-muted">{product.season} · {product.kitType} · {product.version}</p><h1 className="font-display text-balance text-4xl leading-tight md:text-5xl">{product.name}</h1></div>{product.badge ? <span className="shrink-0 rounded-full bg-accent px-3 py-1.5 text-[10px] font-black">{product.badge}</span> : null}</div>
      <div className="mt-5 flex items-baseline gap-3"><p className="text-xl font-bold tabular-nums">{formatMoney(price, product.currency)}</p>{product.salePrice ? <p className="text-sm text-muted line-through tabular-nums">{formatMoney(product.basePrice, product.currency)}</p> : null}</div>
      <p className="mt-4 text-pretty text-sm leading-6 text-muted">{product.shortDescription}. {product.materialDescription}</p>

      <section className="mt-8 border-t border-line pt-7" aria-labelledby="size-title"><div className="mb-4 flex items-center justify-between"><h2 id="size-title" className="text-sm font-bold">Select size</h2><a href="/size-guide" className="text-xs font-bold underline">Size guide</a></div><div className="grid grid-cols-4 gap-2 sm:grid-cols-6">{product.variants.map((variant) => { const available = variant.stock - variant.reserved > 0; return <button key={variant.id} disabled={!available} onClick={() => setSize(variant.size)} aria-pressed={size === variant.size} className={cn("relative min-h-12 rounded-full border text-xs font-bold", size === variant.size ? "border-ink bg-ink text-white" : "border-line bg-canvas", !available && "cursor-not-allowed text-muted line-through opacity-50")}>{variant.size}</button>; })}</div>{attempted && !size ? <p className="mt-3 text-xs font-bold text-red-700" role="alert">Choose a size before adding to bag.</p> : null}</section>

      {product.personalization ? <section className="mt-8 border-t border-line pt-7" aria-labelledby="personalization-title"><div className="mb-4 flex items-start justify-between gap-4"><div><h2 id="personalization-title" className="text-sm font-bold">Personalize your shirt</h2><p className="mt-1 text-xs text-muted">Original placeholder lettering · +{formatMoney(1800)}</p></div><Info className="size-4 text-muted" /></div><Tabs.Root value={mode} onValueChange={(value) => setMode(value as typeof mode)}><Tabs.List className="grid grid-cols-3 rounded-full bg-paper p-1" aria-label="Personalization mode"><Tabs.Trigger value="blank" className="min-h-10 rounded-full text-xs font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Blank</Tabs.Trigger><Tabs.Trigger value="player" disabled={!players.length} className="min-h-10 rounded-full text-xs font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm disabled:opacity-40">Player</Tabs.Trigger><Tabs.Trigger value="custom" className="min-h-10 rounded-full text-xs font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Custom</Tabs.Trigger></Tabs.List><Tabs.Content value="player" className="pt-4"><label className="text-xs font-bold" htmlFor="player-select">Current player</label><div className="relative mt-2"><select id="player-select" value={playerId} onChange={(event) => setPlayerId(event.target.value)} className="min-h-12 w-full appearance-none rounded-xl border border-line bg-canvas px-4 pr-10 text-sm">{players.map((player) => <option key={player.id} value={player.id}>{player.name} · {player.number}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-4 size-4" /></div></Tabs.Content><Tabs.Content value="custom" className="grid grid-cols-[1fr_6rem] gap-3 pt-4"><label className="text-xs font-bold">Name<input value={customName} onChange={(event) => setCustomName(event.target.value.toUpperCase())} maxLength={12} placeholder="TONNY" className="mt-2 min-h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm uppercase" /></label><label className="text-xs font-bold">Number<input value={customNumber} onChange={(event) => setCustomNumber(event.target.value)} inputMode="numeric" placeholder="7" className="mt-2 min-h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm" /></label>{!personalization.valid && mode === "custom" ? <p className="col-span-2 text-xs font-bold text-red-700" role="alert">{personalization.error}</p> : null}</Tabs.Content></Tabs.Root>{mode !== "blank" && personalization.valid ? <div className="relative mx-auto mt-5 aspect-[4/5] max-w-xs overflow-hidden rounded-xl bg-paper"><Image src={product.images[1] ?? product.images[0]} alt="Personalization preview on back of shirt" fill sizes="320px" className="object-cover" /><div className="absolute inset-x-[25%] top-[34%] text-center text-ink"><p className="truncate text-xs font-black sm:text-sm">{personalization.name || "YOUR NAME"}</p><p className="mt-1 text-5xl font-black tabular-nums">{personalization.number}</p></div><span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold">PREVIEW</span></div> : null}</section> : null}

      {badges.length ? <section className="mt-8 border-t border-line pt-7"><h2 className="text-sm font-bold">Competition badges</h2><p className="mt-1 text-xs text-muted">Only compatible options are shown.</p><div className="mt-4 space-y-2"><label className={cn("flex cursor-pointer items-center justify-between rounded-xl border p-4", !badgeId ? "border-ink" : "border-line")}><span className="flex items-center gap-3"><input type="radio" name="badge" value="" checked={!badgeId} onChange={() => setBadgeId("")} className="sr-only" /><span className="flex size-5 items-center justify-center rounded-full border border-line">{!badgeId ? <Check className="size-3" /> : null}</span><span className="text-sm font-bold">No badges</span></span><span className="text-xs text-muted">Included</span></label>{badges.map((badge) => <label key={badge.id} className={cn("flex cursor-pointer items-center justify-between rounded-xl border p-4", badgeId === badge.id ? "border-ink" : "border-line")}><span className="flex items-center gap-3"><input type="radio" name="badge" value={badge.id} checked={badgeId === badge.id} onChange={() => setBadgeId(badge.id)} className="sr-only" /><span className="flex size-5 items-center justify-center rounded-full border border-line">{badgeId === badge.id ? <Check className="size-3" /> : null}</span><span className="text-sm font-bold">{badge.name}</span></span><span className="text-xs font-bold tabular-nums">+{formatMoney(badge.price)}</span></label>)}</div></section> : null}

      <div className="sticky bottom-0 z-20 -mx-4 mt-8 border-t border-line bg-canvas p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:border-0 sm:p-0"><Button onClick={addToBag} size="lg" className="w-full"><ShoppingBag className="size-4" /> Add to bag · {formatMoney(total, product.currency)}</Button></div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-xs"><p className="rounded-xl bg-paper p-4"><span className="block font-bold">Delivery</span><span className="mt-1 block text-muted">Calculated for your location</span></p><p className="rounded-xl bg-paper p-4"><span className="block font-bold">Availability</span><span className="mt-1 block text-muted">Live by selected size</span></p></div>
    </div>
  );
}
