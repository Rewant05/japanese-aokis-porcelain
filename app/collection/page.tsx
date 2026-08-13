import { CollectionExplorer } from "@/components/CollectionExplorer";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "コレクション"
};

export default function CollectionPage() {
  return (
    <main>
      <PageHero
        eyebrow="コレクション"
        title="儀式、サービス、そして静かな時間のための磁器の形。"
        copy="器、皿、茶器を形やモチーフから探索し、それぞれの作品を開いて釉薬や特注パターンのオプションをご覧ください。"
      />
      <CollectionExplorer />
    </main>
  );
}
