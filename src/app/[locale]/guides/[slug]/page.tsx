import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { GUIDES, getGuide, guideContent } from "@/content/guides";
import { GuideArticle } from "@/components/guides/guide-article";

const BASE = "https://compress.aixuno.com";

/** 静态导出：中英 × 全部教程 slug */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    GUIDES.map((guide) => ({ locale, slug: guide.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const { locale, slug } = params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const content = guideContent(guide, locale);
  const path = `/guides/${guide.slug}/`;
  const url = `${BASE}/${locale}${path}`;
  const title = `${content.title} | Aixuno`;
  return {
    metadataBase: new URL(BASE),
    title,
    description: content.description,
    alternates: {
      canonical: url,
      // Guide articles are fully translated in en/zh only; ja/ko/fr/de
      // render the English body under a localized URL. Do not declare
      // hreflang for pages whose visible content is another language.
      languages: {
        "zh-CN": `${BASE}/zh${path}`,
        "en-US": `${BASE}/en${path}`,
        "x-default": `${BASE}/zh${path}`,
      },
    },
    openGraph: {
      title,
      description: content.description,
      siteName: "Aixuno Compress",
      type: "article",
      locale:
        locale === "zh" ? "zh_CN" :
        locale === "ja" ? "ja_JP" :
        locale === "ko" ? "ko_KR" :
        locale === "fr" ? "fr_FR" :
        locale === "de" ? "de_DE" : "en_US",
      url,
      images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: content.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: content.description,
      images: [`${BASE}/og-image.png`],
    },
  };
}

export default function GuideDetailPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const { locale, slug } = params;
  setRequestLocale(locale);
  const guide = getGuide(slug);
  if (!guide) notFound();
  // ja/ko/fr/de 正文尚未翻译：回退英文（这些用户对英文的可读性远高于中文），
  // 与 guideContent 的标题/描述回退保持一致
  const lang: "zh" | "en" = locale === "zh" ? "zh" : "en";

  return (
    <GuideArticle
      guide={guide}
      locale={lang}
      content={guide[lang]}
      toolLocale={
        locale === "ko" ? "ko" :
        locale === "ja" ? "ja" :
        locale === "fr" ? "fr" :
        locale === "de" ? "de" : lang
      }
    />
  );
}
