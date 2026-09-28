import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { clubs, competitionBadges, players, products } from "@/data/catalog";
import { ProductCard } from "@/features/catalog/components/product-card";
import { ProductPurchase } from "@/features/products/components/product-purchase";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import {
  getCatalogProduct,
  listCatalogProducts,
} from "@/server/repositories/catalog";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products
    .filter((product) => product.featured)
    .slice(0, 24)
    .map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = await getCatalogProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: [product.images[0]] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getCatalogProduct((await params).slug);
  if (!product) notFound();
  const club = product.clubSlug
    ? clubs.find((item) => item.slug === product.clubSlug)
    : undefined;
  const clubPlayers = players.filter(
    (player) => player.clubSlug === product.clubSlug,
  );
  const badges = competitionBadges.filter((badge) =>
    product.compatibleBadges.includes(badge.id),
  );
  const catalogProducts = await listCatalogProducts();
  const related = catalogProducts
    .filter(
      (item) =>
        item.id !== product.id &&
        (item.clubSlug === product.clubSlug ||
          item.leagueSlug === product.leagueSlug),
    )
    .slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: product.images,
    sku: product.variants[0]?.sku,
    brand: { "@type": "Brand", name: product.manufacturer },
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.salePrice ?? product.basePrice,
      availability: product.variants.some(
        (variant) => variant.stock - variant.reserved > 0,
      )
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `/products/${product.slug}`,
    },
    aggregateRating: product.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        }
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      <div className="container-shell py-5">
        <nav
          className="text-muted mb-5 flex flex-wrap gap-2 text-xs"
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>
          <span>/</span>
          {club ? (
            <>
              <Link href={`/clubs/${club.slug}`}>{club.name}</Link>
              <span>/</span>
            </>
          ) : null}
          <span aria-current="page">{product.name}</span>
        </nav>
        <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-14">
          <div className="grid gap-3 sm:grid-cols-2">
            {product.images.map((image, index) => (
              <div
                key={image}
                className="bg-paper relative aspect-[4/5] overflow-hidden rounded-2xl"
              >
                <Image
                  src={image}
                  alt={`${product.name} ${index === 0 ? "front" : index === 1 ? "back" : "club icon editorial"} view`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  unoptimized={image.startsWith("/art/")}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <aside>
            <ProductPurchase
              product={product}
              players={clubPlayers}
              badges={badges}
            />
          </aside>
        </div>
        <section className="border-line grid gap-8 border-y py-12 md:mt-16 md:grid-cols-3">
          <div>
            <h2 className="text-sm font-bold">Product details</h2>
            <p className="text-muted mt-3 text-sm leading-6 text-pretty">
              {product.description}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold">Care</h2>
            <p className="text-muted mt-3 text-sm leading-6 text-pretty">
              {product.careInstructions}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold">Authenticity status</h2>
            <p className="text-muted mt-3 text-sm leading-6 text-pretty">
              {product.officiallyLicensedProduct && product.authorizedRetailer
                ? product.authenticityNotes
                : "Licensing has not yet been verified for this development product. No official claim is displayed."}
            </p>
            <Link
              href="/authenticity"
              className="mt-3 inline-block text-xs font-bold underline"
            >
              How verification works
            </Link>
          </div>
        </section>
        {related.length ? (
          <section className="py-16 md:py-24">
            <SectionHeading
              title="More for your rotation"
              description="Recommendations prioritize the same club and league."
            />
            <div className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-4 md:gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
