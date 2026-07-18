import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://chenwenxuan.indevs.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "陈文轩｜高中生 · 信息技术爱好者",
    template: "%s｜陈文轩",
  },
  description:
    "陈文轩的个人网站：记录 AI 提示词、iPad 视频剪辑、信息技术与高中学习分享。",
  keywords: [
    "陈文轩",
    "AI 提示词",
    "ChatGPT",
    "LumaFusion",
    "iPad 剪辑",
    "高中学习",
  ],
  authors: [{ name: "陈文轩" }],
  creator: "陈文轩",
  alternates: { canonical: "/" },
  openGraph: {
    title: "陈文轩｜把好奇心，做成看得见的作品",
    description: "AI 提示词、iPad 视频剪辑、信息技术与学习分享。",
    type: "website",
    url: "/",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    siteName: "陈文轩的数字花园",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "陈文轩个人网站分享封面",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "陈文轩｜高中生 · 信息技术爱好者",
    description: "AI 提示词、iPad 视频剪辑、信息技术与学习分享。",
    images: ["/og-cover.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2ede4" },
    { media: "(prefers-color-scheme: dark)", color: "#171714" },
  ],
};

// 在 React 渲染前读取主题，避免深色模式出现明显闪烁。
const themeScript = `
  (function () {
    try {
      var saved = localStorage.getItem('cwx-theme');
      var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.dataset.theme = saved || (systemDark ? 'dark' : 'light');
    } catch (error) {
      document.documentElement.dataset.theme = 'light';
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
