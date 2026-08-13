import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CollectionExplorer } from "@/components/CollectionExplorer";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { journalPosts, products } from "@/lib/products";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <Reveal>
        <section className="section-shell grid gap-8 py-16 md:grid-cols-[.75fr_1.25fr] md:py-24">
          <div>
            <p className="eyebrow">スタジオの理念</p>
            <h2 className="display-title gold-line mt-4 text-5xl text-indigoInk md:text-6xl">
              余白の白、コバルトの息吹、赤の温もり。
            </h2>
          </div>
          <div className="grid gap-6 text-lg leading-8 text-sumi/74 md:grid-cols-2">
            <p>
              AOKI PORCELAINは、青の染付、鉄赤の上絵、そして抑制された金彩といった、歴史的な伊万里の律動から現代的な作品を生み出しています。
            </p>
            <p>
              まずフォルムが静かに佇みます。シルエットがその価値を証明した後に初めて模様が施され、日常のサービスを小さな儀式へと変えるのです。
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-indigoInk py-16 text-white md:py-24">
          <div className="section-shell">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-oldGold">注目のコレクション</p>
                <h2 className="display-title mt-4 text-5xl md:text-6xl">
                  窯の記憶を持つオブジェクト。
                </h2>
              </div>
              <Link
                href="/collection"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:border-oldGold hover:text-oldGold"
              >
                すべてのコレクション
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {products.slice(0, 3).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <CollectionExplorer />

      <Reveal>
        <section className="section-shell grid gap-8 py-16 md:grid-cols-[1.1fr_.9fr] md:py-24 md:items-center">
          <div className="relative min-h-[440px] overflow-hidden rounded-[8px] border border-indigoInk/10 bg-rice">
            <div className="absolute inset-0 blueprint opacity-70" />
            <div className="pattern-disc absolute left-1/2 top-1/2 size-[24rem] -translate-x-1/2 -translate-y-1/2 animate-slow-spin opacity-80" />
            <div className="porcelain-form pattern-botan absolute left-1/2 top-1/2 h-72 w-44 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div>
            <p className="eyebrow">職人技</p>
            <h2 className="display-title mt-4 text-5xl text-indigoInk md:text-6xl">
              線は紙のためではなく、熱のために描かれる。
            </h2>
            <p className="mt-6 text-lg leading-8 text-sumi/74">
              一つひとつのモチーフは、最終的に釉薬が溶ける様子を想像しながら描かれます。作り手の手は、熱による膨張、ガラス化、そして炎がもたらす小さな驚きのための余白を残さなければなりません。
            </p>
            <Link
              href="/craftsmanship"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-kilnRed px-6 py-3 text-sm font-semibold text-white shadow-porcelain transition hover:bg-cinnabar"
            >
              工房を見る
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section-shell py-16 md:py-24">
          <div className="grid gap-8 md:grid-cols-[.78fr_1.22fr]">
            <div>
              <p className="eyebrow">ジャーナル</p>
              <h2 className="display-title mt-4 text-5xl text-indigoInk">
                土、窯、そして旅の記録。
              </h2>
            </div>
            <div className="grid gap-4">
              {journalPosts.map((post) => (
                <Link
                  href="/journal"
                  key={post.slug}
                  className="group rounded-[8px] border border-indigoInk/10 bg-white/68 p-5 transition hover:border-oldGold/45 hover:bg-white"
                >
                  <p className="text-xs uppercase text-kilnRed">
                    {post.date}
                  </p>
                  <p className="mt-2 font-serif text-3xl text-indigoInk">
                    {post.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-sumi/70">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
