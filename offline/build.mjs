import {build} from 'vite'
import react from '@vitejs/plugin-react'
import {readFile, readdir, writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'

// Build only public pages. The auth client and server must not run from file://.
const bundles = await build({
  configFile:false,
  publicDir:false,
  plugins:[react()],
  resolve:{alias:{'../account':resolve('offline/account.tsx')}},
  define:{'process.env.NODE_ENV':'"production"'},
  build:{
    write:false,
    cssCodeSplit:false,
    lib:{entry:'offline/main.tsx',name:'BelajarElektro',fileName:'app',cssFileName:'app',formats:['iife']},
  },
})
const output = [bundles].flat().flatMap(bundle=>bundle.output)
let js = output.find(file=>file.type==='chunk').code
const css = output.filter(file=>file.fileName.endsWith('.css')).map(file=>file.source).join('\n')
const trainers = await readdir('public/trainers')
const assets=['belajar-elektro.svg','panel-surya.jpg',...trainers.map(name=>`trainers/${name}`)]
for(const path of assets){
  const mime = path.endsWith('.svg')?'image/svg+xml':'image/jpeg'
  const bytes = await readFile(`public/${path}`)
  js = js.replaceAll(`/${path}`,`data:${mime};base64,${bytes.toString('base64')}`)
}
const html=`<!doctype html><html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Belajar Elektro Indonesia</title><style>${css}</style></head>
<body><div id="app"></div><script>${js.replace(/<\/script/gi,'<\\/script')}</script></body></html>`
await writeFile('Belajar-Elektro.html',html)
console.log('Siap dibuka: Belajar-Elektro.html')
