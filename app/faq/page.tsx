import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "FAQ"
};

const faqs = [
  ["作品は日常使いできますか？", "多くの皿や茶器は、丁寧なご使用を前提に作られています。金彩や複雑な上絵が施された器は、鑑賞用としてお取り扱いいただくことをお勧めします。"],
  ["特注（オーダーメイド）は受け付けていますか？", "はい、承っております。特注品の制作は、フォルム、モチーフ、スケール、焼成の可能性を検討することから始まり、その後スタジオからの見積もりをご提示いたします。"],
  ["金彩の手入れはどのようにすればよいですか？", "柔らかい布を使い、手洗いで優しく扱ってください。電子レンジ、食洗機、研磨剤入りのスポンジ、急激な温度変化はお避けください。"],
  ["作品はすべて同じ仕上がりですか？", "いいえ。筆の運び、釉薬の溜まり具合、窯の中の雰囲気などによって生じる小さな違いは、エディションの一部として大切にしています。"]
];

export default function FaqPage() {
  return (
    <main>
      <PageHero
        eyebrow="よくある質問"
        title="お手入れ、特注品、磁器について。"
        copy="コレクター、インテリアスタジオ、そしてテーブルサービスクライアントへの回答です。"
      />

      <section className="narrow-shell grid gap-4 pb-16 md:pb-24">
        {faqs.map(([question, answer], index) => (
          <Reveal key={question} delay={index * 60}>
            <details className="group rounded-[8px] border border-indigoInk/10 bg-white/72 p-5 open:bg-porcelain">
              <summary className="cursor-pointer list-none font-serif text-2xl text-indigoInk">
                {question}
              </summary>
              <p className="mt-4 text-base leading-7 text-sumi/72">{answer}</p>
            </details>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
