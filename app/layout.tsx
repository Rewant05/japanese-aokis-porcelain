import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "AOKI PORCELAIN | 有田・伊万里にインスパイアされた磁器",
    template: "%s | AOKI PORCELAIN"
  },
  description:
    "佐賀県の伊万里焼と有田焼の伝統にインスパイアされた、プレミアムな日本の磁器スタジオ。",
  metadataBase: new URL("https://aoki-porcelain.example")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <SiteHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
