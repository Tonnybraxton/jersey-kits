import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  tone?: "light" | "dark";
}

export function SectionHeading({ eyebrow, title, description, href, linkLabel = "View all", tone = "light" }: SectionHeadingProps) {
  return (
    <div className="mb-7 flex items-end justify-between gap-6 md:mb-10">
      <div className="max-w-3xl">
        {eyebrow ? <p className={tone === "dark" ? "mb-3 text-xs font-bold text-white/60" : "mb-3 text-xs font-bold text-muted"}>{eyebrow}</p> : null}
        <h2 className={tone === "dark" ? "font-display text-balance text-4xl text-white md:text-6xl" : "font-display text-balance text-4xl md:text-6xl"}>{title}</h2>
        {description ? <p className={tone === "dark" ? "mt-3 max-w-2xl text-pretty text-sm leading-6 text-white/70" : "mt-3 max-w-2xl text-pretty text-sm leading-6 text-muted"}>{description}</p> : null}
      </div>
      {href ? (
        <Link href={href} className={tone === "dark" ? "hidden shrink-0 items-center gap-2 border-b border-white pb-1 text-sm font-bold text-white sm:flex" : "hidden shrink-0 items-center gap-2 border-b border-ink pb-1 text-sm font-bold sm:flex"}>
          {linkLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
