import { createServer } from 'node:http'
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { setTimeout as wait } from 'node:timers/promises'
import { createInterface } from 'node:readline'
import send from 'send'
import { neonAuth } from './neon-auth.mjs'
import { check, isMcpCommand, localSite } from './check-mcp.mjs'

const project = 'quiet-snow-08289317'
const target = ['--project-id',project,'--branch','mcp']
const quickHost = /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/
const ngrokHost = /^https:\/\/[a-z0-9-]+\.ngrok-free\.(?:app|dev)$/
export function ngrokOrigin(line) {
  let event
  try { event = JSON.parse(line) } catch { return }
  if (event?.msg==='started tunnel' && typeof event.url==='string' && ngrokHost.test(event.url)) return event.url
}

export async function diagnoseDns(host, request=fetch) {
  try {
    const response = await request('https://cloudflare-dns.com/dns-query?name='+encodeURIComponent(host)+'&type=A',{
      headers:{accept:'application/dns-json'},redirect:'error',signal:AbortSignal.timeout(5000)
    })
    if (response.ok) {
      const data = await response.json()
      if (data.Status===3) return 'Cloudflare public DNS also reports NXDOMAIN. The hostname may still be propagating.'
      if (data.Status===0 && data.Answer?.some(record=>record.type===1)) {
        return 'Cloudflare public DNS resolves this host. Check your local DNS, VPN or network filtering with your administrator.'
      }
    }
  } catch { /* The diagnostic is optional. Keep testing HTTPS normally. */ }
  return 'Public DNS comparison unavailable.'
}

// Startup logs may also mention the Quick Tunnel registration API.
export function tunnelOrigin(line) {
  const match = line.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com(?=\s|\/|$)/i)
  const origin = match?.[0].toLowerCase()
  if (origin && origin !== 'https://api.trycloudflare.com') return origin
}

export async function waitForTunnel(origin, stopped, {
  diagnose=diagnoseDns, probe=check, sleep=wait, now=Date.now, log=console.log, timeout=180000
}={}) {
  const start = now()
  let lastNotice = -Infinity
  let compared = false
  let previous
  while (true) {
    try {
      await probe(origin,{discovery:false,signal:AbortSignal.timeout(10000)})
      return
    } catch (error) {
      const code = error.cause?.code ?? error.code
      const host = new URL(origin).hostname
      const dns = ['ENOTFOUND','EAI_AGAIN'].includes(code)
      const reason = dns ? 'DNS lookup failed for '+host+' ('+code+')'
        : error.cause?.code || error.message
      const elapsed = now()-start
      if (dns && !compared && elapsed>=15000 && quickHost.test(origin)) {
        compared = true
        log(await diagnose(host))
      }
      if (elapsed >= timeout) {
        throw Error(reason+'. '+(dns
          ? 'Check your network or VPN DNS settings. Neon settings were not changed.'
          : 'Tunnel HTTPS did not become ready. Neon settings were not changed.'))
      }
      if (reason!==previous || elapsed-lastNotice>=15000) {
        log(reason+' — retrying this tunnel for up to '+Math.ceil((timeout-elapsed)/1000)+'s.')
        lastNotice = elapsed
        previous = reason
      }
      if (await Promise.race([stopped.then(()=>true),sleep(3000).then(()=>false)])) return
    }
  }
}

const routes = new Set([
  '/mcp','/.well-known/oauth-protected-resource','/.well-known/oauth-protected-resource/mcp',
  '/oauth/config','/oauth/login/','/oauth/consent/','/css/app.css','/js/oauth.js',
  '/favicon.svg','/apple-touch-icon.png','/logo.svg',
  ...['book','medium','bold','book-italic','bold-italic'].map(name=>'/fonts/gotham-'+name+'.woff2')
])

// Use a separate listener. Do not forward wiki pages, edits, exports or cookies.
export function gateway(authenticate) {
  return (req,res)=>{
    const path = req.url.split('?')[0]
    res.setHeader('Cache-Control','private, no-store')
    if (!routes.has(path)) {
      res.writeHead(401).end()
      return
    }
    if (path!=='/mcp' && !['GET','HEAD'].includes(req.method)) {
      res.writeHead(405).end()
      return
    }
    delete req.headers.cookie
    return authenticate(req,res,()=>{
      send(req,path,{root:'_site',dotfiles:'deny',cacheControl:false})
        .on('error',()=>res.writeHead(404).end()).pipe(res)
    })
  }
}

function neon(...args) {
  return execFileSync('neon',['neon-auth',...args,...target,'--output','json'],
    {encoding:'utf8',timeout:30000,stdio:['ignore','pipe','inherit']})
}
const config = ()=>JSON.parse(neon('config','oauth-server','get'))
const trusted = origin=>JSON.parse(neon('domain','list')).some(entry=>(entry.domain??entry)===origin)
function configure(origin) {
  neon('config','oauth-server','update','--enabled','--login-page',origin+'/oauth/login/',
    '--consent-page',origin+'/oauth/consent/','--mcp-resource',origin+'/mcp','--mcp-client-id-metadata-documents')
}
function restore(origin) {
  if (!quickHost.test(origin) && !ngrokHost.test(origin)) throw Error('Expected a Cloudflare or ngrok free tunnel origin.')
  try {
    if (config().mcp?.resource===origin+'/mcp') configure(localSite)
  } finally {
    if (trusted(origin)) neon('domain','delete',origin)
  }
  console.log('Temporary OAuth configuration removed.')
}

async function run() {
  const link = JSON.parse(readFileSync('.neon','utf8'))
  const env = parseEnv(readFileSync('.env.local','utf8'))
  if (link.projectId!==project || link.branch!=='mcp' || env.NEON_BRANCH!=='mcp' || !env.NEON_AUTH_BASE_URL) {
    throw Error('Check out the wiki mcp branch first.')
  }
  if (process.argv[2]==='--restore') return restore(process.argv[3])
  const serverConfig = config()
  if (!serverConfig.enabled || serverConfig.mcp?.resource!==localSite+'/mcp' ||
      serverConfig.login_page!==localSite+'/oauth/login/' || serverConfig.consent_page!==localSite+'/oauth/consent/' ||
      !serverConfig.mcp.client_id_metadata_documents) {
    throw Error('Expected the localhost OAuth configuration on mcp. Check the current settings before switching.')
  }

  let handler = (_,res)=>res.writeHead(503).end()
  const server = createServer((req,res)=>handler(req,res))
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const local = 'http://127.0.0.1:'+server.address().port
  const ngrok = process.argv[2]==='--ngrok'
  const provider = ngrok ? 'ngrok' : 'Cloudflare'
  const args = ngrok ? ['http',local,'--log=stdout','--log-format=json','--inspect=false']
    : ['tunnel','--no-autoupdate','--url',local]
  const tunnel = spawn(ngrok ? 'ngrok' : 'cloudflared',args,{
    detached:true,stdio:['ignore','pipe','pipe']
  })
  let origin,cleanup=false,stopping=false,timer
  const stopped = new Promise(resolve=>{
    const stop = ()=>{ stopping=true; resolve() }
    process.once('SIGINT',stop)
    process.once('SIGTERM',stop)
    tunnel.once('error',stop)
    tunnel.once('exit',stop)
  })
  try {
    const hostname = new Promise((resolve,reject)=>{
      timer = setTimeout(()=>reject(Error(provider+' did not return a URL within 45 seconds.')),45000)
      for (const input of [tunnel.stdout,tunnel.stderr]) {
        createInterface({input}).on('line',line=>{
          const url = ngrok ? ngrokOrigin(line) : tunnelOrigin(line)
          if (url) resolve(url)
          else if (ngrok) {
            const code = line.match(/ERR_NGROK_\d+/)?.[0]
            if (code) console.error(code)
          }
          else if (line.includes('Registered tunnel connection')) console.log('Cloudflare connection established.')
          else if (!cleanup && !stopping && line.includes(' ERR ')) console.error(line)
        })
      }
    })
    origin = await Promise.race([hostname,stopped])
    clearTimeout(timer)
    if (!origin) throw Error(provider+' stopped before providing a URL.'+(ngrok ? ' Check your ngrok account, authtoken and free domain availability.' : ''))
    handler = gateway(neonAuth({site:origin,base:env.NEON_AUTH_BASE_URL,database:env.DATABASE_URL}))
    console.log('Waiting for '+provider+' HTTPS at '+origin)
    await waitForTunnel(origin,stopped)
    if (stopping) return
    if (trusted(origin)) throw Error('The temporary hostname was already trusted. Start a fresh tunnel.')
    cleanup=true
    console.log('Recovery command if interrupted: npm run mcp:restore -- '+origin)
    neon('domain','add',origin)
    configure(origin)
    await check(origin)
    const active = config()
    if (active.mcp?.resource!==origin+'/mcp' || active.login_page!==origin+'/oauth/login/' ||
        active.consent_page!==origin+'/oauth/consent/' || !trusted(origin)) {
      throw Error('Neon did not confirm the temporary OAuth settings.')
    }
    if (stopping) return
    console.log('ChatGPT Server URL: '+origin+'/mcp')
    console.log('Choose OAuth with scopes openid email. Press Ctrl+C here when finished.')
    await stopped
    if (tunnel.exitCode!==null) throw Error(provider+' disconnected.')
  } finally {
    stopping = true
    clearTimeout(timer)
    handler = (_,res)=>res.writeHead(503).end()
    try {
      if (cleanup) restore(origin)
    } finally {
      tunnel.kill('SIGTERM')
      server.close()
      server.closeAllConnections()
    }
  }
}

if (isMcpCommand(import.meta)) run().catch(error=>{
  console.error(error.cause?.message || error.message)
  process.exitCode=1
})
