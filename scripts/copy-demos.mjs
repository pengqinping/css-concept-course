import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const src = path.join(root, 'examples')
const dst = path.join(root, 'docs', 'public', 'examples')
const docsDir = path.join(root, 'docs')
const base = '/css-concept-course/'

// 旧课程 docs/course/* 已在「站点单源化」提交中删除；demo 的返回链接必须指向新路由。
const chapterMap = {
  '01-pipeline': '01-how-css-works',
  '02-selectors': '02-selectors',
  '03-cascade': '03-cascade-inheritance',
  '04-inheritance': '03-cascade-inheritance',
  '04-box-model': '04-box-model',
  '05-box-model': '04-box-model',
  '06-containing-block': '19-bfc-containing-block',
  '07-bfc': '19-bfc-containing-block',
  '08-stacking-context': '18-stacking-context',
  '09-typography': '07-typography',
  '10-color': '06-colors-backgrounds',
  '11-background-border': '06-colors-backgrounds',
  '12-display-overflow': '08-display-flow',
  '13-transform': '13-transform-transition',
  '14-animation': '14-animation',
  '15-flex': '10-flex',
  '16-grid': '11-grid',
  '17-container-query': '20-container-query',
  '18-units': '05-units',
  '19-responsive': '12-responsive',
  '20-forms': '24-forms',
  '21-tables': '25-tables-lists',
  '22-native-ui': '26-modern-platform',
  '23-architecture': '22-architecture',
  '24-accessibility': '23-accessibility',
  '25-rendering': '21-rendering-performance',
  '26-scope-nesting': '20-container-query',
  '27-modern-features': '26-modern-platform',
  '28-print': '27-print',
  '29-shapes-mix': '28-shapes-multicol',
  '30-component-boundary': '22-architecture',
}

function* walkFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walkFiles(full)
    else yield full
  }
}

// 构建前先核对：正文/图示里引用的每个 demo 源文件都必须存在。
const referenced = new Set()
for (const file of walkFiles(docsDir)) {
  if (!file.endsWith('.md') && !file.endsWith('.mts')) continue
  const text = fs.readFileSync(file, 'utf8')
  for (const m of text.matchAll(/examples\/([a-z0-9-]+\/[a-z0-9-]+\.html|[a-z0-9-]+\.html)/g)) {
    referenced.add(m[1])
  }
}
const missing = [...referenced].filter((rel) => !fs.existsSync(path.join(src, rel)))
if (missing.length) {
  throw new Error(`[copy-demos] 文档引用了不存在的 demo：\n  ${missing.join('\n  ')}`)
}

fs.rmSync(dst, { recursive: true, force: true })
fs.mkdirSync(dst, { recursive: true })

let count = 0
for (const file of walkFiles(src)) {
  if (!file.endsWith('.html')) continue
  const rel = path.relative(src, file)
  let html = fs.readFileSync(file, 'utf8')

  html = html.replace(
    /href="\.\.\/\.\.\/docs\/course\/([0-9]{2}-[a-z-]+)\.md"/g,
    (_, oldSlug) => {
      const newSlug = chapterMap[oldSlug]
      if (!newSlug) throw new Error(`[copy-demos] ${rel}: 旧章节 ${oldSlug} 缺少新路由映射`)
      return `href="${base}tutorial/${newSlug}"`
    },
  )
  html = html.replace(/href="\.\.\/docs\/README\.md"/g, `href="${base}tutorial/README"`)
  html = html.replace(
    /href="\.\.\/docs\/(?:07-reference\/27-additional-properties|GLOSSARY)\.md"/g,
    'href="https://github.com/pengqinping/css-concept-course/tree/main/docs"',
  )
  html = html.replace(
    /href="README\.md"/g,
    'href="https://github.com/pengqinping/css-concept-course/tree/main/examples"',
  )
  // demo 被 iframe 内嵌时，跳回教程/画廊必须换掉顶层页面，否则只在小窗里导航。
  html = html.replace(
    new RegExp(`<a\\b([^>]*)href="((?:\\.\\./)*index\\.html|${base}tutorial\\/[^"]+)"`, 'g'),
    (whole, attrs, href) => (/\btarget=/.test(attrs) ? whole : `<a${attrs}href="${href}" target="_top"`),
  )

  const out = path.join(dst, rel)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  count++
}

console.log(`copied ${count} html files -> ${dst}`)
console.log(`checked ${referenced.size} demo references from docs`)
