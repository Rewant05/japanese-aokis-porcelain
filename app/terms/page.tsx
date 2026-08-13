import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "利用規約"
};

export default function TermsPage() {
  return (
    <main>
      <PageHero
        eyebrow="利用規約"
        title="鑑賞、特注、および磁器の丁寧な取り扱いに関する条件。"
        copy="プレミアムなスタジオコンセプトに適した、簡潔な仮の利用規約ページです。"
      />
      <section className="narrow-shell grid gap-8 pb-16 text-lg leading-8 text-sumi/74 md:pb-24">
        <p>
          コレクションの在庫状況、価格、エディション、および納期は、スタジオの確認の対象となります。特注品は、書面による範囲と手付金の条件が合意された後にのみ開始されます。
        </p>
        <p>
          上絵や金彩が施された磁器は、優しく扱う必要があります。AOKI PORCELAINは、誤用、食洗機、電子レンジ、研磨剤での洗浄、または急激な温度変化によって生じた損傷について責任を負いません。
        </p>
        <p>
          このウェブサイトはデザインおよび開発のコンセプトであり、支払いを処理したり、拘束力のある購入契約を作成したりするものではありません。
        </p>
      </section>
    </main>
  );
}
