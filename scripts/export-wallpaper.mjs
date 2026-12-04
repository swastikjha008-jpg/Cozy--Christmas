import { mkdir, readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const output = new URL('../wallpaper/', import.meta.url)
const read = (path, encoding) => readFile(new URL(path, dist), encoding)
let html = await read('index.html', 'utf8')

const script = html.match(/<script type="module"[^>]* src="([^"]+)"[^>]*><\/script>/)
const stylesheet = html.match(/<link rel="stylesheet"[^>]* href="([^"]+)"[^>]*>/)
if (!script || !stylesheet) throw new Error('Expected a Vite script and stylesheet in dist/index.html.')

const [js, css] = await Promise.all([read(script[1], 'utf8'), read(stylesheet[1], 'utf8')])
html = html
  .replace(script[0], () => `<script type="module">${js.replaceAll('</script', '<\\/script')}</script>`)
  .replace(stylesheet[0], () => `<style>${css}</style>`)
  .replace(/<link rel="preload"[^>]*>/, '')

for (const [path, mime] of [
  ['assets/reference-scene.webp', 'image/webp'],
  ['assets/santa-sprites.png', 'image/png'],
  ['assets/tree-occlusion.png', 'image/png'],
]) {
  const encoded = await read(path, 'base64')
  html = html.replace(`./${path}`, () => `data:${mime};base64,${encoded}`)
}

await mkdir(output, { recursive: true })
await writeFile(new URL('index.html', output), html)
console.log('Created wallpaper/index.html')
