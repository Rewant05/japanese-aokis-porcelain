import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { journalPosts } from "@/lib/products";

export const metadata = {
  title: "ジャーナル"
};

export default function JournalPage() {
  return (
    <main>
      <PageHero
        eyebrow="ジャーナル"
        title="磁器、場所、そして装飾の規律に関する記録。"
        copy="有田と伊万里の軌道を描くスタジオからのエディトリアルな断片。"
      />

      <section className="section-shell grid gap-5 pb-16 md:pb-24">
        {journalPosts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 80}>
            <article className="grid gap-6 rounded-[8px] border border-indigoInk/10 bg-white/70 p-6 transition hover:border-oldGold/45 md:grid-cols-[.55fr_1fr] md:p-8">
              <div>
                <p className="text-xs uppercase text-kilnRed">
                  {post.date}
                </p>
                <h2 className="mt-4 font-serif text-4xl text-indigoInk">
                  {post.title}
                </h2>
              </div>
              <div>
                <p className="text-lg leading-8 text-sumi/74">{post.excerpt}</p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigoInk hover:text-kilnRed"
                >
                  スタジオレターを受け取る
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
