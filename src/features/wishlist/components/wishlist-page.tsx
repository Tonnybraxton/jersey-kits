"use client";

import { Heart } from "lucide-react";

import type { Product } from "@/data/types";
import { ProductCard } from "@/features/catalog/components/product-card";
import { ButtonLink } from "@/shared/components/ui/button";
import { useWishlistStore } from "../store";

export function WishlistPage({ products }: { products: Product[] }) {
  const ids = useWishlistStore((state) => state.productIds);
  const items = products.filter((product) => ids.includes(product.id));
  return <div className="container-shell min-h-[34rem] py-12 md:py-20"><p className="mb-3 text-xs font-black text-muted">SAVED FOR LATER</p><h1 className="font-display text-balance text-5xl">Wishlist</h1>{items.length ? <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 lg:grid-cols-4">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="flex min-h-[24rem] flex-col items-center justify-center text-center"><Heart className="mb-5 size-10 text-muted" /><h2 className="text-xl font-bold">Nothing saved yet</h2><p className="mt-2 max-w-sm text-pretty text-sm leading-6 text-muted">Tap the heart on any product to keep it close.</p><ButtonLink href="/new" className="mt-6">Discover new kits</ButtonLink></div>}</div>;
}
