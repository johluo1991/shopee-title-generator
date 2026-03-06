import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "蝦皮爆款標題生成器",
  description: "一鍵生成蝦皮商品標題、SEO 關鍵字、長尾詞與商品短描述"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
