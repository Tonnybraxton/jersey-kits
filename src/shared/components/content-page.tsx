import type { ReactNode } from "react";

export function ContentPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: ReactNode }) {
  return <div className="container-shell py-12 md:py-20"><div className="max-w-3xl"><p className="mb-3 text-xs font-black text-muted">{eyebrow}</p><h1 className="font-display text-balance text-5xl md:text-7xl">{title}</h1><p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted">{intro}</p></div><div className="mt-12 grid max-w-5xl gap-4 md:grid-cols-2">{children}</div></div>;
}

export function ContentBlock({ title, children }: { title: string; children: ReactNode }) { return <section className="rounded-2xl bg-paper p-6 md:p-8"><h2 className="text-lg font-bold">{title}</h2><div className="mt-3 text-pretty text-sm leading-6 text-muted">{children}</div></section>; }
