export type PatternKey = "seigaiha" | "botan" | "karakusa" | "kinrande";

export type Product = {
  slug: string;
  name: string;
  family: "Vessels" | "Plates" | "Tea";
  edition: string;
  price: string;
  image: string;
  imageCredit: string;
  dimensions: string;
  glaze: string;
  pattern: PatternKey;
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    slug: "hizen-moon-vase",
    name: "肥前ムーンベース",
    family: "Vessels",
    edition: "12点限定",
    price: "¥720,000",
    image:
      "https://collectionapi.metmuseum.org/api/collection/v1/iiif/47278/155270/main-image",
    imageCredit: "The Met Open Access, object 91.1.329",
    dimensions: "高さ 31.8 cm",
    glaze: "鍋島白磁、赤絵と金彩",
    pattern: "kinrande",
    description:
      "輝くような白磁の素地に、コバルトブルーの幾何学模様と手描きの金彩が施された、静謐な透かし彫りの花瓶です。",
    details: [
      "天草陶石を精製し、少量生産で作られた轆轤（ろくろ）成形",
      "手作業での上絵付けを伴う4段階の焼成",
      "高台に銘あり、桐箱入り"
    ]
  },
  {
    slug: "imari-cloud-plate",
    name: "伊万里 雲海皿",
    family: "Plates",
    edition: "24点限定",
    price: "¥189,000",
    image:
      "https://collectionapi.metmuseum.org/api/collection/v1/iiif/47070/155551/main-image",
    imageCredit: "The Met Open Access, object 66.155.2",
    dimensions: "直径 26.7 cm",
    glaze: "色絵、染付、金彩",
    pattern: "botan",
    description:
      "非対称に描かれた雲、牡丹の花、光と影を計算して作られた縁が特徴の、儀式用の皿です。",
    details: [
      "轆轤で整えられた、控えめな立ち上がりの縁",
      "染付の線描きの後に施された、立体的な牡丹の上絵付け",
      "壁掛けやフォーマルな盛り付けに最適"
    ]
  },
  {
    slug: "akae-garden-plate",
    name: "赤絵 庭園皿",
    family: "Plates",
    edition: "18点限定",
    price: "¥171,000",
    image:
      "https://collectionapi.metmuseum.org/api/collection/v1/iiif/46990/75793/main-image",
    imageCredit: "The Met Open Access, object 23.225.130",
    dimensions: "直径 22.5 cm",
    glaze: "透明釉、赤絵、染付",
    pattern: "karakusa",
    description:
      "余白が描かれた庭園と同じくらいの重みを持つ、小ぶりのディナープレートです。",
    details: [
      "透明感のあるガラス質の釉薬がかけられた、柔らかな象牙色の素地",
      "手描きの唐草、窓絵、赤絵の躍動感",
      "食卓での使用や飾り棚での展示に調和するデザイン"
    ]
  },
  {
    slug: "seigaiha-service-plate",
    name: "青海波 サービスプレート",
    family: "Plates",
    edition: "オープンエディション",
    price: "¥133,500",
    image:
      "https://collectionapi.metmuseum.org/api/collection/v1/iiif/48832/155559/main-image",
    imageCredit: "The Met Open Access, object 67.55.33",
    dimensions: "直径 40.6 cm",
    glaze: "染付、控えめな色絵",
    pattern: "seigaiha",
    description:
      "波の律動、控えめな赤、そして白磁の透明感に導かれた、ゆったりとしたプレゼンテーションプレートです。",
    details: [
      "生け花の台座や大皿料理のサービスのために作られた幅広のクープ型",
      "透明釉の下に広がる繊細な染付",
      "静かでマットな質感に仕上げられた高台"
    ]
  },
  {
    slug: "kinrande-armorial-dish",
    name: "金襴手 紋章皿",
    family: "Plates",
    edition: "完全受注生産",
    price: "¥360,000 から",
    image:
      "https://collectionapi.metmuseum.org/api/collection/v1/iiif/49338/99591/main-image",
    imageCredit: "The Met Open Access, object 2002.447.87",
    dimensions: "直径 22.9 cm",
    glaze: "古伊万里上絵、金彩",
    pattern: "kinrande",
    description:
      "歴史的な輸出用磁器を、現代のオーダーメイドのスタジオ言語へと翻訳した紋章入りの食器です。",
    details: [
      "ご相談に応じたカスタムメダリオンの絵付けが可能",
      "最終焼成後に磨き上げられる金彩",
      "単品またはペアでの製作"
    ]
  },
  {
    slug: "saga-evening-plate",
    name: "佐賀 イブニングプレート",
    family: "Tea",
    edition: "30点限定",
    price: "¥102,000",
    image:
      "https://collectionapi.metmuseum.org/api/collection/v1/iiif/46982/155991/main-image",
    imageCredit: "The Met Open Access, object 91.1.266",
    dimensions: "直径 22.2 cm",
    glaze: "染付、乳白色の素地",
    pattern: "seigaiha",
    description:
      "青い筆致と静かな白い余白を中心として作られた、お茶菓子のための思索的なプレートです。",
    details: [
      "お茶と季節の和菓子のための低いテーブルプロファイル",
      "エディションごとに微妙に異なる染付の濃淡",
      "シリアルナンバー入りのスタジオカード付き"
    ]
  }
];

export const patternOptions: Record<
  PatternKey,
  { label: string; note: string; colors: string[] }
> = {
  seigaiha: {
    label: "青海波 (ブルー)",
    note: "静謐なサービスピースのために作られた、重なり合うコバルトブルーの波。",
    colors: ["#164f96", "#fbfaf6", "#b99248"]
  },
  botan: {
    label: "牡丹 (レッド)",
    note: "儀式用の器のための、鉄赤とブルーの牡丹の窓絵。",
    colors: ["#a83422", "#164f96", "#fbfaf6"]
  },
  karakusa: {
    label: "唐草 (つる)",
    note: "器のフォルムを包み込むような、繊細なアラベスクの線描き。",
    colors: ["#092f5f", "#d5482f", "#b99248"]
  },
  kinrande: {
    label: "金襴手 (ゴールド)",
    note: "深みのある伊万里の色彩と金彩で縁取られたパネル。",
    colors: ["#092f5f", "#a83422", "#b99248"]
  }
};

export const journalPosts = [
  {
    slug: "reading-cobalt",
    title: "釉薬が溶ける前のコバルトを読む",
    date: "スタジオノート 01",
    excerpt:
      "なぜ最初の一筆が、熱、ガラス、そして窯の最後の息吹を予測しなければならないのか。"
  },
  {
    slug: "arita-morning",
    title: "有田の古い窯垣の小路を抜ける朝",
    date: "フィールドジャーナル 02",
    excerpt:
      "石垣、狭い道、そして磁器によって形作られた町の静かな建築。"
  },
  {
    slug: "gold-after-fire",
    title: "金彩は決して一番主張する部分ではない",
    date: "マテリアルスタディ 03",
    excerpt:
      "アクセント、抑制、そして輸出用伊万里の記憶としての金彩の使用について。"
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
