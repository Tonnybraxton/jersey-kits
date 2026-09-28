"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface CatalogFacets {
  seasons: string[];
  kitTypes: string[];
  versions: string[];
  audiences: string[];
}

export function CatalogFilters({ facets }: { facets: CatalogFacets }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    router.replace(next.size ? `${pathname}?${next.toString()}` : pathname, {
      scroll: false,
    });
  };
  const active = ["season", "kitType", "version", "audience"].some((key) =>
    searchParams.has(key),
  );

  return (
    <div className="border-line mb-8 border-y py-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 hidden items-center gap-2 text-xs font-bold md:flex">
          <SlidersHorizontal className="size-4" /> Filter
        </span>
        <FilterSelect
          label="Season"
          value={searchParams.get("season") ?? ""}
          options={facets.seasons}
          onChange={(value) => setParam("season", value)}
        />
        <FilterSelect
          label="Kit"
          value={searchParams.get("kitType") ?? ""}
          options={facets.kitTypes}
          onChange={(value) => setParam("kitType", value)}
        />
        <FilterSelect
          label="Version"
          value={searchParams.get("version") ?? ""}
          options={facets.versions}
          onChange={(value) => setParam("version", value)}
        />
        <FilterSelect
          label="Audience"
          value={searchParams.get("audience") ?? ""}
          options={facets.audiences}
          onChange={(value) => setParam("audience", value)}
        />
        {active ? (
          <button
            onClick={() => router.replace(pathname)}
            className="flex min-h-10 items-center gap-2 px-3 text-xs font-bold"
          >
            <X className="size-3" /> Clear
          </button>
        ) : null}
        <label className="ml-auto">
          <span className="sr-only">Sort products</span>
          <select
            value={searchParams.get("sort") ?? "featured"}
            onChange={(event) => setParam("sort", event.target.value)}
            className="border-line bg-canvas min-h-10 rounded-full border px-4 text-xs font-bold"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price low to high</option>
            <option value="price-desc">Price high to low</option>
            <option value="rating">Highest rated</option>
          </select>
        </label>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label>
      <span className="sr-only">Filter by {label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="border-line bg-canvas min-h-10 rounded-full border px-4 text-xs font-bold"
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
