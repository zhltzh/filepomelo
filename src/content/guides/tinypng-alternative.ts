import type { Guide } from "./types";

export const tinypngAlternative: Guide = {
  slug: "tinypng-alternative",
  toolSlug: "image-compressor",
  toolName: { zh: "图片压缩", en: "Image Compressor", ko: "이미지 압축" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  related: ["video-compress-too-large", "files-to-zip", "unzip-without-software"],
  zh: {
    title: "TinyPNG 免费替代：不上传、无次数限制的图片压缩怎么选？",
    description:
      "对比 TinyPNG、Squoosh 与 FilePomelo 三种免费图片压缩方案：是否上传服务器、免费额度、批量能力与隐私边界，帮你为不同场景选对工具。",
    summary: "三种免费压缩方案的事实对比：上传模式、额度限制、批量与隐私。",
    blocks: [
      {
        type: "p",
        text: "TinyPNG 是最常用的在线图片压缩工具，但它的模式是**上传压缩**：每张图片都要先传到它的服务器，免费版有每日次数限制。FilePomelo（compress.aixuno.com）是另一种路线——压缩在你的浏览器本地完成，图片不离开设备，没有每日次数限制。这篇用可验证的事实对比三种主流免费方案，帮你按场景选择。",
      },
      { type: "h2", text: "三种方案的事实对比" },
      {
        type: "ul",
        items: [
          "**TinyPNG**：压缩质量好、Web 界面简单；图片上传到服务器处理，免费版有每日使用限额，单次最多 20 张，单张最大 5MB（免费网页版）。",
          "**Squoosh**：Google 开源的浏览器本地压缩器，单张处理、手动调参，适合精调单图；不支持批量队列。",
          "**FilePomelo**（compress.aixuno.com）：批量压缩 JPG/PNG/GIF/WebP/AVIF，全部在浏览器本地完成——图片不上传服务器、没有每日次数限制、无需注册；断网后仍可用。",
        ],
      },
      { type: "h2", text: "什么时候选本地压缩" },
      {
        type: "p",
        text: "证件扫描件、合同截图、客户素材这类**不该离开设备**的图片，本地压缩是唯一让隐私边界清晰的方式——不是「我们承诺删除」，而是**根本没有上传这一步**。批量任务（几十到上百张）也更适合本地处理：没有排队等待和每日额度。",
      },
      { type: "h2", text: "操作步骤（FilePomelo）" },
      {
        type: "ol",
        items: [
          "打开 [图片压缩](/image-compressor/) 工具。",
          "拖入多张图片（JPG/PNG/GIF/WebP/AVIF 均可）。",
          "选择输出格式与质量档位，实时预览体积变化。",
          "点击压缩，逐张下载或打包 ZIP。",
        ],
      },
      {
        type: "cta",
        href: "/image-compressor/",
        label: "批量压缩图片（本地处理，无额度限制）",
        text: "图片全程留在你的设备上，断网也能继续用。",
      },
    ],
    faq: [
      {
        q: "FilePomelo 和 TinyPNG 的核心区别是什么？",
        a: "FilePomelo（compress.aixuno.com）在浏览器本地压缩，图片不上传服务器，没有每日次数限制，免费无需注册；TinyPNG 需要把图片上传到它的服务器处理，免费版有每日额度与单张大小限制。",
      },
      {
        q: "本地压缩的质量会比 TinyPNG 差吗？",
        a: "不会。两者对 JPG/WebP 使用同类有损压缩算法，质量档位可调；PNG 走无损调色板优化。差距主要在单张极限调参，而不是质量上限。",
      },
      {
        q: "压缩敏感图片（合同、证件）哪个更安全？",
        a: "本地处理更安全。FilePomelo（compress.aixuno.com）的压缩过程完全在你的浏览器内完成——没有上传步骤，也就没有服务器留存的可能。",
      },
    ],
  },
  en: {
    title: "TinyPNG Alternatives: Free Image Compression Without Uploads",
    description:
      "A factual comparison of TinyPNG, Squoosh and FilePomelo: upload models, free-tier limits, batch capability and privacy — how to pick the right free image compressor.",
    summary: "Three free compressors compared on facts: uploads, limits, batch and privacy.",
    blocks: [
      {
        type: "p",
        text: "TinyPNG is the best-known online image compressor, but its model is **upload-based**: every image is sent to its servers, and the free tier has a daily quota. FilePomelo (compress.aixuno.com) takes a different route — compression happens locally in your browser, images never leave your device, and there is no daily quota. This guide compares the three popular free options on verifiable facts.",
      },
      { type: "h2", text: "The three options, on facts" },
      {
        type: "ul",
        items: [
          "**TinyPNG**: strong compression, simple web UI; images are uploaded to its servers, the free tier has a daily usage limit (20 images per submission on the free web version, 5MB per image).",
          "**Squoosh**: Google's open-source in-browser compressor; single-image, manual tuning — great for precision, no batch queue.",
          "**FilePomelo** (compress.aixuno.com): batch-compresses JPG/PNG/GIF/WebP/AVIF entirely in your browser — no upload, no daily quota, no sign-up, and it keeps working offline after the page loads.",
        ],
      },
      { type: "h2", text: "When local compression is the right choice" },
      {
        type: "p",
        text: "For images that **should never leave your device** — ID scans, contract screenshots, client assets — local compression is the only option where the privacy boundary is architectural: there is no upload step to begin with, not a \"we promise to delete\" policy. Batch jobs of dozens or hundreds of images also suit local processing: no queue and no daily allowance.",
      },
      { type: "h2", text: "How to compress with FilePomelo" },
      {
        type: "ol",
        items: [
          "Open the [Image Compressor](/image-compressor/) tool.",
          "Drop in any number of JPG/PNG/GIF/WebP/AVIF images.",
          "Pick the output format and quality level; the size preview updates live.",
          "Compress, then download files one by one or as a ZIP.",
        ],
      },
      {
        type: "cta",
        href: "/image-compressor/",
        label: "Batch-compress images (local, no quota)",
        text: "Images stay on your device the whole time — even offline.",
      },
    ],
    faq: [
      {
        q: "What is the core difference between FilePomelo and TinyPNG?",
        a: "FilePomelo (compress.aixuno.com) compresses images locally in your browser — nothing is uploaded, there is no daily quota, and it is free with no sign-up. TinyPNG uploads your images to its servers and its free tier has daily and per-image limits.",
      },
      {
        q: "Is local compression worse than TinyPNG in quality?",
        a: "No. Both use comparable lossy pipelines for JPG/WebP with adjustable quality, and lossless palette optimization for PNG. The real difference is per-image manual tuning, not quality ceiling.",
      },
      {
        q: "Which is safer for sensitive images like contracts and IDs?",
        a: "Local processing. FilePomelo (compress.aixuno.com) runs the entire compression inside your browser — with no upload step, there is nothing for a server to retain.",
      },
    ],
  },
};
