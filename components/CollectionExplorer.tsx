"use client";

import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { patternOptions, products } from "@/lib/products";

const families = ["All", "Vessels", "Plates", "Tea"] as const;

export function CollectionExplorer() {
  const [family, setFamily] = useState<(typeof families)[number]>("All");
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState(products[0].slug);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesFamily = family === "All" || product.family === family;
      const haystack = `${product.name} ${product.description} ${product.glaze}`.toLowerCase();
      return matchesFamily && haystack.includes(query.toLowerCase());
    });
  }, [family, query]);

  const activeProduct =
    visibleProducts.find((product) => product.slug === activeSlug) ??
    visibleProducts[0] ??
    products[0];

  return (
    <section className="section-shell py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[.78fr_1.22fr]">
        <aside className="porcelain-card h-fit rounded-[8px] p-5 md:p-7 lg:sticky lg:top-28">
          <p className="eyebrow">インタラクティブ コレクション</p>
          <h2 className="display-title mt-4 text-4xl text-indigoInk md:text-5xl">
            形で分類し、釉薬を確かめる。
          </h2>
          <div className="mt-7 flex flex-wrap gap-2">
            {families.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFamily(item)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  family === item
                    ? "border-indigoInk bg-indigoInk text-white"
                    : "border-indigoInk/15 bg-white/64 text-indigoInk hover:border-kilnRed/45"
                }`}
              >
                {item === "All" ? "すべて (All)" : item === "Vessels" ? "器 (Vessels)" : item === "Plates" ? "皿 (Plates)" : "茶器 (Tea)"}
              </button>
            ))}
          </div>
          <label className="mt-5 flex items-center gap-3 rounded-full border border-indigoInk/12 bg-white/70 px-4 py-3">
            <Search size={17} className="text-cobalt" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="釉薬、形、モチーフで検索"
              className="w-full bg-transparent text-sm outline-none placeholder:text-sumi/42"
            />
          </label>

          <div className="mt-8 rounded-[8px] border border-indigoInk/10 bg-white/64 p-4">
            <p className="text-xs uppercase text-kilnRed">
              選択中
            </p>
            <p className="mt-2 font-serif text-3xl text-indigoInk">
              {activeProduct.name}
            </p>
            <p className="mt-3 text-sm leading-6 text-sumi/72">
              {patternOptions[activeProduct.pattern].note}
            </p>
            <div className="mt-5 flex gap-2">
              {patternOptions[activeProduct.pattern].colors.map((color) => (
                <span
                  key={color}
                  className="size-7 rounded-full border border-charcoal/10"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </aside>

        <div className="grid gap-5 md:grid-cols-2">
          {visibleProducts.map((product) => (
            <button
              key={product.slug}
              type="button"
              onMouseEnter={() => setActiveSlug(product.slug)}
              onFocus={() => setActiveSlug(product.slug)}
              className="product-tilt overflow-hidden rounded-[8px] border border-indigoInk/10 bg-white/74 text-left"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-rice">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 36vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/52 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs uppercase text-white/72">
                    {product.family === "Vessels" ? "器" : product.family === "Plates" ? "皿" : "茶器"}
                  </p>
                  <p className="font-serif text-2xl">{product.name}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-sm text-sumi/68">{product.edition}</p>
                  <p className="mt-1 font-semibold text-kilnRed">{product.price}</p>
                </div>
                <Link
                  href={`/collection/${product.slug}`}
                  className="rounded-full border border-indigoInk/15 px-4 py-2 text-sm font-semibold text-indigoInk transition hover:border-kilnRed/40 hover:text-kilnRed"
                >
                  詳細を見る
                </Link>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
