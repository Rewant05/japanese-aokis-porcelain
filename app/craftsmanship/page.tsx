import { CraftJourney } from "@/components/CraftJourney";
import { KilnScroll } from "@/components/KilnScroll";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "職人技"
};

export default function CraftsmanshipPage() {
  return (
    <main>
      <PageHero
        eyebrow="職人技"
        title="粘土から響き渡る磁器になるまで、すべての段階が痕跡を残す。"
        copy="成形、施釉、焼成、そして最後の金彩に至る、触覚を通じた旅。"
      />
      <CraftJourney />
      <KilnScroll />
      <Reveal>
        <section className="section-shell grid gap-6 py-16 md:grid-cols-3 md:py-24">
          {[
            ["筆 (Brush)", "釉薬の動きを計算して描かれるコバルトの線。"],
            ["冷却 (Cool)", "素地を明るく安定させるための、ゆっくりとした冷却サイクル。"],
            ["署名 (Sign)", "完成した作品は一つずつ手作業で検査され、署名され、箱に収められます。"]
          ].map(([title, copy]) => (
            <div key={title} className="rounded-[8px] border border-indigoInk/10 bg-white/68 p-6">
              <p className="font-serif text-3xl text-indigoInk">{title}</p>
              <p className="mt-4 text-sm leading-7 text-sumi/70">{copy}</p>
            </div>
          ))}
        </section>
      </Reveal>
    </main>
  );
}
