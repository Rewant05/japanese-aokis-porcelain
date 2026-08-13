import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/products";

export const metadata = {
  title: "私たちについて"
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="スタジオについて"
        title="佐賀の記憶を宿す、現代の磁器のための空間。"
        copy="AOKI PORCELAINは、有田焼と伊万里焼の厳格さ、色彩、そして輸出の歴史を背景に形成された、架空のハイエンドスタジオコンセプトです。"
      />

      <Reveal>
        <section className="section-shell grid gap-8 pb-16 md:grid-cols-[.95fr_1.05fr] md:pb-24 md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] border border-indigoInk/10 bg-rice shadow-editorial">
            <Image
              src={products[4].image}
              alt={products[4].name}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">視点</p>
            <h2 className="display-title mt-4 text-5xl text-indigoInk md:text-6xl">
              過剰さのないラグジュアリー。
            </h2>
            <div className="mt-6 grid gap-5 text-lg leading-8 text-sumi/74">
              <p>
                当スタジオの作品は、まず静かなシルエットから始まり、装飾を建築として捉えています。描かれたそれぞれのパネルには、手仕事を縁取ること、曲線を引き立てること、あるいは視線を留めることといった、確かな役割があります。
              </p>
              <p>
                青、赤、白、そして金といった伊万里焼の色彩は随所に見られますが、その配置は現代的でエディトリアルなものです。これは、伝統が現代の空間で生き生きと感じられることを望むコレクターのためにデザインされています。
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-white/60 py-16 md:py-24">
          <div className="section-shell grid gap-4 md:grid-cols-4">
            {[
              ["12", "季節の器のエディション"],
              ["4", "1回の焼成ごとの窯ノート"],
              ["36h", "徐冷時間"],
              ["1", "オブジェクトごとの署名入り製作者"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-[8px] border border-indigoInk/10 p-6">
                <p className="font-serif text-5xl text-indigoInk">{value}</p>
                <p className="mt-3 text-sm uppercase text-sumi/58">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
