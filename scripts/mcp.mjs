import { createRemoteJWKSet, jwtVerify } from 'jose'
import { tools, callTool } from './wiki-tools.mjs'

const versions = ['2025-11-25','2025-06-18','2025-03-26']
const scopes = ['openid','email']
const metadata = '/.well-known/oauth-protected-resource/mcp'

export async function rpc(message,origin,articles) {
  const {id,method,params,jsonrpc} = message ?? {}
  const error = (code,message)=>({jsonrpc:'2.0',id:id??null,error:{code,message}})
  if (jsonrpc!=='2.0' || typeof method!=='string') return error(-32600,'Invalid request')
  if (id===undefined) return null
  if (!['number','string'].includes(typeof id)) return error(-32600,'Invalid ID')
  let result
  switch (method) {
    case 'initialize':
      result = {
        protocolVersion:versions.includes(params?.protocolVersion)?params.protocolVersion:versions[0],
        capabilities:{tools:{}}, serverInfo:{name:'wm-marketing-wiki',version:'1.0.0'}
      }
      break
    case 'ping': result = {}; break
    case 'tools/list': result = {tools}; break
    case 'tools/call':
      result = params && await callTool(params,origin,articles)
      if (!result) return error(-32602,'Unknown tool or invalid arguments')
      break
    default: return error(-32601,'Method not found')
  }
  return {jsonrpc,id,result}
}

export function mcp({base,site,articles},keys,lookup=fetch) {
  const origin = new URL(site).origin
  const resource = origin+'/mcp'
  const issuer = base?.replace(/\/$/,'')
  const configured = issuer?.startsWith('https://') && (origin.startsWith('https://') || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))
  if (configured) keys ??= createRemoteJWKSet(new URL(issuer+'/.well-known/jwks.json'))
  async function authorize(token) {
    const {payload} = await jwtVerify(token,keys,{
      issuer,audience:resource,algorithms:['EdDSA'],requiredClaims:['exp','sub','client_id','scope']
    })
    if (!scopes.every(s=>payload.scope.split(' ').includes(s))) return false
    const response = await lookup(issuer+'/oauth2/userinfo',{
      headers:{Authorization:'Bearer '+token},redirect:'error',signal:AbortSignal.timeout(5000)
    })
    if (!response.ok) return false
    const profile = await response.json()
    return profile.sub===payload.sub && profile.email_verified===true && /@watermission\.org$/i.test(profile.email)
  }
  return async (req,res,next)=>{
    const path = req.url.split('?')[0]
    if (!['/mcp',metadata,'/.well-known/oauth-protected-resource','/oauth/config'].includes(path)) return next()
    const send = (code,data)=>{
      res.statusCode = code
      res.setHeader('Cache-Control','private, no-store')
      if (data) res.setHeader('Content-Type','application/json')
      res.end(data && JSON.stringify(data))
    }
    if (!configured) return send(503)
    if (path==='/oauth/config') return send(200,{issuer,resource})
    if (path!=='/mcp') return send(200,{resource,authorization_servers:[issuer],scopes_supported:scopes,bearer_methods_supported:['header']})
    if (req.headers.origin && req.headers.origin!==origin) return send(403)
    const token = /^Bearer (\S+)$/i.exec(req.headers.authorization||'')?.[1]
    if (!token || !await authorize(token).catch(()=>false)) {
      res.setHeader('WWW-Authenticate',`Bearer resource_metadata="${origin+metadata}", scope="openid email"`)
      return send(401)
    }
    if (req.method!=='POST') {
      res.setHeader('Allow','POST')
      return send(405)
    }
    if (!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')) return send(415)
    const chunks = []
    let size = 0
    let message
    try {
      for await (const chunk of req) {
        size += chunk.length
        if (size>65536) return send(413)
        chunks.push(chunk)
      }
      message = JSON.parse(Buffer.concat(chunks).toString())
    } catch {
      return send(400,{jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}})
    }
    try {
      const reply = await rpc(message,origin,articles)
      return reply ? send(200,reply) : send(202)
    } catch {
      return send(500,{jsonrpc:'2.0',id:message?.id??null,error:{code:-32603,message:'Wiki unavailable'}})
    }
  }
}
