// Post-build: fix <html lang> in statically exported pages.
// Next.js root layout has a single <html lang="en">, so per-locale pages
// under out/zh, out/ja, out/ko need their correct language attribute.
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', 'out')
const LANGS = { zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', fr: 'fr-FR', de: 'de-DE' }
let fixed = 0

function walk(dir, fn) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, fn)
    else if (e.name.endsWith('.html')) fn(p)
  }
}

for (const [dir, lang] of Object.entries(LANGS)) {
  const target = path.join(ROOT, dir)
  if (!fs.existsSync(target)) continue
  walk(target, (file) => {
    let c = fs.readFileSync(file, 'utf8')
    if (c.includes('<html lang="en"')) {
      c = c.replace('<html lang="en"', `<html lang="${lang}"`)
      fs.writeFileSync(file, c)
      fixed++
    }
  })
}

console.log(`fix-lang: ${fixed} pages updated`)
