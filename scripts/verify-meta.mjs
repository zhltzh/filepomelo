// CI guard (source level): the strings that land in <meta name="description">
// must be 70+ chars and in their own locale. Catches the Bing "meta
// descriptions too short" regressions before build & deploy.
// Checked keys (white-list — only keys actually rendered into meta):
//   Meta.description, Tools.description, Tool.*Desc (UI step texts excluded),
//   Privacy.metaDescription, guide-article.tsx listDesc (GUIDE_UI order:
//   zh/en/ja/fr/de/ko). filepomelo is a 6-locale site.
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const CJK = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/
const HAN = /[\u4e00-\u9fff]/
const KANA = /[\u3040-\u30ff]/
const HANGUL = /[\uac00-\ud7af]/

let errors = 0
const bad = (msg) => { errors++; console.error(`META-GUARD ${msg}`) }
const check = (label, value, lang) => {
  if (typeof value !== 'string' || !value) return bad(`${label}: missing`)
  if (value.length < 70) bad(`${label}: ${value.length}ch < 70 "${value.slice(0, 24)}..."`)
  if (lang === 'zh' && !HAN.test(value)) bad(`${label}: no Chinese chars`)
  if (lang === 'en' && CJK.test(value)) bad(`${label}: CJK text in en string`)
  if (lang === 'ja' && !KANA.test(value) && !HAN.test(value)) bad(`${label}: no Japanese chars`)
  if (lang === 'ko' && !HANGUL.test(value)) bad(`${label}: no Hangul`)
}

for (const l of ['zh', 'en', 'ja', 'fr', 'de', 'ko']) {
  const j = JSON.parse(readFileSync(join(root, 'src', 'messages', `${l}.json`), 'utf8'))
  check(`${l}:Meta.description`, j.Meta?.description, l)
  check(`${l}:Tools.description`, j.Tools?.description, l)
  for (const [k, v] of Object.entries(j.Tool ?? {})) {
    if (/Desc$/.test(k) && !/step\dDesc/.test(k) && typeof v === 'string') check(`${l}:Tool.${k}`, v, l)
  }
  if (j.Privacy?.metaDescription) check(`${l}:Privacy.metaDescription`, j.Privacy.metaDescription, l)
}

const ga = readFileSync(join(root, 'src', 'components', 'guides', 'guide-article.tsx'), 'utf8')
const listDescs = [...ga.matchAll(/listDesc:\s*\n?\s*"([^"]*)"/g)].map((m) => m[1])
const order = ['zh', 'en', 'ja', 'fr', 'de', 'ko']
listDescs.forEach((d, i) => check(`guide-article listDesc(${order[i] ?? '?'})`, d, order[i]))

if (errors) { console.error(`FAILED: ${errors} violation(s)`); process.exit(1) }
console.log('OK: all meta source strings 70+ chars and language-correct')
