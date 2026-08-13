import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "プライバシーポリシー"
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        eyebrow="プライバシーポリシー"
        title="プライベートなスタジオ体験のためのシンプルな方針。"
        copy="このデモサイトでは、訪問者が送信することを選択した情報のみを収集します。"
      />
      <section className="narrow-shell grid gap-8 pb-16 text-lg leading-8 text-sumi/74 md:pb-24">
        <p>
          お問い合わせの詳細は、ご予約、コレクション、特注品のご要望にお応えするために使用されます。当サイトが個人情報を販売することはありません。
        </p>
        <p>
          後日、分析やニュースレターのサービスが追加された場合は、オプトアウトの明確な手順と保持期間の詳細とともに、ここに開示されるものとします。
        </p>
        <p>
          製品の画像は、メトロポリタン美術館が提供するパブリックドメインのオープンアクセス記録から引用しています。
        </p>
      </section>
    </main>
  );
}
