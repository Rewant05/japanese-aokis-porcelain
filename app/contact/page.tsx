import { Send } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "お問い合わせ"
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="お問い合わせ"
        title="プライベートビューイングや制作依頼のご相談。"
        copy="収集、贈答、または設置場所などについてお知らせください。後ほどご連絡させていただきます。"
      />

      <Reveal>
        <section className="section-shell grid gap-8 pb-16 md:grid-cols-[.75fr_1.25fr] md:pb-24">
          <aside className="porcelain-card rounded-[8px] p-6 md:p-8">
            <p className="eyebrow">スタジオのご予約</p>
            <p className="mt-4 font-serif text-4xl text-indigoInk">佐賀 / 東京 / オンライン</p>
            <div className="mt-8 grid gap-5 text-sm leading-7 text-sumi/72">
              <p>プライベートコレクションのプレビューは予約制となっております。</p>
              <p>特注品の検討には、モチーフボード、フォルムのスケッチ、および焼成見積もりが含まれます。</p>
              <p>Email: atelier@aoki-porcelain.example</p>
            </div>
          </aside>

          <form className="grid gap-4 rounded-[8px] border border-indigoInk/10 bg-white/72 p-5 md:p-8">
            {[
              ["お名前", "あなたのお名前"],
              ["メールアドレス", "you@example.com"],
              ["ご用件", "コレクション作品、特注品、または見学について"]
            ].map(([label, placeholder]) => (
              <label key={label} className="grid gap-2 text-sm font-semibold text-indigoInk">
                {label}
                <input
                  placeholder={placeholder}
                  className="rounded-[8px] border border-indigoInk/12 bg-porcelain px-4 py-3 font-normal text-charcoal outline-none transition focus:border-oldGold"
                />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-semibold text-indigoInk">
              メッセージ
              <textarea
                rows={6}
                placeholder="ご希望のオブジェクト、部屋、スケジュール、またはモチーフについてお聞かせください。"
                className="resize-none rounded-[8px] border border-indigoInk/12 bg-porcelain px-4 py-3 font-normal text-charcoal outline-none transition focus:border-oldGold"
              />
            </label>
            <button
              type="button"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-indigoInk px-6 py-3 text-sm font-semibold text-white shadow-porcelain transition hover:bg-cobalt"
            >
              送信する
              <Send size={16} />
            </button>
          </form>
        </section>
      </Reveal>
    </main>
  );
}
