import {mkdirSync, readFileSync, writeFileSync, copyFileSync} from 'node:fs'
mkdirSync('dist', {recursive:true})
for (const file of ['style.css','main.js','favicon.svg','preview.jpg','0.webp','1.webp','2.webp','Inter_400Regular.ttf','Inter_700Bold.ttf','DMMono_400Regular.ttf','dm-mono-license.txt','inter-license.txt']) {
  copyFileSync(file, 'dist/'+file)
}
let html = readFileSync('index.html','utf8')
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
if (host) {
  const origin = new URL('https://'+host).origin
  html = html.replace('content="/preview.jpg"', 'content="'+origin+'/preview.jpg"')
    .replace('</head>', '<link rel="canonical" href="'+origin+'/"></head>')
}
writeFileSync('dist/index.html', html)
