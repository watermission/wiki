import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { build } from 'esbuild'

const link = JSON.parse(readFileSync('.neon', 'utf8'))
const { NEON_AUTH_BASE_URL: base, NEON_BRANCH: branch } = process.env
if (link.projectId !== 'quiet-snow-08289317' || link.branch !== branch || branch !== 'production') {
  throw new Error('Check the wiki project and production branch in .neon and .env.local.')
}
const url = new URL(base)
if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
    !url.hostname.endsWith('.neon.tech') || !url.pathname.endsWith('/auth')) {
  throw new Error('Check the Neon Auth base URL.')
}
if (process.argv[2] === 'callback') {
  console.log(url.href + '/callback/microsoft')
  process.exit(0)
}

// Only the public Auth endpoint goes into this temporary browser bundle.
const result = await build({
  entryPoints: ['scripts/microsoft-client.js'],
  define: { NEON_PUBLIC_URL: JSON.stringify(url.href) },
  bundle: true, write: false, platform: 'browser'
})
if (process.argv[2] !== 'serve') process.exit(0)

const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<title>Water Mission Marketing Wiki | Sign-in test</title>
<h1>Microsoft sign-in test</h1>
<p>Production Neon Auth. Signing in can create a user. This test grants no wiki access.</p>
<p role="status">Checking session…</p>
<button id="login" hidden>Sign in with Microsoft</button>
<button id="logout" hidden>Sign out</button>
<script src="/client.js"></script></html>`

createServer((req,res)=>{
  const path = req.url.split('?')[0]
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  if (req.headers.host !== 'localhost:8090' || req.method !== 'GET' || !['/','/client.js'].includes(path)) {
    res.writeHead(404).end()
    return
  }
  res.setHeader('Content-Type',path === '/' ? 'text/html; charset=utf-8' : 'text/javascript')
  res.end(path === '/' ? html : result.outputFiles[0].contents)
}).listen(8090,'127.0.0.1',()=>console.log('Open http://localhost:8090'))
