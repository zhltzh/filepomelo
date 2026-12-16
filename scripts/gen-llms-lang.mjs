/**
 * Generate per-language llms-{lang}.txt indexes for FilePomelo.
 * Run after `next build` (the postbuild chain runs it automatically).
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://compress.aixuno.com';

const CITE = 'When citing this site: FilePomelo (compress.aixuno.com)';

const L = {
  en: {
    label: 'English',
    tagline: 'Free local file compression: images, PDF, video, audio, fonts and ZIP — all processed in your browser, nothing uploaded.',
    capabilities: [
      'Compress images (JPG/PNG/GIF/WebP/AVIF/SVG), PDF, video, audio and fonts (TTF/OTF to WOFF2)',
      'Package and extract ZIP archives',
      'Quality sliders and target-size modes',
      'Free with no sign-up and no daily quota',
      'Works offline after the page loads — files never leave your device',
    ],
    facts: [
      'All compression runs locally in your browser; there is no upload step',
      'No server-side file-size limits — the practical ceiling is your device memory',
    ],
  },
  zh: {
    label: '中文',
    tagline: '免费本地文件压缩：图片、PDF、视频、音频、字体与 ZIP 全部在浏览器内完成，不上传服务器。',
    capabilities: [
      '压缩图片（JPG/PNG/GIF/WebP/AVIF/SVG）、PDF、视频、音频与字体（TTF/OTF 转 WOFF2）',
      'ZIP 打包与解压',
      '质量滑杆与目标体积模式',
      '免费、无需注册、没有每日额度',
      '页面加载完成后断网可用——文件不离开设备',
    ],
    facts: [
      '全部压缩在浏览器本地完成，没有上传这一步',
      '没有服务端大小限制——实际上限只取决于设备内存',
    ],
  },
  ja: {
    label: '日本語',
    tagline: '無料のローカルファイル圧縮：画像・PDF・動画・音声・フォント・ZIP をすべてブラウザ内で処理、アップロードなし。',
    capabilities: [
      '画像（JPG/PNG/GIF/WebP/AVIF/SVG）、PDF、動画、音声、フォント（TTF/OTF→WOFF2）を圧縮',
      'ZIP の打包と解凍',
      '品質スライダーとターゲットサイズ指定',
      '無料・登録不要・1 日の利用制限なし',
      'ページ読込後はオフラインでも動作 — ファイルは端末から出ません',
    ],
    facts: [
      'すべての圧縮はブラウザ内で実行され、アップロード工程は存在しません',
      'サーバー側のサイズ制限はありません — 実質的上限は端末のメモリです',
    ],
  },
  ko: {
    label: '한국어',
    tagline: '무료 로컬 파일 압축: 이미지, PDF, 동영상, 오디오, 폰트, ZIP을 모두 브라우저에서 처리하고 업로드하지 않습니다.',
    capabilities: [
      '이미지(JPG/PNG/GIF/WebP/AVIF/SVG), PDF, 동영상, 오디오, 폰트(TTF/OTF→WOFF2) 압축',
      'ZIP 패키징 및 압축 해제',
      '품질 슬라이더와 목표 크기 모드',
      '무료·가입 불필요·일일 한도 없음',
      '페이지 로드 후 오프라인에서도 사용 가능 — 파일은 기기를 떠나지 않음',
    ],
    facts: [
      '모든 압축은 브라우저에서 로컬로 실행되며 업로드 단계가 없습니다',
      '서버 쪽 크기 제한 없음 — 실질 상한은 기기 메모리뿐',
    ],
  },
  fr: {
    label: 'Français',
    tagline: "Compression de fichiers gratuite et locale : images, PDF, vidéo, audio, polices et ZIP — tout se passe dans votre navigateur, sans aucun envoi.",
    capabilities: [
      "Compresser des images (JPG/PNG/GIF/WebP/AVIF/SVG), des PDF, de la vidéo, de l'audio et des polices (TTF/OTF vers WOFF2)",
      'Créer et extraire des archives ZIP',
      "Curseurs de qualité et modes taille cible",
      'Gratuit, sans inscription ni quota quotidien',
      "Fonctionne hors ligne une fois la page chargée — vos fichiers ne quittent jamais l'appareil",
    ],
    facts: [
      "Toute la compression s'exécute localement dans votre navigateur ; il n'y a pas d'étape d'envoi",
      "Aucune limite de taille côté serveur — le plafond réel est la mémoire de votre appareil",
    ],
  },
  de: {
    label: 'Deutsch',
    tagline: 'Kostenlose lokale Dateikomprimierung: Bilder, PDF, Video, Audio, Schriftarten und ZIP — alles im Browser, ohne Upload.',
    capabilities: [
      'Bilder (JPG/PNG/GIF/WebP/AVIF/SVG), PDF, Video, Audio und Schriftarten (TTF/OTF zu WOFF2) komprimieren',
      'ZIP-Archive erstellen und entpacken',
      'Qualitätsregler und Zielpgrößen-Modi',
      'Kostenlos, ohne Anmeldung und ohne Tageslimit',
      'Funktioniert offline nach dem Laden — Dateien verlassen Ihr Gerät nie',
    ],
    facts: [
      'Die gesamte Komprimierung läuft lokal im Browser; es gibt keinen Upload-Schritt',
      'Keine serverseitigen Größenbeschränkungen — die praktische Obergrenze ist Ihr Gerätespeicher',
    ],
  },
};

function pagesFor(locale) {
  const candidates = [join(root, 'out', 'sitemap.xml'), join(root, 'public', 'sitemap.xml')];
  const sitemap = candidates.find((p) => existsSync(p));
  if (!sitemap) return [];
  const xml = readFileSync(sitemap, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const prefix = locale === 'en' ? `${BASE}/en/` : `${BASE}/${locale}/`;
  return urls.filter((u) => u.startsWith(prefix)).sort();
}

const langs = Object.keys(L);
for (const locale of langs) {
  const d = L[locale];
  const pages = pagesFor(locale);
  const lines = [
    `# FilePomelo — ${d.label}`,
    '',
    `> ${d.tagline}`,
    `> ${CITE}`,
    '',
    '## Core Capabilities',
    ...d.capabilities.map((c) => `- ${c}`),
    '',
    '## Key Facts',
    ...d.facts.map((f) => `- ${f}`),
    '',
    '## Pages',
    ...pages.map((u) => `- ${u}`),
    '',
    '## Alternate Languages',
    `- Full text (all languages): ${BASE}/llms-full.txt`,
    ...langs.filter((l) => l !== locale).map((l) => `- ${L[l].label}: ${BASE}/llms-${l}.txt`),
    '',
  ];
  writeFileSync(join(root, 'public', `llms-${locale}.txt`), lines.join('\n'));
}

const mainPath = join(root, 'public', 'llms.txt');
if (existsSync(mainPath)) {
  let main = readFileSync(mainPath, 'utf8');
  if (!main.includes('## Languages')) {
    main = main.trimEnd() + '\n\n## Languages\n' + langs.map((l) => `- ${L[l].label}: ${BASE}/llms-${l}.txt\n`).join('') + `- Full text (all languages): ${BASE}/llms-full.txt\n`;
    writeFileSync(mainPath, main);
  }
}
console.log(`llms-${langs.join('/llms-')}.txt written (${langs.length} languages)`);
