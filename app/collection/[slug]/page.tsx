import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PatternSelector } from "@/components/PatternSelector";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getProduct, products } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  return {
    title: product ? product.name : "Product"
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <main className="pt-28">
      <section className="section-shell grid gap-10 py-12 md:grid-cols-[1fr_.9fr] md:py-20">
        <Reveal>
          <div className="product-tilt overflow-hidden rounded-[8px] border border-indigoInk/10 bg-white p-3 shadow-editorial">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-rice">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="md:sticky md:top-28">
            <p className="eyebrow">{product.family}</p>
            <h1 className="display-title mt-5 text-5xl text-indigoInk md:text-7xl">
              {product.name}
            </h1>
            <p className="mt-5 text-lg leading-8 text-sumi/76">
              {product.description}
            </p>
            <div className="mt-7 grid gap-4 border-y border-indigoInk/10 py-6">
              {[
                ["Edition", product.edition],
                ["Dimensions", product.dimensions],
                ["Glaze", product.glaze],
                ["Price", product.price]
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 text-sm">
                  <span className="uppercase text-sumi/50">
                    {label}
                  </span>
                  <span className="text-indigoInk">{value}</span>
                </div>
              ))}
            </div>
            <ul className="mt-6 grid gap-3 text-sm leading-6 text-sumi/72">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-oldGold" />
                  {detail}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-indigoInk px-6 py-3 text-sm font-semibold text-white shadow-porcelain transition hover:bg-cobalt"
            >
              Request this piece
              <ArrowUpRight size={16} />
            </Link>
            <p className="mt-4 text-xs text-sumi/48">{product.imageCredit}</p>
          </div>
        </Reveal>
      </section>

      <section className="section-shell pb-16 md:pb-24">
        <PatternSelector initialPattern={product.pattern} />
      </section>

      <Reveal>
        <section className="bg-indigoInk py-16 text-white md:py-24">
          <div className="section-shell">
            <p className="eyebrow text-oldGold">Related forms</p>
            <h2 className="display-title mt-4 text-5xl">Continue the collection.</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
