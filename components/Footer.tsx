import Link from "next/link";
import { navItems } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="border-t border-indigoInk/10 bg-charcoal text-rice">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.3fr_.7fr_.7fr]">
        <div>
          <p className="font-serif text-3xl">AOKI PORCELAIN</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-rice/72">
            有田の素材の規律、伊万里の色彩、そして佐賀の工芸の静かな精度によって形作られた現代的な磁器スタジオ。
          </p>
          <p className="mt-6 text-xs text-rice/54">
            パブリックドメインのアートワーク画像は、The Metropolitan Museum of Art Open Access のご厚意によるものです。
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase text-oldGold">
            メニュー
          </p>
          <div className="mt-4 grid gap-2 text-sm text-rice/72">
            {navItems.slice(1, 5).map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase text-oldGold">
            スタジオ
          </p>
          <div className="mt-4 grid gap-2 text-sm text-rice/72">
            <Link href="/faq" className="hover:text-white">
              よくある質問
            </Link>
            <Link href="/privacy" className="hover:text-white">
              プライバシーポリシー
            </Link>
            <Link href="/terms" className="hover:text-white">
              利用規約
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
