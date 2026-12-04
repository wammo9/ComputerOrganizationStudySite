import { createReadStream } from 'node:fs'
import { readdir, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const address = '127.0.0.1'
const port = Number(process.env.PORT ?? 4173)
const root = fileURLToPath(new URL('.', import.meta.url))
const slides = resolve(process.env.SLIDES_DIR || join(homedir(), 'Desktop', 'Org_Slides'))
const staticFiles = new Set([
  'index.html', 'style.css', 'app.js', 'views.js', 'icons.js', 'store.js',
  'materials.js', 'early.js', 'memory.js', 'late.js',
  'assets/twilight-pond.jpg', 'assets/pond-background.jpg', 'assets/pond-eyes-closed.jpg', 'assets/pond-chew-open.jpg', 'assets/pond-chew-closed.jpg',
  'assets/CutiePatootie.ttf', 'assets/Pangolin-Regular.ttf',
])
const types = {
  html: 'text/html; charset=UTF-8', css: 'text/css; charset=UTF-8',
  js: 'text/javascript; charset=UTF-8', jpg: 'image/jpeg', pdf: 'application/pdf',
  ttf: 'font/ttf',
}

async function listSlides() {
  const entries = await readdir(slides, { withFileTypes: true }).catch(error => {
    if (error.code === 'ENOENT' || error.code === 'EACCES' || error.code === 'EPERM') return []
    throw error
  })
  return entries.filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf')).map(entry => {
    const file = entry.name
    const match = /^ECEN\s?3593-(\d{2})/.exec(file)
    const quiz = file.includes('Quiz 3_soln')
    const cpu = file.includes('CPUComponents')
    if (!match && !quiz && !cpu) return null
    const lecture = match ? Number(match[1]) : null
    const label = match
      ? 'Lecture ' + match[1] + ' · ' + file.slice(match[0].length).replace(/^[^a-z]+/i,'').replace(/(?: \(\d+\))?\.pdf$/i,'')
      : quiz ? 'Quiz 3 solution · Pipeline hazards' : 'CPU components in-class assignment'
    return { file, label, lecture, related: quiz ? 'hazards' : cpu ? 'datapath' : null }
  }).filter(Boolean).sort((a,b) => (a.lecture ?? 99) - (b.lecture ?? 99) || a.file.localeCompare(b.file))
}

async function sendFile(request,response,path) {
  const info = await stat(path)
  if (!info.isFile()) {
    response.writeHead(404).end('File unavailable')
    return
  }
  response.writeHead(200, {
    'Content-Type': types[path.split('.').at(-1).toLowerCase()],
    'Content-Length': info.size,
    'X-Content-Type-Options': 'nosniff',
  })
  if (request.method === 'HEAD') response.end()
  else {
    const stream = createReadStream(path)
    response.once('close', () => stream.destroy())
    stream.once('error', () => response.destroy())
    stream.pipe(response)
  }
}

createServer(async (request,response) => {
  if (!['GET','HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }
  try {
    const path = decodeURIComponent(new URL(request.url,'http://localhost').pathname).slice(1) || 'index.html'
    if (path === 'materials.json') {
      const index = JSON.stringify(await listSlides())
      response.writeHead(200, { 'Content-Type':'application/json; charset=UTF-8' }).end(request.method === 'HEAD' ? undefined : index)
      return
    }
    if (path.startsWith('slides/')) {
      const file = path.slice('slides/'.length)
      if ((await listSlides()).some(entry => entry.file === file)) {
        await sendFile(request,response,join(slides,file))
        return
      }
    } else if (staticFiles.has(path)) {
      await sendFile(request,response,join(root,path))
      return
    }
    response.writeHead(404).end('Page unavailable')
  } catch (error) {
    const status = error instanceof URIError ? 400 : error.code === 'ENOENT' ? 404 : 500
    response.writeHead(status).end('Could not open the requested file')
  }
}).listen(port,address,() => {
  console.log('Frog Pond is available at http://' + address + ':' + port)
})
