import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";

export function Hero() {
  const featured = products[0];

  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-24">
      <div className="absolute inset-0 bg-porcelain-grain" />
      <div className="absolute -right-24 top-24 size-[30rem] rounded-full border border-cobalt/20 opacity-60 md:size-[44rem]">
        <div className="pattern-disc absolute inset-8 animate-slow-spin opacity-65" />
      </div>
      <div className="absolute left-3 top-28 h-72 w-28 rotate-6 rounded-full border border-oldGold/35 opacity-55 animate-float-pattern md:left-10 md:h-96 md:w-40" />

      <div className="section-shell relative grid min-h-[calc(92vh-6rem)] items-center gap-10 py-12 md:grid-cols-[1.08fr_.92fr]">
        <div>
          <p className="eyebrow">有田・伊万里にインスパイアされたスタジオ磁器</p>
          <h1 className="display-title mt-6 max-w-3xl text-6xl text-indigoInk md:text-8xl">
            AOKI PORCELAIN
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-sumi/78">
            佐賀の粘土の記憶、コバルトの規律、鉄赤の温かみ、そして抑制された金彩の線によって形作られた、手仕上げの器とテーブルウェア。
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/collection"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-indigoInk px-6 py-3 text-sm font-semibold text-white shadow-porcelain transition hover:bg-cobalt"
            >
              コレクションを見る
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/craftsmanship"
              className="inline-flex items-center justify-center rounded-full border border-indigoInk/20 bg-white/60 px-6 py-3 text-sm font-semibold text-indigoInk transition hover:border-kilnRed/40 hover:text-kilnRed"
            >
              焼成工程を追う
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-8 rounded-full bg-oldGold/12 blur-3xl" />
          <div className="product-tilt relative overflow-hidden rounded-[8px] border border-white/70 bg-white p-3 shadow-editorial">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-rice">
              <Image
                src={featured.image}
                alt={featured.name}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/68 to-transparent p-6 text-white">
                <p className="text-xs uppercase text-white/68">
                  注目の作品
                </p>
                <p className="mt-1 font-serif text-3xl">{featured.name}</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-5 rounded-[8px] border border-oldGold/30 bg-porcelain px-5 py-4 shadow-porcelain">
            <p className="text-xs uppercase text-kilnRed">
              ゆっくりと焼成
            </p>
            <p className="mt-1 font-serif text-2xl text-indigoInk">1260 C</p>
          </div>
        </div>
      </div>
    </section>
  );
}
