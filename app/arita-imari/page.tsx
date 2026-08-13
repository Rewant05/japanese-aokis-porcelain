import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/products";

export const metadata = {
  title: "有田と伊万里"
};

export default function AritaImariPage() {
  return (
    <main>
      <PageHero
        eyebrow="有田と伊万里"
        title="石、港、コバルト、そして交流の地理。"
        copy="有田は作られる場所の名。伊万里は、日本の磁器を海へと旅立たせた港と輸出用色彩の記憶を宿しています。"
      />

      <Reveal>
        <section className="section-shell grid gap-8 pb-16 md:grid-cols-[.85fr_1.15fr] md:pb-24">
          <div className="porcelain-card rounded-[8px] p-6 md:p-8">
            <p className="eyebrow">佐賀の系譜</p>
            <h2 className="display-title mt-4 text-5xl text-indigoInk">
              生きたデザインの制約としての伝統。
            </h2>
            <p className="mt-6 text-lg leading-8 text-sumi/74">
              AOKIのパレットは、釉薬の下のコバルト、釉薬の上の鉄赤、静かな白磁の余白、そして最終的な仕上げとしての金彩という、歴史的な組み合わせから引き出されています。
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {products.slice(1, 5).map((product) => (
              <div key={product.slug} className="relative aspect-square overflow-hidden rounded-[8px] border border-indigoInk/10 bg-rice">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-white/58 py-16 md:py-24">
          <div className="narrow-shell">
            {[
              ["有田 (Arita)", "生産の風景：陶石、窯垣の小路、そして厳律された白い粘土を中心に築かれた工房。"],
              ["伊万里 (Imari)", "出荷の名：輸出用の色彩、パネル構成、そして世界的なコレクションに関連付けられた港のアイデンティティ。"],
              ["青木 (AOKI)", "スタジオの解釈：青、赤、白、金のボキャブラリーを静かに響かせながら、現代的なシルエットを持つ作品。"]
            ].map(([title, copy]) => (
              <div key={title} className="grid gap-4 border-b border-indigoInk/10 py-8 md:grid-cols-[10rem_1fr]">
                <h3 className="font-serif text-4xl text-indigoInk">{title}</h3>
                <p className="text-lg leading-8 text-sumi/74">{copy}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
