import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vpro.9865398.xyz"),
  title: {
    default: "VPRO 私人 VPN",
    template: "%s | VPRO"
  },
  description: "VPRO 帮国内用户搭建只给本人使用的私人 VPN 环境，支持 Windows、安卓和 iOS Shadowrocket。",
  keywords: ["VPRO", "私人 VPN", "Shadowrocket", "远程配置", "国际网站访问"],
  icons: {
    icon: "/vpro.png",
    apple: "/vpro.png",
    shortcut: "/vpro.png"
  },
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "VPRO 私人 VPN",
    description: "一人一服，远程协助，适合国内用户访问国外网站。",
    url: "https://vpro.9865398.xyz",
    siteName: "VPRO",
    images: [
      {
        url: "/vpro.png",
        width: 1240,
        height: 1240,
        alt: "VPRO"
      }
    ],
    locale: "zh_CN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "VPRO 私人 VPN",
    description: "一人一服，远程协助，适合国内用户访问国外网站。",
    images: ["/vpro.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
