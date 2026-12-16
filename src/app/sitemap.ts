import type { MetadataRoute } from "next";
import { GUIDES, GUIDE_LIST_PATH } from "@/content/guides";
import { routing } from "@/i18n/routing";

const BASE = "https://compress.aixuno.com";

const TOOL_PATHS = [
  "",
  "/tools",
  "/image-compressor",
  "/pdf-compressor",
  "/video-compressor",
  "/audio-compressor",
  "/zip-compressor",
  "/image-converter",
  "/unzip",
  "/font-compressor",
  "/privacy",
];

const GUIDE_PATHS = [GUIDE_LIST_PATH, ...GUIDES.map((guide) => `${GUIDE_LIST_PATH}/${guide.slug}`)];

/** 站点地图：中英双语全部静态路由（配合 [locale] 静态导出） */
export default function sitemap(): MetadataRoute.Sitemap {
  // 固定发布日期，避免每次构建抖动；内容变更时手动更新
  const toolLastModified = new Date("2026-11-01");
  const guideLastModified = new Date("2026-11-23");
  // Guide articles are fully translated in en/zh only; ja/ko/fr/de guide URLs
  // render the English body and are excluded from the sitemap + hreflang.
  const guideLocales = ["zh", "en"];
  const paths = [
    ...TOOL_PATHS.map((path) => ({ path, lastModified: toolLastModified, priority: path === "" ? 1 : 0.8, guides: false })),
    ...GUIDE_PATHS.map((path) => ({ path, lastModified: guideLastModified, priority: 0.7, guides: true })),
  ];
  const urls: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const { path, lastModified, priority, guides } of paths) {
      if (guides && !guideLocales.includes(locale)) continue;
      urls.push({
        url: `${BASE}/${locale}${path}/`,
        lastModified,
        changeFrequency: "weekly",
        priority,
        alternates: guides
          ? {
              languages: {
                "zh-CN": `${BASE}/zh${path}/`,
                "en-US": `${BASE}/en${path}/`,
                "x-default": `${BASE}/en${path}/`,
              },
            }
          : {
              languages: {
                "zh-CN": `${BASE}/zh${path}/`,
                "en-US": `${BASE}/en${path}/`,
                "ja-JP": `${BASE}/ja${path}/`,
                "ko-KR": `${BASE}/ko${path}/`,
                "fr-FR": `${BASE}/fr${path}/`,
                "de-DE": `${BASE}/de${path}/`,
                "x-default": `${BASE}/en${path}/`,
              },
            },
      });
    }
  }
  return urls;
}
