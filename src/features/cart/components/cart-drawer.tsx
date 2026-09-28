"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/shared/components/ui/button";
import { formatMoney } from "@/shared/lib/utils";
import { cartLineTotal, useCartStore } from "../store";

export function CartDrawer() {
  const { lines, open, setOpen, updateQuantity, removeLine } = useCartStore();
  const subtotal = lines.reduce((sum, line) => sum + cartLineTotal(line), 0);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-canvas p-5 shadow-2xl sm:p-7">
          <div className="flex items-center justify-between border-b border-line pb-5">
            <Dialog.Title className="text-lg font-bold">Your bag <span className="text-muted">({itemCount})</span></Dialog.Title>
            <Dialog.Close className="flex size-11 items-center justify-center rounded-full hover:bg-paper" aria-label="Close shopping bag"><X className="size-5" /></Dialog.Close>
          </div>
          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-paper"><ShoppingBag className="size-7" aria-hidden="true" /></div>
              <h3 className="text-xl font-bold">Your bag is ready for kickoff</h3>
              <p className="mt-2 max-w-xs text-pretty text-sm leading-6 text-muted">Choose a club, find your fit and build a matchday rotation.</p>
              <ButtonLink href="/new" className="mt-6" onClick={() => setOpen(false)}>Shop new kits</ButtonLink>
            </div>
          ) : (
            <>
              <div className="scrollbar-none flex-1 space-y-6 overflow-y-auto py-6">
                {lines.map((line) => (
                  <div key={line.lineId} className="grid grid-cols-[6.5rem_1fr] gap-4">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-paper"><Image src={line.image} alt="" fill sizes="104px" className="object-cover" /></div>
                    <div className="min-w-0">
                      <div className="flex justify-between gap-3"><p className="line-clamp-2 text-sm font-bold leading-5">{line.name}</p><button onClick={() => removeLine(line.lineId)} aria-label={`Remove ${line.name}`} className="shrink-0 text-muted hover:text-ink"><Trash2 className="size-4" /></button></div>
                      <p className="mt-1 text-xs text-muted">Size {line.size} · {line.sku}</p>
                      {line.personalization ? <p className="mt-1 text-xs text-muted">Print: {line.personalization.name} {line.personalization.number}</p> : null}
                      {line.badge ? <p className="mt-1 text-xs text-muted">Badge: {line.badge.name}</p> : null}
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-line">
                          <button onClick={() => updateQuantity(line.lineId, line.quantity - 1)} className="flex size-9 items-center justify-center" aria-label={`Decrease ${line.name} quantity`}><Minus className="size-3" /></button>
                          <span className="w-6 text-center text-xs tabular-nums">{line.quantity}</span>
                          <button onClick={() => updateQuantity(line.lineId, line.quantity + 1)} className="flex size-9 items-center justify-center" aria-label={`Increase ${line.name} quantity`}><Plus className="size-3" /></button>
                        </div>
                        <p className="text-sm font-bold tabular-nums">{formatMoney(cartLineTotal(line), line.currency)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-line pt-5">
                <div className="mb-2 flex items-center justify-between text-lg font-bold"><span>Subtotal</span><span className="tabular-nums">{formatMoney(subtotal)}</span></div>
                <p className="mb-5 text-xs leading-5 text-muted">Shipping and any taxes are calculated at checkout.</p>
                <ButtonLink href="/checkout" size="lg" className="w-full" onClick={() => setOpen(false)}>Checkout securely</ButtonLink>
                <ButtonLink href="/cart" variant="ghost" className="mt-2 w-full" onClick={() => setOpen(false)}>View full bag</ButtonLink>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
