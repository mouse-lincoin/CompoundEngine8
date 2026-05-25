import { readFileSync, writeFileSync } from 'node:fs'

const base = '/CompoundEngine8'
const files = ['dist/index.html', 'dist/404.html']

for (const file of files) {
  let html = readFileSync(file, 'utf8')
  html = html
    .replaceAll('src="/assets/', `src="${base}/assets/`)
    .replaceAll('href="/assets/', `href="${base}/assets/`)
    .replaceAll('href="/favicon', `href="${base}/favicon`)
  writeFileSync(file, html)
}
