import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/collection/${product.slug}`}
      className="product-tilt group block overflow-hidden rounded-[8px] border border-indigoInk/10 bg-white/72"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-rice">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-70" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <p className="text-xs uppercase text-white/72">
              {product.family === "Vessels" ? "器" : product.family === "Plates" ? "皿" : "茶器"}
            </p>
            <p className="mt-1 font-serif text-2xl">{product.name}</p>
          </div>
          <span className="grid size-10 place-items-center rounded-full bg-white/16 backdrop-blur">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
      <div className="grid gap-3 p-5">
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="text-sumi/68">{product.edition}</span>
          <span className="font-semibold text-kilnRed">{product.price}</span>
        </div>
        <p className="text-sm leading-6 text-sumi/72">{product.description}</p>
      </div>
    </Link>
  );
}
