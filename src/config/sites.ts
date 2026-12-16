export type AixunoSiteId = "markdown" | "image" | "compress" | "pdf" | "bg" | "scan" | "idphoto" | "restore" | "watermark" | "devtools";

export type AixunoSite = {
  id: AixunoSiteId;
  href: string;
  label: Record<"zh" | "en" | "ja" | "ko" | "fr" | "de", string>;
};

/** Shared Aixuno network. Links always point at the root path of each site. */
export const AIXUNO_SITES: AixunoSite[] = [
  { id: "markdown", href: "https://md.aixuno.com/", label: { zh: "Markdown 转换", en: "Markdown", ja: "Markdown 変換", ko: "마크다운 변환", fr: "Convertisseur Markdown", de: "Markdown-Konverter" } },
  { id: "image", href: "https://image.aixuno.com/", label: { zh: "Pixkit 图片批量处理", en: "Pixkit Images", ja: "Pixkit 画像ツール", ko: "이미지 일괄 처리", fr: "Outils image Pixkit", de: "Pixkit Bild-Tools" } },
  { id: "compress", href: "https://compress.aixuno.com/", label: { zh: "文件压缩", en: "File Compression", ja: "ファイル圧縮", ko: "파일 압축", fr: "Compression de fichiers", de: "Dateikomprimierung" } },
  { id: "pdf", href: "https://pdf.aixuno.com/", label: { zh: "PDF 工具", en: "PDF Tools", ja: "PDF ツール", ko: "PDF 도구", fr: "Outils PDF", de: "PDF-Tools" } },
  { id: "bg", href: "https://bg.aixuno.com/", label: { zh: "AI 抠图", en: "AI Cutout", ja: "AI 背景除去", ko: "AI 배경 제거", fr: "Détourage IA", de: "KI-Freisteller" } },
  { id: "scan", href: "https://scan.aixuno.com/", label: { zh: "文档扫描", en: "Document Scan", ja: "書類スキャン", ko: "문서 스캔", fr: "Scan de documents", de: "Dokument-Scan" } },
  { id: "idphoto", href: "https://aixuno.com/", label: { zh: "证件照制作", en: "ID Photo Maker", ja: "証明写真", ko: "증명사진 제작", fr: "Photo d’identité", de: "ID-Foto" } },
  { id: "restore", href: "https://restore.aixuno.com/", label: { zh: "老照片修复", en: "Photo Restore", ja: "古い写真の修復", ko: "옛날사진 복원", fr: "Restauration photo", de: "Fotorestaurierung" } },
  { id: "watermark", href: "https://watermark.aixuno.com/", label: { zh: "视频去水印", en: "Watermark Remover", ja: "動画の透かし除去", ko: "영상 워터마크 제거", fr: "Suppression de filigrane", de: "Wasserzeichen-Entfernung" } },
  { id: "devtools", href: "https://devtools.aixuno.com/", label: { zh: "效率工具箱", en: "Devtools", ja: "効率ツールボックス", ko: "효율 도구상자", fr: "Utilitaires dev", de: "Dev-Werkzeuge" } },
];

export const CURRENT_SITE: AixunoSiteId = "compress";
