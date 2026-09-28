import { ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import Link from "next/link";

import type { Product } from "@/data/types";
import { FootballFigures } from "@/features/editorial/components/football-figures";
import { ButtonLink } from "@/shared/components/ui/button";
import { CatalogFilters, type CatalogFacets } from "./catalog-filters";
import { ProductCard } from "./product-card";

export interface CatalogQuery {
  season?: string;
  kitType?: string;
  version?: string;
  audience?: string;
  sort?: string;
  page?: string;
}

export function filterAndSortProducts(items: Product[], query: CatalogQuery) {
  const filtered = items.filter(
    (product) =>
      (!query.season || product.season === query.season) &&
      (!query.kitType || product.kitType === query.kitType) &&
      (!query.version || product.version === query.version) &&
      (!query.audience || product.audience === query.audience),
  );
  return [...filtered].sort((a, b) => {
    if (query.sort === "price-asc")
      return (a.salePrice ?? a.basePrice) - (b.salePrice ?? b.basePrice);
    if (query.sort === "price-desc")
      return (b.salePrice ?? b.basePrice) - (a.salePrice ?? a.basePrice);
    if (query.sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
    if (query.sort === "newest")
      return seasonRank(b.season) - seasonRank(a.season);
    return (
      Number(b.featured) - Number(a.featured) ||
      seasonRank(b.season) - seasonRank(a.season) ||
      a.name.localeCompare(b.name)
    );
  });
}

function seasonRank(season: string) {
  const normalized = Number(season.replace("/", ""));
  return Number.isFinite(normalized) ? normalized : 0;
}
const unique = (values: string[]) => [...new Set(values)];

function pageHref(query: CatalogQuery, page: number) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value && key !== "page") params.set(key, value);
  });
  if (page > 1) params.set("page", String(page));
  return params.size ? `?${params.toString()}` : "?";
}

export function CatalogPage({
  title,
  eyebrow,
  description,
  items,
  query,
  accent,
  hideHero = false,
  pageSize = 24,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  items: Product[];
  query: CatalogQuery;
  accent?: string;
  hideHero?: boolean;
  pageSize?: number;
}) {
  const filtered = filterAndSortProducts(items, query);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const requestedPage = Number.parseInt(query.page ?? "1", 10);
  const page = Math.min(
    pageCount,
    Math.max(1, Number.isFinite(requestedPage) ? requestedPage : 1),
  );
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const facets: CatalogFacets = {
    seasons: unique(items.map((product) => product.season)),
    kitTypes: unique(items.map((product) => product.kitType)),
    versions: unique(items.map((product) => product.version)),
    audiences: unique(items.map((product) => product.audience)),
  };
  return (
    <div className="container-shell py-7 md:py-12">
      {hideHero ? (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-muted text-xs font-black">{eyebrow}</p>
            <h2 className="font-display mt-2 text-4xl md:text-5xl">
              All {title} shirts
            </h2>
          </div>
          <p className="text-xs font-bold tabular-nums">
            {items.length} products ·{" "}
            {facets.seasons.length - Number(facets.seasons.includes("Retro"))}{" "}
            seasons
          </p>
        </div>
      ) : (
        <section
          className="bg-ink relative overflow-hidden rounded-3xl p-7 text-white md:min-h-[22rem] md:p-12"
          style={accent ? { backgroundColor: accent } : undefined}
        >
          <div className="relative z-10 max-w-3xl">
            <p className="mb-4 text-xs font-black text-white/60">{eyebrow}</p>
            <h1 className="font-display text-5xl text-balance md:text-7xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-pretty text-white/70">
              {description}
            </p>
            <p className="mt-8 text-xs font-bold tabular-nums">
              {items.length} products in this collection
            </p>
          </div>
          <FootballFigures
            className="absolute right-0 -bottom-12 hidden h-[110%] w-auto md:block"
            primary="#ffffff"
            secondary="#d9ff3f"
          />
        </section>
      )}
      <CatalogFilters facets={facets} />
      {visible.length ? (
        <>
          <div className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
            {visible.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
          {pageCount > 1 ? (
            <nav
              className="border-line mt-14 flex items-center justify-center gap-4 border-t pt-8"
              aria-label="Catalog pages"
            >
              <Link
                href={pageHref(query, page - 1)}
                aria-disabled={page === 1}
                className={
                  page === 1
                    ? "text-muted/40 pointer-events-none flex min-h-11 items-center gap-2 text-sm font-bold"
                    : "flex min-h-11 items-center gap-2 text-sm font-bold"
                }
              >
                <ChevronLeft className="size-4" /> Previous
              </Link>
              <span className="bg-paper rounded-full px-4 py-2 text-xs font-bold tabular-nums">
                Page {page} of {pageCount}
              </span>
              <Link
                href={pageHref(query, page + 1)}
                aria-disabled={page === pageCount}
                className={
                  page === pageCount
                    ? "text-muted/40 pointer-events-none flex min-h-11 items-center gap-2 text-sm font-bold"
                    : "flex min-h-11 items-center gap-2 text-sm font-bold"
                }
              >
                Next <ChevronRight className="size-4" />
              </Link>
            </nav>
          ) : null}
        </>
      ) : (
        <div className="flex min-h-[24rem] flex-col items-center justify-center text-center">
          <SearchX className="text-muted mb-5 size-9" />
          <h2 className="text-xl font-bold">No shirts match those filters</h2>
          <p className="text-muted mt-2 max-w-sm text-sm leading-6 text-pretty">
            Clear a filter or browse the full new-season collection.
          </p>
          <ButtonLink href="/new" className="mt-6">
            Browse all new kits
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
