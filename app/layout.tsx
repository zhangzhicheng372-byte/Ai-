import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "穿搭镜 | 买前试穿，少一次退换货",
  description: "面向国内购物场景的 AI 试穿体验，先看上身效果，再决定买不买。"
};

const navItems = [
  { href: "/", label: "首页" },
  { href: "/start", label: "开始体验" },
  { href: "/guide", label: "上传指南" },
  { href: "/examples", label: "试穿示例" },
  { href: "/story", label: "品牌故事" },
  { href: "/faq", label: "FAQ" }
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            穿搭镜
          </Link>
          <nav aria-label="主导航">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <span>穿搭镜</span>
          <span>买前试穿，少一次退换货</span>
        </footer>
      </body>
    </html>
  );
}
