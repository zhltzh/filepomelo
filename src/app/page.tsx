import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Online File Compressor — Images, PDF, Video, Audio & ZIP | Aixuno Compress",
  description:
    "Compress images, PDF, video, audio and ZIP files directly in your browser. Free, no sign-up, files never leave your device.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/en/",
  },
};

const EN_TOOLS = [
  { href: "/en/image-compressor", name: "Image compressor", desc: "Compress JPG, PNG, GIF, WebP, AVIF, SVG" },
  { href: "/en/image-converter", name: "Image converter", desc: "Convert between JPG, PNG, WebP, AVIF" },
  { href: "/en/pdf-compressor", name: "PDF compressor", desc: "Shrink PDF file size locally" },
  { href: "/en/video-compressor", name: "Video compressor", desc: "Compress MP4, MOV, MKV, FLV and more" },
  { href: "/en/audio-compressor", name: "Audio compressor", desc: "Compress MP3, OGG, AAC, WMA and more" },
  { href: "/en/zip-compressor", name: "ZIP compressor", desc: "Pack many files into one ZIP, fully local" },
  { href: "/en/unzip", name: "ZIP extractor", desc: "Unzip archives in the browser and download files" },
  { href: "/en/font-compressor", name: "Font compressor", desc: "Convert TTF/OTF fonts to WOFF2" },
];

const ZH_TOOLS = [
  { href: "/zh/image-compressor", name: "图片压缩", desc: "压缩 JPG、PNG、GIF、WebP、AVIF、SVG 图片" },
  { href: "/zh/image-converter", name: "图片格式转换", desc: "在 JPG、PNG、WebP、AVIF 之间互转图片格式" },
  { href: "/zh/pdf-compressor", name: "PDF 压缩", desc: "压缩 PDF 文件，减小体积" },
  { href: "/zh/video-compressor", name: "视频压缩", desc: "压缩 MP4、MOV、MKV、FLV 等视频" },
  { href: "/zh/audio-compressor", name: "音频压缩", desc: "压缩 MP3、OGG、AAC、WMA 等音频" },
  { href: "/zh/zip-compressor", name: "ZIP 压缩", desc: "把多个文件打包压缩成一个 ZIP" },
  { href: "/zh/unzip", name: "ZIP 解压", desc: "在浏览器本地解压 ZIP 并下载其中文件" },
  { href: "/zh/font-compressor", name: "字体压缩", desc: "把 TTF/OTF 字体压缩为 WOFF2 网页字体" },
];

const SITES = [
  { href: "https://md.aixuno.com/", name: "Markdown Converter" },
  { href: "https://image.aixuno.com/", name: "Pixkit Images" },
  { href: "https://pdf.aixuno.com/", name: "PDF Tools" },
  { href: "https://bg.aixuno.com/", name: "AI Cutout" },
  { href: "https://scan.aixuno.com/", name: "Document Scan" },
  { href: "https://restore.aixuno.com/", name: "Photo Restore" },
  { href: "https://watermark.aixuno.com/", name: "Watermark Remover" },
  { href: "https://devtools.aixuno.com/", name: "Dev Utilities" },
  { href: "https://aixuno.com/", name: "ID Photo Maker" },
];

export default function RootLanding() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-gray-50 to-white">
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/en/" />
      </noscript>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var ls=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||"en"];for(var i=0;i<ls.length;i++){var l=String(ls[i]||"").toLowerCase();if(l.indexOf("zh")===0){location.replace("/zh/");return}if(l.indexOf("ja")===0){location.replace("/ja/");return}if(l.indexOf("ko")===0){location.replace("/ko/");return}if(l.indexOf("fr")===0){location.replace("/fr/");return}if(l.indexOf("de")===0){location.replace("/de/");return}}location.replace("/en/")}catch(e){location.replace("/en/")}})();`,
        }}
      />
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <span className="text-lg font-bold text-gray-900">Aixuno Compress</span>
          <nav aria-label="Language" className="flex items-center gap-2 text-sm">
            <Link
              href="/en/"
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-gray-600 transition-colors hover:border-primary hover:text-primary"
            >
              English
            </Link>
            <Link
              href="/zh/"
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-gray-600 transition-colors hover:border-primary hover:text-primary"
            >
              中文
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <section className="text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            100% local processing · nothing is uploaded
          </span>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Free Online File Compressor
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Compress images, PDF, video, audio and ZIP files directly in your browser.
            No sign-up, and files never leave your device. / 免费在线文件压缩，浏览器本地处理
          </p>
        </section>

        <section aria-label="Tools" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EN_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-primary hover:shadow-md"
            >
              <strong className="block text-base font-semibold text-gray-900">{tool.name}</strong>
              <small className="mt-1.5 block text-xs leading-relaxed text-gray-500">{tool.desc}</small>
            </Link>
          ))}
        </section>

        <section aria-label="中文工具" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ZH_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-primary hover:shadow-md"
            >
              <strong className="block text-base font-semibold text-gray-900">{tool.name}</strong>
              <small className="mt-1.5 block text-xs leading-relaxed text-gray-500">{tool.desc}</small>
            </Link>
          ))}
        </section>

        <section className="mt-10 text-center">
          <Link
            href="/en/tools"
            className="inline-flex items-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
          >
            Browse all tools
          </Link>
        </section>

        <section aria-label="Aixuno network" className="mt-14 border-t border-gray-200 pt-6">
          <div className="text-xs font-semibold uppercase tracking-widest text-gray-400">Aixuno tool ecosystem</div>
          <nav className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
            {SITES.map((site) => (
              <a key={site.href} href={site.href} className="transition-colors hover:text-primary">
                {site.name}
              </a>
            ))}
          </nav>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-400">
        Privacy first · processed locally in your browser ·{" "}
        <Link href="/en/privacy" className="hover:text-gray-600">
          Privacy policy
        </Link>
      </footer>
    </div>
  );
}
