import { readFile, stat } from 'node:fs/promises'
import { Readable } from 'node:stream'
import path from 'node:path'
import { neonAuth } from '../../scripts/neon-auth.mjs'

const root = path.resolve(process.cwd(),'_site')
const authenticate = neonAuth()

function headersObject(headers) {
  const result = {}
  for (const [key,value] of Object.entries(headers)) {
    if (value !== undefined && value !== null) result[key] = value
  }
  return result
}

async function staticResponse(req,res) {
  const pathname = decodeURIComponent(req.url.split('?')[0])
  const file = path.resolve(root,'.'+pathname)
  if (!file.startsWith(root+path.sep) && file!==root) {
    res.statusCode=404
    res.end('Not found.')
    return
  }
  let target=file
  try {
    if ((await stat(target)).isDirectory()) target=path.join(target,'index.html')
  } catch {
    if (pathname.endsWith('/')) target=path.join(target,'index.html')
  }
  try {
    const body=await readFile(target)
    const type=({
      '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8',
      '.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8',
      '.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp',
      '.woff2':'font/woff2','.ico':'image/x-icon','.xml':'application/xml; charset=utf-8',
      '.txt':'text/plain; charset=utf-8','.md':'text/markdown; charset=utf-8'
    })[path.extname(target)] || 'application/octet-stream'
    res.setHeader('Content-Type',type)
    res.setHeader('Content-Length',String(body.length))
    res.statusCode=200
    res.end(req.method==='HEAD'?undefined:body)
  } catch {
    res.statusCode=404
    res.end('Not found.')
  }
}

export default async function handler(request,context) {
  const url=new URL(request.url)
  const prefix='/.netlify/functions/wiki'
  const pathname=url.pathname.startsWith(prefix)
    ? url.pathname.slice(prefix.length) || '/'
    : url.pathname
  const headers=Object.fromEntries(request.headers)
  const req={
    method:request.method,
    url:pathname+url.search,
    headers,
    async *[Symbol.asyncIterator]() {
      if (!request.body) return
      const reader=request.body.getReader()
      try {
        while (true) {
          const {done,value}=await reader.read()
          if (done) return
          yield Buffer.from(value)
        }
      } finally { reader.releaseLock() }
    }
  }
  const responseHeaders={}
  const res={
    statusCode:200,
    setHeader(key,value){responseHeaders[key]=value},
    end(body){
      this.body=body
      this.ended=true
    }
  }
  let passed=false
  const next=async()=>{
    passed=true
    await staticResponse(req,res)
  }
  await authenticate(req,res,next)
  if (!res.ended && !passed) res.end('')
  return new Response(res.body,{status:res.statusCode,headers:headersObject(responseHeaders)})
}
