import type { Metadata } from "next";
import "./globals.css";

const BASE = "https://compress.aixuno.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: "Aixuno Compress - 免费在线文件压缩器",
  description:
    "纯浏览器端运行的全格式文件压缩工具站：图片、PDF、视频、音频本地压缩，文件不上传服务器。",
  alternates: {
  canonical: "/",
  languages: {
  "zh-CN": "/",
  en: "/en/",
  ja: "/ja/",
  ko: "/ko/",
  fr: "/fr/",
  de: "/de/",
  },
  },
  openGraph: {
    type: "website",
    siteName: "Aixuno Compress",
    locale: "zh_CN",
    title: "Aixuno Compress - 免费在线文件压缩器",
    description:
      "纯浏览器端运行的全格式文件压缩工具站：图片、PDF、视频、音频本地压缩，文件不上传服务器。",
    url: BASE,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aixuno Compress - 100% local file compressor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aixuno Compress - 免费在线文件压缩器",
    description:
      "纯浏览器端运行的全格式文件压缩工具站：图片、PDF、视频、音频本地压缩，文件不上传服务器。",
    images: ["/og-image.png"],
  },
};

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://md.aixuno.com/#organization",
  name: "Aixuno",
  url: "https://md.aixuno.com/",
  logo: {
    "@type": "ImageObject",
    url: "https://md.aixuno.com/apple-touch-icon.png",
    width: 180,
    height: 180,
  },
  sameAs: ["https://github.com/zhltzh/filepomelo"],
  subOrganization: {
    "@type": "Organization",
    name: "Aixuno Compress",
    alternateName: "FilePomelo",
    url: "https://compress.aixuno.com/",
  },
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://compress.aixuno.com/#website",
  name: "Aixuno Compress",
  alternateName: "FilePomelo",
  url: "https://compress.aixuno.com/",
  inLanguage: ["zh-CN", "en", "ja", "ko"],
  publisher: { "@id": "https://md.aixuno.com/#organization" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en">
      <head>
        {/* html lang 随语言路径修正：root layout 无法读取 [locale] 段参数，用同步脚本在首帧前设置，
            供 html[lang="ko"] 排版规则与屏幕阅读器使用 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname;var l=p.indexOf('/ko/')===0?'ko':p.indexOf('/ja/')===0?'ja':p.indexOf('/en/')===0?'en':'zh';document.documentElement.lang=l;}catch(e){}})();`,
          }}
        />
        {/* AIXUNO 主题初始化：必须在首帧前执行，防深色闪白 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("aixuno-theme");if(s==="light"||s==="dark"){document.documentElement.setAttribute("data-theme",s)}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />
        {children}
      </body>
    </html>
  );
}
