import { execFile, execFileSync } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { once } from 'node:events'
import { check, isMcpCommand } from './check-mcp.mjs'

const resource = 'http://localhost:8080/mcp'
const redirect = 'http://127.0.0.1:8091/callback'
const project = 'quiet-snow-08289317'
const clientName = 'Marketing Wiki local MCP test'
const random = () => randomBytes(32).toString('base64url')

function clientId() {
  const cli = (command,...args) => {
    const raw = execFileSync('neon',['neon-auth','oauth-client',command,
      '--project-id',project,'--branch','mcp','--output','json',...args],
      {encoding:'utf8',stdio:['ignore','pipe','inherit']})
    return JSON.parse(raw)
  }
  const list = cli('list')
  const clients = Array.isArray(list) ? list : list.clients ?? list.oauth_clients
  if (!Array.isArray(clients)) throw Error('Could not read OAuth client list.')
  let client = clients.find(c=>(c.name ?? c.client_name)===clientName)
  if (!client) {
    console.log('Registering a public OAuth test client on mcp.')
    const created = cli('create','--name',clientName,'--type','public','--redirect-uris',redirect,'--resources',resource)
    client = created.client ?? created.oauth_client ?? created
  }
  if (client.type!=='public' || !client.client_id || !client.redirect_uris?.includes(redirect) ||
      !client.resources?.includes(resource) || client.disabled || client.skip_consent) {
    throw Error('Check the local test client ID, resource, consent and callback in Neon.')
  }
  return client.client_id
}

async function authorize(provider,id) {
  const state = random()
  const verifier = random()
  const url = new URL(provider.authorization_endpoint)
  const params = {client_id:id,redirect_uri:redirect,resource}
  url.search = new URLSearchParams({...params,state,response_type:'code',scope:'openid email',
    prompt:'consent',code_challenge_method:'S256',
    code_challenge:createHash('sha256').update(verifier).digest('base64url')})
  const server = createServer()
  server.listen(8091,'127.0.0.1')
  await once(server,'listening')
  let timer
  try {
    const code = await new Promise((resolve,reject)=>{
      timer = setTimeout(()=>reject(Error('Login timed out.')),300000)
      server.on('request',(req,res)=>{
        const callback = new URL(req.url,redirect)
        res.setHeader('Cache-Control','no-store')
        res.setHeader('Referrer-Policy','no-referrer')
        if (req.method!=='GET' || req.headers.host!=='127.0.0.1:8091' ||
            callback.pathname!=='/callback' || callback.searchParams.get('state')!==state) {
          res.writeHead(400).end('Unexpected callback.')
          return
        }
        const code = callback.searchParams.get('code')
        res.end('Return to the terminal for the wiki test results. You can close this tab.')
        if (code && !callback.searchParams.has('error')) resolve(code)
        else reject(Error('Authorization declined or unsuccessful.'))
      })
      console.log('Complete sign-in and consent in the browser within five minutes.')
      execFile('xdg-open',[url.href],err=>{
        if (err) console.log('Open this local test authorization URL privately:',url.href)
      })
    })
    const response = await fetch(provider.token_endpoint,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),
      body:new URLSearchParams({...params,code,grant_type:'authorization_code',code_verifier:verifier})
    })
    if (!response.ok) throw Error('Token exchange failed (HTTP '+response.status+').')
    const {access_token} = await response.json()
    if (!access_token) throw Error('No access token returned.')
    console.log('PASS  OAuth authorization and token exchange')
    return access_token
  } finally {
    clearTimeout(timer)
    server.close()
  }
}

export async function tryTools(token,request=fetch,query='brand guidelines') {
  let id = 0
  let version = '2025-06-18'
  async function call(method,params={},notification=false) {
    const response = await request(resource,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',
        Accept:'application/json, text/event-stream','MCP-Protocol-Version':version},
      body:JSON.stringify({jsonrpc:'2.0',method,params,...notification?{}:{id:++id}})
    })
    if (!response.ok) throw Error(method+' failed (HTTP '+response.status+').')
    if (notification) return
    const {result,error} = await response.json()
    if (error || !result || result.isError) throw Error(method+' returned an MCP error.')
    return result
  }
  const info = await call('initialize',{protocolVersion:version,capabilities:{},clientInfo:{name:'wiki-test',version:'1.0'}})
  version = info.protocolVersion
  await call('notifications/initialized',{},true)
  const {tools} = await call('tools/list')
  if (tools.length!==4 || !tools.every(t=>t.annotations.readOnlyHint)) throw Error('Unexpected tool list.')
  console.log('PASS  Read-only MCP tools available')
  const tool = async (name,args)=>JSON.parse((await call('tools/call',{name,arguments:args})).content[0].text)
  const {results} = await tool('search',{query})
  if (!results?.length) throw Error('No matches. Retry with a current article title.')
  console.log('PASS  Search found',results.length,'article(s)')
  const article = await tool('fetch',{id:results[0].id})
  if (article.id!==results[0].id || !article.text) throw Error('Missing or incorrect article.')
  console.log('PASS  Retrieved the matching article ('+article.text.length+' characters)')
  const siteResults = await tool('site_search',{query:'Water Mission Guide'})
  if (!siteResults.results?.some(item=>item.domain==='brand.watermission.org')) throw Error('Public brand guide search returned no results.')
  const brandPage = await tool('site_fetch',{id:siteResults.results.find(item=>item.domain==='brand.watermission.org').id})
  if (!brandPage.text || brandPage.domain!=='brand.watermission.org') throw Error('Could not retrieve public brand guide page.')
  console.log('PASS  Public brand guide search and fetch succeeded')
}

async function main() {
  const link = JSON.parse(readFileSync('.neon','utf8'))
  if (link.branch!=='mcp' || link.projectId!==project) throw Error('Expected the wiki mcp branch.')
  const provider = await check()
  for (const endpoint of [provider.authorization_endpoint,provider.token_endpoint]) {
    if (!endpoint.startsWith(provider.issuer+'/') || !endpoint.startsWith('https://')) throw Error('Unexpected OAuth endpoint.')
  }
  await tryTools(await authorize(provider,clientId()),fetch,process.argv[2])
}

if (isMcpCommand(import.meta)) main().catch(error=>{
  console.error(error.cause?.code || error.message)
  process.exitCode = 1
})
