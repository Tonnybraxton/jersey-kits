"use client";

import { Heart, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/data/types";
import { useCartStore } from "@/features/cart/store";
import { useWishlistStore } from "@/features/wishlist/store";
import { cn, formatMoney } from "@/shared/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const addLine = useCartStore((state) => state.addLine);
  const { productIds, toggle } = useWishlistStore();
  const wished = productIds.includes(product.id);
  const price = product.salePrice ?? product.basePrice;
  const firstVariant = product.variants.find(
    (variant) => variant.stock - variant.reserved > 0,
  );

  const quickAdd = () => {
    if (!firstVariant) return;
    addLine({
      lineId: `${product.id}:${firstVariant.id}`,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      size: firstVariant.size,
      sku: firstVariant.sku,
      price,
      currency: product.currency,
      quantity: 1,
    });
  };

  return (
    <article className="group min-w-0">
      <div className="bg-paper relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Link
          href={`/products/${product.slug}`}
          className="relative block size-full"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            unoptimized={product.images[0].startsWith("/art/")}
            className="object-cover transition-opacity duration-150 group-hover:opacity-0"
          />
          <Image
            src={product.images[1] ?? product.images[0]}
            alt={`${product.name} alternate view`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            unoptimized={(product.images[1] ?? product.images[0]).startsWith(
              "/art/",
            )}
            className="object-cover opacity-0 transition-opacity duration-150 group-hover:opacity-100"
          />
        </Link>
        {product.badge ? (
          <span
            className={cn(
              "absolute top-3 left-3 rounded-full px-3 py-1.5 text-[10px] font-black",
              product.badge === "SALE"
                ? "bg-ink text-white"
                : "bg-accent text-ink",
            )}
          >
            {product.badge}
          </span>
        ) : null}
        <button
          onClick={() => toggle(product.id)}
          className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-white/90"
          aria-label={
            wished
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
        >
          <Heart className={cn("size-4", wished && "fill-ink")} />
        </button>
        <button
          onClick={quickAdd}
          disabled={!firstVariant}
          className="bg-ink absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-full text-white opacity-100 transition-opacity duration-150 disabled:opacity-40 md:opacity-0 md:group-hover:opacity-100"
          aria-label={`Quick add ${product.name} in size ${firstVariant?.size ?? "unavailable"}`}
        >
          <Plus className="size-4" />
        </button>
      </div>
      <div className="pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-muted mb-1 text-[11px] font-bold">
              {product.clubSlug?.replaceAll("-", " ").toUpperCase() ??
                product.category.toUpperCase()}
            </p>
            <Link href={`/products/${product.slug}`}>
              <h3 className="line-clamp-2 text-sm leading-5 font-bold">
                {product.name}
              </h3>
            </Link>
            <p className="text-muted mt-1 truncate text-xs">
              {product.shortDescription}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm font-bold tabular-nums">
              {formatMoney(price, product.currency)}
            </p>
            {product.salePrice ? (
              <p className="text-muted text-xs tabular-nums line-through">
                {formatMoney(product.basePrice, product.currency)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
